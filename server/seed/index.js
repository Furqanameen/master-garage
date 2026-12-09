import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from '../src/db.js';
import { rewriteMediaUrl } from '../src/lib/html.js';
import { buildAll } from './build.js';

/** Rewrite any leftover absolute/relative WordPress media URLs onto local /images paths. */
function localiseMedia(html = '') {
  if (!html) return html;
  return String(html).replace(
    /(?:https?:\/\/(?:www\.)?mastermechanics\.ae)?(\/wp-content\/uploads\/[^"'>\s]+)/gi,
    (_m, pathOnly) => rewriteMediaUrl(pathOnly),
  );
}

const { pages, posts, faqs, gallery, jobs } = buildAll();
const dumpFile = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data', 'wp-dump.json');
const dump = fs.existsSync(dumpFile) ? JSON.parse(fs.readFileSync(dumpFile, 'utf8')) : { pages: [], posts: [] };
const client = await pool.connect();

try {
  await client.query('BEGIN');

  // Cyrillic "аuto-service" → latin before upserts (avoids unique conflicts).
  await client.query(
    `UPDATE posts
        SET category_slug = 'auto-service', category_name = 'Auto Service', updated_at = now()
      WHERE translate(category_slug, U&'\\0430', 'a') = 'auto-service'
        AND category_slug <> 'auto-service'
        AND NOT EXISTS (
          SELECT 1 FROM posts p2
           WHERE p2.category_slug = 'auto-service' AND p2.slug = posts.slug
        )`,
  );
  await client.query(
    `DELETE FROM posts
      WHERE translate(category_slug, U&'\\0430', 'a') = 'auto-service'
        AND category_slug <> 'auto-service'`,
  );
  await client.query(`DELETE FROM pages WHERE path = '/blog/category/аuto-service/'`);

  for (const p of pages) {
    await client.query(
      `INSERT INTO pages (path, type, nav_label, in_menu, title, meta_description, h1, subtitle,
                          hero_image, card_image, excerpt, content, faq, noindex, published, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
       ON CONFLICT (path) DO UPDATE SET
         type=EXCLUDED.type, nav_label=EXCLUDED.nav_label, in_menu=EXCLUDED.in_menu, title=EXCLUDED.title,
         meta_description=EXCLUDED.meta_description, h1=EXCLUDED.h1, subtitle=EXCLUDED.subtitle,
         hero_image=EXCLUDED.hero_image, card_image=EXCLUDED.card_image, excerpt=EXCLUDED.excerpt,
         content=EXCLUDED.content, faq=EXCLUDED.faq, noindex=EXCLUDED.noindex, published=EXCLUDED.published,
         sort_order=EXCLUDED.sort_order, updated_at=now()
       WHERE NOT pages.admin_edited`,
      [p.path, p.type, p.nav_label, !!p.in_menu, p.title, p.meta_description, p.h1, p.subtitle,
        p.hero_image, p.card_image, p.excerpt, JSON.stringify(p.content), JSON.stringify(p.faq), !!p.noindex,
        p.published !== false, p.sort_order],
    );
  }

  for (const p of posts) {
    await client.query(
      `INSERT INTO posts (category_slug, category_name, slug, title, seo_title, meta_description, excerpt, image, content, faq, published_at, body_html)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       ON CONFLICT (category_slug, slug) DO UPDATE SET
         category_name=EXCLUDED.category_name, title=EXCLUDED.title, seo_title=EXCLUDED.seo_title,
         meta_description=EXCLUDED.meta_description, excerpt=EXCLUDED.excerpt, image=EXCLUDED.image,
         content=EXCLUDED.content, faq=EXCLUDED.faq, body_html=COALESCE(EXCLUDED.body_html, posts.body_html),
         published_at=EXCLUDED.published_at, updated_at=now()
       WHERE NOT posts.admin_edited`,
      [p.category_slug, p.category_name, p.slug, p.title, p.seo_title, p.meta_description, p.excerpt, p.image,
        JSON.stringify(p.content || {}), JSON.stringify(p.faq || []), p.published_at, p.body_html || null],
    );
  }

  // Page/post HTML copied into seed/data/wp-dump.json.
  // Expanded keepers must keep structured content — never overlay legacy WP body_html.
  let wpPages = 0, wpPosts = 0;
  const { expandedByPath } = await import('./data/expandedKeepPages.js');
  const expandedPaths = Object.keys(expandedByPath);
  if (expandedPaths.length) {
    await client.query(
      `UPDATE pages SET body_html = NULL, updated_at = now() WHERE path = ANY($1::text[]) AND NOT admin_edited`,
      [expandedPaths],
    );
  }
  const skipWpBody = new Set([
    '/', '/workshop/', '/appointment/', '/booking/', '/spare-parts/', '/services/',
    '/blog/', '/faq/', '/gallery/', '/contact/', '/about/',
    ...expandedPaths,
  ]);
  for (const p of dump.pages || []) {
    if (!p.body_html || skipWpBody.has(p.path)) continue;
    const body = localiseMedia(p.body_html);
    const { rowCount } = await client.query(
      `UPDATE pages SET body_html = $2, updated_at = now()
        WHERE path = $1 AND type IN ('static','service') AND NOT admin_edited`,
      [p.path, body],
    );
    if (rowCount) { wpPages++; continue; }
    // Exists (possibly edited in the admin): never overwrite or duplicate it.
    const { rows } = await client.query('SELECT 1 FROM pages WHERE path = $1', [p.path]);
    if (rows.length) continue;
    await client.query(
      `INSERT INTO pages (path, type, title, meta_description, h1, body_html, content)
       VALUES ($1,'static',$2,$3,$4,$5,'{}'::jsonb)
       ON CONFLICT (path) DO NOTHING`,
      [p.path, p.title || p.wpTitle || 'Master Mechanics', p.description, p.wpTitle, body],
    );
    wpPages++;
  }
  for (const p of dump.posts || []) {
    const body = localiseMedia(p.body_html);
    const image = p.image ? rewriteMediaUrl(p.image) : p.image;
    const { rowCount } = await client.query(
      `UPDATE posts SET body_html=$3, published_at=COALESCE($4, published_at),
              image=COALESCE($5, image), updated_at=now()
        WHERE slug=$2 AND translate(category_slug, U&'\\0430', 'a') = translate($1, U&'\\0430', 'a')
          AND NOT admin_edited`,
      [p.category_slug, p.slug, body, p.published_at, image],
    );
    if (rowCount) { wpPosts++; continue; }
    // Skip if the post exists but was edited in the admin, or was renamed there
    // (same category + publish date + an admin-edited row), so a seed never re-creates it.
    const { rows: existing } = await client.query(
      `SELECT 1 FROM posts
        WHERE (slug = $2 AND translate(category_slug, U&'\\0430', 'a') = translate($1, U&'\\0430', 'a'))
           OR (admin_edited AND translate(category_slug, U&'\\0430', 'a') = translate($1, U&'\\0430', 'a')
               AND $3::timestamptz IS NOT NULL AND published_at = $3::timestamptz)
        LIMIT 1`,
      [p.category_slug, p.slug, p.published_at],
    );
    if (existing.length) continue;
    await client.query(
      `INSERT INTO posts (category_slug, category_name, slug, title, seo_title, meta_description, excerpt, image, body_html, published_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       ON CONFLICT (category_slug, slug) DO NOTHING`,
      [p.category_slug, p.category_name, p.slug, p.title, p.seo_title, p.meta_description, p.excerpt, image, body, p.published_at],
    );
    wpPosts++;
  }

  for (const j of jobs || []) {
    await client.query(
      `INSERT INTO jobs (slug, title, seo_title, meta_description, excerpt, department, employment_type, location, body_html, published, sort_order, published_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,now())
       ON CONFLICT (slug) DO UPDATE SET
         title=EXCLUDED.title, seo_title=EXCLUDED.seo_title, meta_description=EXCLUDED.meta_description,
         excerpt=EXCLUDED.excerpt, department=EXCLUDED.department, employment_type=EXCLUDED.employment_type,
         location=EXCLUDED.location, body_html=EXCLUDED.body_html, published=EXCLUDED.published,
         sort_order=EXCLUDED.sort_order, updated_at=now()`,
      [j.slug, j.title, j.seo_title, j.meta_description, j.excerpt, j.department, j.employment_type, j.location,
        j.body_html, j.published !== false, j.sort_order || 0],
    );
  }

  await client.query('DELETE FROM faqs');
  for (const [i, f] of faqs.entries()) {
    await client.query('INSERT INTO faqs (question, answer, sort_order) VALUES ($1,$2,$3)', [f.question, f.answer, i]);
  }

  for (const g of gallery) {
    await client.query(
      `INSERT INTO gallery_images (image, alt, sort_order) VALUES ($1,$2,$3)
       ON CONFLICT (image) DO UPDATE SET alt=EXCLUDED.alt, sort_order=EXCLUDED.sort_order`,
      [g.image, g.alt, g.sort_order],
    );
  }

  // Legacy Cyrillic auto-service URLs → latin (301). Remove old latin→Cyrillic redirects.
  await client.query(
    `DELETE FROM redirects
      WHERE from_path LIKE '/blog/auto-service/%'
         OR from_path = '/blog/category/auto-service/'
         OR from_path LIKE '/blog/аuto-service/%'
         OR from_path = '/blog/category/аuto-service/'`,
  );
  for (const p of posts.filter((x) => x.category_slug === 'auto-service')) {
    await client.query(
      `INSERT INTO redirects (from_path, to_path, status) VALUES ($1,$2,301)
       ON CONFLICT (from_path) DO UPDATE SET to_path=EXCLUDED.to_path, status=EXCLUDED.status`,
      [`/blog/аuto-service/${p.slug}/`, `/blog/auto-service/${p.slug}/`],
    );
  }
  await client.query(
    `INSERT INTO redirects (from_path, to_path, status) VALUES ($1,$2,301)
     ON CONFLICT (from_path) DO UPDATE SET to_path=EXCLUDED.to_path, status=EXCLUDED.status`,
    ['/blog/category/аuto-service/', '/blog/category/auto-service/'],
  );
  await client.query(`DELETE FROM pages WHERE path = '/appointment/'`);
  await client.query(
    `INSERT INTO redirects (from_path, to_path, status) VALUES ($1,$2,301)
     ON CONFLICT (from_path) DO UPDATE SET to_path=EXCLUDED.to_path, status=EXCLUDED.status`,
    ['/appointment/', '/booking/'],
  );
  await client.query(
    `INSERT INTO redirects (from_path, to_path, status) VALUES ($1,$2,301)
     ON CONFLICT (from_path) DO UPDATE SET to_path=EXCLUDED.to_path, status=EXCLUDED.status`,
    ['/spare-parts/', '/services/'],
  );
  // Apply SEO recovery redirects + noindex utility pages (seoPlan.js).
  const { ALL_REDIRECTS, NOINDEX_PATHS } = await import('../src/seoPlan.js');
  for (const [from, to] of Object.entries(ALL_REDIRECTS)) {
    await client.query(
      `INSERT INTO redirects (from_path, to_path, status) VALUES ($1,$2,301)
       ON CONFLICT (from_path) DO UPDATE SET to_path=EXCLUDED.to_path, status=EXCLUDED.status`,
      [from, to],
    );
  }
  // Drop stale make→hub redirects so brand specialist pages stay reachable & published.
  await client.query(
    `DELETE FROM redirects
      WHERE from_path LIKE '%-service-dubai/'
        AND to_path IN (
          '/german-car-specialist-dip/',
          '/japanese-car-service-dip/',
          '/american-car-repair-dip/',
          '/chinese-car-service-dip/'
        )`,
  );
  // Unpublish pages that now 301 elsewhere (avoid sitemap/DB zombies).
  const redirectSources = Object.keys(ALL_REDIRECTS);
  if (redirectSources.length) {
    await client.query(
      `UPDATE pages SET published = false, noindex = true, in_menu = false, nav_label = NULL, updated_at = now()
        WHERE path = ANY($1::text[])`,
      [redirectSources],
    );
    await client.query(
      `UPDATE posts SET published = false, updated_at = now()
        WHERE ('/blog/' || category_slug || '/' || slug || '/') = ANY($1::text[])`,
      [redirectSources],
    );
  }
  // Make specialist pages are keepers — always publish them after redirect cleanup.
  await client.query(
    `UPDATE pages
        SET published = true, noindex = false, in_menu = false, updated_at = now()
      WHERE type = 'brand'`,
  );
  await client.query(
    `UPDATE pages SET noindex = true, updated_at = now()
      WHERE path = ANY($1::text[]) OR type IN ('blog_category', 'booking', 'gallery', 'careers_index')`,
    [[...NOINDEX_PATHS]],
  );
  await client.query(
    `UPDATE pages SET noindex = false, updated_at = now()
      WHERE published = true
        AND type NOT IN ('blog_category', 'booking', 'gallery', 'careers_index', 'spare_parts')
        AND path <> ALL($1::text[])`,
    [[...NOINDEX_PATHS]],
  );

  await client.query('COMMIT');
  console.log(`✔ Seeded ${pages.length} pages, ${posts.length} posts, ${(jobs || []).length} jobs, ${faqs.length} FAQs, ${gallery.length} gallery images.`);
  console.log(`✔ Applied HTML copy to ${wpPages} pages and ${wpPosts} posts.`);
} catch (e) {
  await client.query('ROLLBACK');
  console.error('Seed failed:', e);
  process.exitCode = 1;
} finally {
  client.release();
  await pool.end();
}

import { query } from './db.js';
import { foldLookalikes } from './lib/html.js';
import { enrichLocationPage } from './locationCopy.js';
import {
  ALL_REDIRECTS, redirectFor, shouldNoindexPath, hasUnresolvedOwnerMarkers, rewriteInternalLinks,
} from './seoPlan.js';

const PAGE_COLS = `id, path, type, nav_label, in_menu, title, meta_description, h1, subtitle,
  hero_image, card_image, excerpt, content, body_html, faq, noindex, sort_order, updated_at`;

export async function getPageByPath(path) {
  const { rows } = await query(
    `SELECT ${PAGE_COLS} FROM pages WHERE path = $1 AND published`,
    [path],
  );
  return withPageExtras(rows[0] || null);
}

export async function listPagesByType(type) {
  const { rows } = await query(
    `SELECT path, nav_label, title, h1, excerpt, card_image, hero_image, in_menu,
            content->>'keywords' AS keywords
       FROM pages WHERE type = $1 AND published ORDER BY sort_order, id`,
    [type],
  );
  return rows;
}

export async function getNav() {
  const [service, brand, specialization, location] = await Promise.all([
    listPagesByType('service'),
    listPagesByType('brand'),
    listPagesByType('specialization'),
    listPagesByType('location'),
  ]);
  const pick = (r) => ({
    label: r.nav_label || r.h1 || r.title,
    path: r.path,
    logo: r.card_image || null,
    keyword: String(r.keywords || '').split(',')[0].trim() || r.nav_label || r.h1 || r.title,
  });
  // Specialize nav: group hubs only (German / Japanese / American / Chinese).
  // Nav Specialize menu lists regional hubs; individual make pages stay on /specializations/.
  const hubRe = /german-car-specialist|japanese-car-service|american-car-repair|chinese-car-service/;
  const fromSpec = specialization.filter((b) => hubRe.test(b.path));
  const fromBrand = brand.filter((b) => hubRe.test(b.path));
  const brandHubs = fromSpec.length ? fromSpec : fromBrand;
  const areasKeep = location.filter((l) =>
    /dubai-investment-park|jebel-ali|green-community|dubai-south|arabian-ranches|areas-we-serve/.test(l.path));
  return {
    menuServices: service.filter((s) => s.in_menu).map(pick),
    services: service.map(pick),
    brands: brandHubs.map(pick),
    specializations: brandHubs.map(pick),
    locations: (areasKeep.length ? areasKeep : location).map(pick),
  };
}

const POST_COLS = `id, category_slug, category_name, slug, title, seo_title, meta_description, excerpt,
  image, content, body_html, faq, published_at, updated_at`;

export const postPath = (p) => `/blog/${p.category_slug}/${p.slug}/`;
export const jobPath = (j) => `/careers/${j.slug}/`;

export async function getPost(category, slug) {
  const { rows } = await query(
    `SELECT ${POST_COLS} FROM posts
      WHERE published AND slug = $2
        AND translate(category_slug, U&'\\0430', 'a') = $1`,
    [foldLookalikes(category), slug],
  );
  return withFinalLinks(rows[0] || null);
}

export async function listPosts(category) {
  const params = [];
  let sql = `SELECT category_slug, category_name, slug, title, excerpt, image, published_at
               FROM posts WHERE published`;
  if (category) {
    params.push(foldLookalikes(category));
    sql += ` AND translate(category_slug, U&'\\0430', 'a') = $1`;
  }
  sql += ' ORDER BY published_at DESC, id DESC';
  const { rows } = await query(sql, params);
  // Blog cards and the server-rendered list link to each post by `path`.
  return rows.map((r) => ({ ...r, path: postPath(r) }));
}

export async function listFaqs() {
  const { rows } = await query('SELECT question, answer, sort_order FROM faqs ORDER BY sort_order, id');
  return rows;
}

export async function listGallery() {
  const { rows } = await query('SELECT image, alt, sort_order FROM gallery_images ORDER BY sort_order, id');
  return rows;
}

const JOB_COLS = `id, slug, title, seo_title, meta_description, excerpt, department, employment_type,
  location, body_html, published, sort_order, published_at, updated_at`;

export async function listJobs({ includeInactive = false } = {}) {
  const { rows } = await query(
    `SELECT ${JOB_COLS} FROM jobs ${includeInactive ? '' : 'WHERE published'} ORDER BY sort_order, published_at DESC, id`,
  );
  return rows.map((r) => ({ ...r, path: jobPath(r) }));
}

export async function getJob(slug, { includeInactive = false } = {}) {
  const { rows } = await query(
    `SELECT ${JOB_COLS} FROM jobs WHERE slug = $1 ${includeInactive ? '' : 'AND published'}`,
    [slug],
  );
  return rows[0] ? withFinalLinks({ ...rows[0], path: jobPath(rows[0]) }) : null;
}

function pageHasOwnerMarkers(page) {
  const blob = `${page.body_html || ''} ${JSON.stringify(page.content || {})} ${JSON.stringify(page.faq || [])}`;
  return hasUnresolvedOwnerMarkers(blob);
}

/** Served copy with internal links resolved past redirects (stored HTML untouched). */
const withFinalLinks = (row) => (row && row.body_html ? { ...row, body_html: rewriteInternalLinks(row.body_html) } : row);

function withPageExtras(page) {
  if (!page) return page;
  let out = page.type === 'location' ? enrichLocationPage(page) : page;
  out = withFinalLinks(out);
  if (shouldNoindexPath(out.path) || pageHasOwnerMarkers(out)) {
    out = { ...out, noindex: true };
  }
  return out;
}

export async function sitemapEntries() {
  const [pages, posts, jobs] = await Promise.all([
    query(`SELECT path, type, body_html, content, faq, noindex FROM pages
            WHERE published AND NOT noindex
              AND type <> 'spare_parts'
            ORDER BY sort_order, id`),
    query(`SELECT category_slug, slug, title, seo_title, meta_description, excerpt, body_html, content, faq
             FROM posts WHERE published ORDER BY published_at DESC`),
    query(`SELECT slug, body_html, excerpt, meta_description FROM jobs WHERE published ORDER BY sort_order, id`),
  ]);

  const out = [];
  for (const r of pages.rows) {
    if (shouldNoindexPath(r.path)) continue;
    if (ALL_REDIRECTS[r.path]) continue;
    if (hasUnresolvedOwnerMarkers(`${r.body_html || ''} ${JSON.stringify(r.content || {})} ${JSON.stringify(r.faq || [])}`)) continue;
    out.push({ path: r.path, type: r.type });
  }
  for (const r of posts.rows) {
    const p = postPath(r);
    if (shouldNoindexPath(p) || ALL_REDIRECTS[p]) continue;
    if (p.startsWith('/blog/category/')) continue;
    if (hasUnresolvedOwnerMarkers(`${r.body_html || ''} ${JSON.stringify(r.content || {})}`)) continue;
    out.push({ path: p, type: 'post' });
  }
  for (const r of jobs.rows) {
    const p = jobPath(r);
    if (shouldNoindexPath(p) || ALL_REDIRECTS[p]) continue;
    out.push({ path: p, type: 'job' });
  }
  return out;
}

export async function findRedirect(path) {
  const planned = redirectFor(path);
  if (planned) return planned;
  const { rows } = await query('SELECT to_path, status FROM redirects WHERE from_path = $1', [path]);
  return rows[0] || null;
}

export async function insertLead(l) {
  const { rows } = await query(
    `INSERT INTO leads (name, phone, email, service, vehicle, message, source_page)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
    [l.name, l.phone, l.email, l.service, l.vehicle, l.message, l.source_page],
  );
  return rows[0].id;
}

export async function listLeads(limit = 200) {
  const n = Math.max(1, Math.min(500, Number(limit) || 200));
  const { rows } = await query(
    `SELECT id, name, phone, email, service, vehicle, message, source_page, created_at
       FROM leads ORDER BY created_at DESC, id DESC LIMIT $1`,
    [n],
  );
  return rows;
}

export async function getLead(id) {
  const { rows } = await query(
    `SELECT id, name, phone, email, service, vehicle, message, source_page, created_at
       FROM leads WHERE id = $1`,
    [id],
  );
  return rows[0] || null;
}

export async function deleteLead(id) {
  const { rowCount } = await query(`DELETE FROM leads WHERE id = $1`, [id]);
  return rowCount > 0;
}

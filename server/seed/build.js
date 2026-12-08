// Pure data assembly (no DB) – used by the seeder and by seed/check.js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages as originalPages, faqs, gallery } from './data/original.js';
import { posts as handwrittenPosts } from './data/posts.js';
import { buildSeoPages } from './data/seoPages.js';
import { specializationPages } from './data/specializations.js';
import { careersPage, jobs } from './data/careers.js';
import { applyPageSeo, applyPostSeo } from './data/seoOverlay.js';
import { applyExpanded } from './data/expandedKeepPages.js';
import { finalUrl } from '../src/seoPlan.js';

const dumpFile = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data', 'wp-dump.json');
const dump = fs.existsSync(dumpFile) ? JSON.parse(fs.readFileSync(dumpFile, 'utf8')) : { posts: [] };
const fold = (s = '') => s.replace(/а/g, 'a');

function mergePosts() {
  const byKey = new Map();
  for (const p of handwrittenPosts) byKey.set(`${fold(p.category_slug)}/${p.slug}`, p);
  for (const d of dump.posts || []) {
    const key = `${fold(d.category_slug)}/${d.slug}`;
    const existing = byKey.get(key);
    if (existing) {
      byKey.set(key, {
        ...existing,
        title: d.title || existing.title,
        seo_title: d.seo_title || existing.seo_title,
        meta_description: d.meta_description || existing.meta_description,
        excerpt: d.excerpt || existing.excerpt,
        image: d.image || existing.image,
        body_html: d.body_html || existing.body_html,
        published_at: d.published_at || existing.published_at,
      });
    } else {
      byKey.set(key, {
        category_slug: d.category_slug,
        category_name: d.category_name,
        slug: d.slug,
        title: d.title,
        seo_title: d.seo_title,
        meta_description: d.meta_description,
        excerpt: d.excerpt,
        image: d.image,
        content: {},
        body_html: d.body_html,
        published_at: d.published_at,
      });
    }
  }
  return [...byKey.values()];
}

/** Keys that identify a record — never rewrite these through redirect finalUrl. */
const IDENTITY_KEYS = new Set([
  'path', 'slug', 'category_slug', 'type', 'from_path', 'to_path',
  // Specialize index groups keep make URLs for labels even when a make also redirects.
  'paths',
  'hero_image', 'card_image', 'image', 'og_image',
]);

function stripOwnerMarkers(value, key = null) {
  if (typeof value === 'string') {
    // Leave {{OWNER:…}} intact so sitemap/noindex can exclude unfinished pages.
    // Never inject "confirm on WhatsApp" fallback leaks into rendered HTML.
    let s = value.replace(/\{\{VERIFY:[^}]+\}\}/g, '');
    // Rewrite internal hrefs to final keep URLs, but never mutate identity fields
    // (rewriting `path` collapsed redirect sources onto keepers and wiped expanded content).
    if (!IDENTITY_KEYS.has(key) && s.startsWith('/') && !s.includes('.') && s.includes('-')) {
      s = finalUrl(s);
    }
    return s;
  }
  if (Array.isArray(value)) return value.map((item) => stripOwnerMarkers(item, key));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = stripOwnerMarkers(v, k);
    return out;
  }
  return value;
}

/** Prefer expanded keepers when the same path appears more than once. */
function dedupePages(pages) {
  const byPath = new Map();
  for (const p of pages) {
    const prev = byPath.get(p.path);
    if (!prev) {
      byPath.set(p.path, p);
      continue;
    }
    const prevExpanded = Boolean(prev.content?.sections?.length > 2 && prev.faq?.length);
    const nextExpanded = Boolean(p.content?.sections?.length > 2 && p.faq?.length);
    if (nextExpanded && !prevExpanded) byPath.set(p.path, p);
  }
  return [...byPath.values()];
}

export function buildAll() {
  const pages = dedupePages(
    [...originalPages, ...buildSeoPages(), ...specializationPages(), careersPage]
      .map((p) => applyPageSeo({
        nav_label: null, in_menu: false, subtitle: null, hero_image: null, card_image: null, excerpt: null,
        meta_description: null, h1: null, content: {}, faq: [], noindex: false, sort_order: 0, ...p,
      }))
      .map((p) => applyExpanded(p))
      .map((p) => stripOwnerMarkers(p)),
  );
  return { pages, posts: mergePosts().map(applyPostSeo).map(stripOwnerMarkers), faqs, gallery, jobs };
}

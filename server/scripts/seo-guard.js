#!/usr/bin/env node
/**
 * Phase 5 SEO guardrails. Exit 1 on failures.
 * Run: npm --prefix server run seo:guard
 */
import { buildAll } from '../seed/build.js';
import { ALL_REDIRECTS, shouldNoindexPath, hasUnresolvedOwnerMarkers, finalUrl } from '../src/seoPlan.js';

const WORD_MIN = {
  service: 500,
  brand: 450,
  specialization: 450,
  location: 400,
  home: 350,
  services_index: 300,
  specializations_index: 250,
};

function textOf(page) {
  const parts = [];
  const c = page.content || {};
  const intro = Array.isArray(c.intro) ? c.intro : c.intro ? [c.intro] : [];
  parts.push(...intro);
  for (const s of c.sections || []) {
    if (/related|why choose/i.test(s.heading || '')) continue;
    if (s.heading) parts.push(s.heading);
    (s.paragraphs || []).forEach((p) => parts.push(p));
    (s.bullets || []).forEach((b) => parts.push(typeof b === 'string' ? b : `${b.title || ''} ${b.text || ''}`));
  }
  (page.faq || []).forEach((f) => parts.push(`${f.q || ''} ${f.a || ''}`));
  return parts.join(' ');
}

function wordCount(t) {
  return (String(t).toLowerCase().match(/[a-z0-9']+/g) || []).length;
}

const { pages, posts } = buildAll();
const errs = [];
const warns = [];
const titles = new Map();
const h1s = new Map();
const metas = new Map();
const indexable = [];

for (const p of pages) {
  if (p.published === false) continue;
  if (ALL_REDIRECTS[p.path]) continue;
  if (shouldNoindexPath(p.path) || p.noindex) continue;
  const blob = `${p.body_html || ''} ${JSON.stringify(p.content || {})} ${JSON.stringify(p.faq || [])}`;
  if (hasUnresolvedOwnerMarkers(blob)) {
    errs.push(`OWNER/VERIFY markers still present on ${p.path}`);
    continue;
  }
  indexable.push(p);
  const t = (p.title || '').trim();
  const h = (p.h1 || '').trim();
  const m = (p.meta_description || '').trim();
  if (titles.has(t)) errs.push(`Duplicate title: ${t} (${titles.get(t)} & ${p.path})`);
  else titles.set(t, p.path);
  if (h && h1s.has(h)) warns.push(`Duplicate H1: ${h}`);
  else if (h) h1s.set(h, p.path);
  if (m && metas.has(m)) errs.push(`Duplicate meta: ${m.slice(0, 40)}…`);
  else if (m) metas.set(m, p.path);
  const min = WORD_MIN[p.type] || 0;
  const wc = wordCount(textOf(p));
  if (min && wc < min) warns.push(`Thin ${p.type} ${p.path}: ${wc} words (want ≥${min})`);
  if (t.length > 65) warns.push(`Long title ${p.path}: ${t.length} chars`);
  if (m && (m.length < 120 || m.length > 165)) warns.push(`Meta length ${p.path}: ${m.length}`);
}

// Internal links should not point at redirect sources
for (const p of indexable) {
  const json = JSON.stringify(p.content || {});
  for (const from of Object.keys(ALL_REDIRECTS)) {
    if (json.includes(`"${from}"`) || json.includes(`'${from}'`)) {
      warns.push(`${p.path} still links to redirected ${from} (should be ${finalUrl(from)})`);
    }
  }
}

for (const post of posts) {
  const path = `/blog/${post.category_slug}/${post.slug}/`;
  if (ALL_REDIRECTS[path] || post.published === false) continue;
  const blob = `${post.body_html || ''} ${JSON.stringify(post.content || {})}`;
  if (hasUnresolvedOwnerMarkers(blob)) errs.push(`OWNER markers on post ${path}`);
}

console.log(`Indexable seed pages: ${indexable.length}`);
if (warns.length) {
  console.log(`\nWarnings (${warns.length}):`);
  warns.slice(0, 40).forEach((w) => console.log('  ·', w));
  if (warns.length > 40) console.log(`  … +${warns.length - 40} more`);
}
if (errs.length) {
  console.error(`\nFailures (${errs.length}):`);
  errs.forEach((e) => console.error('  ✖', e));
  process.exit(1);
}
console.log('\n✔ seo-guard passed (warnings are non-blocking)');

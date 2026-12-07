#!/usr/bin/env node
/**
 * Phase 5 SEO guardrails. Exit 1 on failures.
 * Run: npm --prefix server run seo:guard
 */
import { buildAll } from '../seed/build.js';
import { ALL_REDIRECTS, shouldNoindexPath, hasUnresolvedOwnerMarkers, finalUrl } from '../src/seoPlan.js';
import { countMarkdownLinks, extractMarkdownLinks } from '../src/lib/richText.js';

const WORD_MIN = {
  service: 500,
  brand: 450,
  specialization: 450,
  location: 400,
  home: 350,
  services_index: 300,
  specializations_index: 250,
};

const LEAK_RES = [
  /current details \(confirm on WhatsApp\)/i,
  /\(confirm on WhatsApp\)/i,
  /\{\{OWNER:/,
  /\{\{VERIFY:/,
  /we do not publish invented/i,
  /claims that have not been supplied/i,
  /claims that require owner confirmation/i,
];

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
  if (c.why) {
    parts.push(c.why.title, c.why.intro);
    (c.why.items || []).forEach((i) => parts.push(i.title, i.text));
  }
  (c.services || []).forEach((s) => parts.push(s.title, s.text));
  (c.testimonials || []).forEach((t) => parts.push(t.text, t.name));
  (c.highlights || []).forEach((h) => parts.push(h));
  (c.perks || []).forEach((h) => parts.push(h));
  (page.faq || []).forEach((f) => parts.push(`${f.q || ''} ${f.a || ''}`));
  return parts.join(' ');
}

function wordCount(t) {
  return (String(t).toLowerCase().match(/[a-z0-9']+/g) || []).length;
}

function napHits(text) {
  const t = String(text);
  const addr = (t.match(/Span Precast Compound/gi) || []).length;
  const hours = (t.match(/Monday to Saturday,\s*9\s*AM to 7\s*PM/gi) || []).length
    + (t.match(/We are open Monday to Saturday/gi) || []).length;
  return { addr, hours };
}

function uniqueWords(text) {
  const set = new Set((String(text).toLowerCase().match(/[a-z0-9']+/g) || []));
  return set.size;
}

function hasRepeatedPhrase(meta = '') {
  const m = meta.trim();
  if (m.length < 20) return false;
  const half = Math.floor(m.length / 2);
  for (let n = 12; n <= Math.min(40, half); n++) {
    const chunk = m.slice(0, n);
    if (m.indexOf(chunk, n) !== -1 && /independent/i.test(chunk)) return true;
  }
  // Exact doubled sentence fragments
  return /\b(Independent workshop in Dubai Investment Park 2\.?)\s+\1/i.test(m);
}

const { pages, posts } = buildAll();
const errs = [];
const warns = [];
const titles = new Map();
const h1s = new Map();
const metas = new Map();
const indexable = [];
const linkReport = [];

for (const p of pages) {
  if (p.published === false) continue;
  if (ALL_REDIRECTS[p.path]) continue;
  if (shouldNoindexPath(p.path) || p.noindex) continue;

  const blob = `${p.body_html || ''} ${JSON.stringify(p.content || {})} ${JSON.stringify(p.faq || [])}`;
  if (hasUnresolvedOwnerMarkers(blob)) {
    errs.push(`OWNER/VERIFY markers still present on ${p.path} (page must stay out of sitemap until resolved)`);
    continue;
  }
  for (const re of LEAK_RES) {
    if (re.test(blob)) errs.push(`Forbidden leak text on ${p.path}: ${re}`);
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
  if (m && hasRepeatedPhrase(m)) errs.push(`Repeated phrase in meta ${p.path}`);
  if (m && (m.length < 140 || m.length > 160)) {
    errs.push(`Meta length ${p.path}: ${m.length} (want 140–160)`);
  }

  const min = WORD_MIN[p.type] || 0;
  const wc = wordCount(textOf(p));
  if (min && wc < min) warns.push(`Thin ${p.type} ${p.path}: ${wc} words (want ≥${min})`);
  if (t.length > 65) warns.push(`Long title ${p.path}: ${t.length} chars`);

  const { addr, hours } = napHits(blob);
  if (addr > 1) errs.push(`Address NAP duplicated in body/FAQ on ${p.path} (${addr} hits)`);
  if (hours > 1) errs.push(`Hours NAP duplicated in body/FAQ on ${p.path} (${hours} hits)`);

  // Contextual markdown links in body (intro/sections/faq), not related strip alone
  const bodyLinks = countMarkdownLinks({
    intro: p.content?.intro,
    sections: p.content?.sections,
    faq: p.faq,
  });
  const outbound = extractMarkdownLinks(JSON.stringify({
    intro: p.content?.intro,
    sections: p.content?.sections,
    faq: p.faq,
  }));
  linkReport.push({ path: p.path, outbound: bodyLinks, targets: outbound.map((l) => l.href) });
  // Home relies on card/UI links; still prefer markdown when present.
  if (p.type !== 'home' && bodyLinks < 3) {
    errs.push(`Too few contextual body links on ${p.path}: ${bodyLinks} (want ≥3)`);
  }

  if (!p.hero_image && !p.card_image) warns.push(`No OG/hero image on ${p.path}`);
}

// Internal links should not point at redirect sources
for (const p of indexable) {
  const json = JSON.stringify(p.content || {});
  for (const from of Object.keys(ALL_REDIRECTS)) {
    if (json.includes(`"${from}"`) || json.includes(`'${from}'`) || json.includes(`](${from})`)) {
      warns.push(`${p.path} still links to redirected ${from} (should be ${finalUrl(from)})`);
    }
  }
}

for (const post of posts) {
  const path = `/blog/${post.category_slug}/${post.slug}/`;
  if (ALL_REDIRECTS[path] || post.published === false) continue;
  const blob = `${post.body_html || ''} ${JSON.stringify(post.content || {})}`;
  if (hasUnresolvedOwnerMarkers(blob)) errs.push(`OWNER markers on post ${path}`);
  for (const re of LEAK_RES) {
    if (re.test(blob)) errs.push(`Forbidden leak text on post ${path}`);
  }
}

// Inbound counts from contextual markdown links among indexable pages
const inbound = new Map(indexable.map((p) => [p.path, 0]));
for (const row of linkReport) {
  for (const href of row.targets) {
    const dest = finalUrl(href);
    if (inbound.has(dest)) inbound.set(dest, inbound.get(dest) + 1);
  }
}

console.log(`Indexable seed pages: ${indexable.length}`);
console.log('\nContextual links (body markdown):');
for (const row of linkReport.sort((a, b) => a.path.localeCompare(b.path))) {
  const inn = inbound.get(row.path) || 0;
  console.log(`  ${row.path}  out=${row.outbound}  in=${inn}`);
}

console.log('\nUnique-word counts (body):');
for (const p of [...indexable].sort((a, b) => a.path.localeCompare(b.path))) {
  console.log(`  ${p.path}  words=${wordCount(textOf(p))}  unique=${uniqueWords(textOf(p))}  meta=${(p.meta_description || '').length}`);
}

if (warns.length) {
  console.log(`\nWarnings (${warns.length}):`);
  warns.slice(0, 50).forEach((w) => console.log('  ·', w));
  if (warns.length > 50) console.log(`  … +${warns.length - 50} more`);
}
if (errs.length) {
  console.error(`\nFailures (${errs.length}):`);
  errs.forEach((e) => console.error('  ✖', e));
  process.exit(1);
}
console.log('\n✔ seo-guard passed (warnings are non-blocking)');

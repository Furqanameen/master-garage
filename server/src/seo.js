import { config } from './config.js';
import { site } from './site.js';
import { escapeHtml, encodePath, stripDuplicateHero } from './lib/html.js';
import { getPageByPath, getPost, listPagesByType, getNav, postPath, listPosts, listFaqs, listGallery, listJobs, getJob, jobPath } from './data.js';
import { foldLookalikes, rewriteMediaUrl } from './lib/html.js';
import { shouldNoindexPath, finalUrl } from './seoPlan.js';
import { richTextToHtml } from './lib/richText.js';
import { buildBoot, pageKey, postKey, jobKey, listKeysForPage } from './lib/boot.js';

function publicUrl(p = '') {
  if (!p) return p;
  if (/^https?:\/\//.test(p)) {
    try {
      const u = new URL(p);
      const host = u.hostname.replace(/^www\./, '').toLowerCase();
      const own = new URL(config.siteUrl).hostname.replace(/^www\./, '').toLowerCase();
      if (host !== own && host !== 'mastermechanics.ae') return p;
      const mapped = rewriteMediaUrl(u.pathname);
      return /^https?:\/\//.test(mapped) ? mapped : config.siteUrl + mapped;
    } catch {
      return p;
    }
  }
  const mapped = rewriteMediaUrl(p);
  return /^https?:\/\//.test(mapped) ? mapped : config.siteUrl + mapped;
}

const abs = (p) => publicUrl(p);
const absPath = (p) => config.siteUrl + encodePath(p);
const trunc = (s = '', n = 300) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
const stripTags = (h = '') => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/* ---------- JSON-LD ----------
 * Every page carries a small, connected set of nodes linked by @id:
 *   WebSite (#website) ← WebPage (<url>#webpage) → BreadcrumbList (<url>#breadcrumb)
 *   AutoRepair (#business) is the publisher / provider everywhere.
 *   Main entity per page type: Service, BlogPosting, JobPosting, ItemList, FAQPage.
 * Only facts confirmed by the owner go in here: no ratings, reviews, prices or
 * certifications (the Google rating shown on the site is display only).
 */

const BUSINESS_ID = () => `${config.siteUrl}/#business`;
const WEBSITE_ID = () => `${config.siteUrl}/#website`;
const ref = (id) => ({ '@id': id });
const pageUrl = (p) => absPath(p);

function postalAddress() {
  return {
    '@type': 'PostalAddress',
    streetAddress: site.streetAddress,
    addressLocality: site.addressLocality,
    addressRegion: site.addressRegion,
    addressCountry: site.addressCountry,
  };
}

function geoLd() {
  return {
    '@type': 'GeoCoordinates',
    latitude: config.geoLat,
    longitude: config.geoLng,
  };
}

const DUBAI = { '@type': 'City', name: 'Dubai', containedInPlace: { '@type': 'Country', name: 'United Arab Emirates' } };

export function businessLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': BUSINESS_ID(),
    name: site.name,
    legalName: site.name,
    alternateName: site.shortName,
    url: config.siteUrl + '/',
    logo: { '@type': 'ImageObject', url: abs(site.logo) },
    image: [abs(site.defaultOgImage), abs(site.logo)],
    description: 'Car service and repair workshop in Dubai Investment Park 2 (DIP 2), Dubai: diagnostics, maintenance, engine, gearbox, AC, electrical, brakes, suspension, denting and painting for German, Japanese, American and Chinese makes, including hybrids and EVs.',
    // A single main number (Google expects one); the landline stays on its own ContactPoint.
    telephone: site.mobile,
    email: site.email,
    priceRange: '$$',
    currenciesAccepted: 'AED',
    address: postalAddress(),
    geo: geoLd(),
    hasMap: site.mapUrl,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: site.mobile,
        email: site.email,
        contactType: 'customer service',
        areaServed: 'AE',
        availableLanguage: ['en', 'ar'],
        url: `https://wa.me/${site.whatsapp}`,
      },
      {
        '@type': 'ContactPoint',
        telephone: site.landline,
        email: site.email,
        contactType: 'customer service',
        areaServed: 'AE',
        availableLanguage: ['en', 'ar'],
      },
    ],
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:00',
    }],
    // Areas with their own page, plus Sharjah and Ajman (inside the confirmed pickup range).
    areaServed: [
      { '@type': 'Place', name: 'Dubai Investment Park (DIP 1 and DIP 2)' },
      { '@type': 'Place', name: 'Jebel Ali' },
      { '@type': 'Place', name: 'Dubai South' },
      { '@type': 'Place', name: 'Arabian Ranches' },
      { '@type': 'Place', name: 'The Green Community' },
      DUBAI,
      { '@type': 'City', name: 'Sharjah' },
      { '@type': 'City', name: 'Ajman' },
    ],
    // sameAs = official profiles only. mapUrl is a Maps *search* URL, not a profile (still used for hasMap).
    sameAs: Object.values(site.social),
  };
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID(),
    url: config.siteUrl + '/',
    name: site.shortName,
    alternateName: site.name,
    inLanguage: 'en',
    publisher: ref(BUSINESS_ID()),
  };
}

// Reference to the business with the fields Google wants inline (name, address) for
// Service.provider / JobPosting.hiringOrganization; @id ties it to the full node.
function providerRef() {
  return {
    '@type': 'AutoRepair',
    '@id': BUSINESS_ID(),
    name: site.name,
    telephone: site.mobile,
    address: postalAddress(),
    url: config.siteUrl + '/',
  };
}

function orgRef() {
  return {
    '@type': 'Organization',
    '@id': BUSINESS_ID(),
    name: site.name,
    url: config.siteUrl + '/',
    logo: { '@type': 'ImageObject', url: abs(site.logo) },
  };
}

const faqLd = (faq, path) =>
  faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        ...(path ? { '@id': `${pageUrl(path)}#faq`, url: pageUrl(path), isPartOf: ref(WEBSITE_ID()) } : {}),
        mainEntity: faq
          .filter((f) => (f.q || f.question) && (f.a || f.answer))
          .map((f) => ({
            '@type': 'Question',
            name: stripTags(f.q || f.question),
            acceptedAnswer: { '@type': 'Answer', text: f.a || f.answer },
          })),
      }
    : null;

const breadcrumbLd = (items, path) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  ...(path ? { '@id': `${pageUrl(path)}#breadcrumb` } : {}),
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: it.path ? absPath(it.path) : undefined,
  })),
});

function webPageLd({ path, type = 'WebPage', name, description, image, hasCrumbs, mainEntity, aboutBusiness = true, extra = {} }) {
  const url = pageUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description: description || undefined,
    inLanguage: 'en',
    isPartOf: ref(WEBSITE_ID()),
    ...(aboutBusiness ? { about: ref(BUSINESS_ID()) } : {}),
    publisher: ref(BUSINESS_ID()),
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(image) } } : {}),
    ...(hasCrumbs ? { breadcrumb: ref(`${url}#breadcrumb`) } : {}),
    ...(mainEntity ? { mainEntity: ref(mainEntity) } : {}),
    ...extra,
  };
}

const SPEC_HUB = {
  Chinese: { name: 'Chinese cars', path: '/chinese-car-service-dip/' },
  German: { name: 'German cars', path: '/german-car-specialist-dip/' },
  Japanese: { name: 'Japanese cars', path: '/japanese-car-service-dip/' },
  American: { name: 'American cars', path: '/american-car-repair-dip/' },
};

function crumbsForPage(page) {
  if (!page?.path || page.path === '/') return [];
  const crumbs = [{ name: 'Home', path: '/' }];
  const type = page.type;
  if (type === 'service' || type === 'services_index') {
    if (page.path !== '/services/') crumbs.push({ name: 'Services', path: '/services/' });
  } else if (type === 'brand' || type === 'specialization' || type === 'specializations_index') {
    if (page.path !== '/specializations/') {
      crumbs.push({ name: 'Specialize', path: '/specializations/' });
    }
    const m = String(page.subtitle || '').match(/^(Chinese|German|Japanese|American|European)\b/i);
    const group = m ? m[1].replace(/^\w/, (c) => c.toUpperCase()) : null;
    const hub = group && SPEC_HUB[group];
    // Never repeat a crumb (European makes map to /specializations/, which is already in the trail).
    if (hub && page.path !== hub.path && type === 'brand' && !crumbs.some((c) => c.path === hub.path)) crumbs.push(hub);
  } else if (type === 'location') {
    crumbs.push({ name: 'Services', path: '/services/' });
  } else if (type === 'blog_category') {
    crumbs.push({ name: 'Blog', path: '/blog/' });
  }
  crumbs.push({ name: page.nav_label || page.h1 || page.title, path: page.path });
  return crumbs;
}

function crumbsForPost(post) {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
  ];
  if (post.category_slug && post.category_name) {
    crumbs.push({
      name: post.category_name,
      path: `/blog/category/${post.category_slug}/`,
    });
  }
  crumbs.push({ name: post.title, path: postPath(post) });
  return crumbs;
}

function breadcrumbHtml(items = []) {
  if (!items.length) return '';
  const parts = items.map((c, i) => {
    const last = i === items.length - 1;
    if (last || !c.path) return `<li><span aria-current="page">${escapeHtml(c.name)}</span></li>`;
    return `<li><a href="${escapeHtml(encodePath(c.path))}">${escapeHtml(c.name)}</a></li>`;
  });
  return `<nav aria-label="Breadcrumb"><ol>${parts.join('')}</ol></nav>`;
}

const WEBPAGE_TYPE = {
  contact: 'ContactPage',
  about: 'AboutPage',
  services_index: 'CollectionPage',
  specializations_index: 'CollectionPage',
  blog_index: 'CollectionPage',
  blog_category: 'CollectionPage',
  gallery: 'CollectionPage',
  careers_index: 'CollectionPage',
};

function itemListLd(path, items = []) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${pageUrl(path)}#list`,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nav_label || it.h1 || it.title,
      url: absPath(it.path),
    })),
  };
}

// /areas-we-serve/ is the hub that lists the area pages, not an area itself.
const AREAS_HUB = '/areas-we-serve/';
const isAreasHub = (page) => page.type === 'location' && page.path === AREAS_HUB;

// `lists` (optional): { items: [{path, nav_label, h1, title}] } for index pages.
function pageLd(page, lists = {}) {
  const out = [];
  const path = page.path;
  const url = pageUrl(path);
  const crumbs = crumbsForPage(page);
  const name = page.h1 || page.title;
  let mainEntity = null;
  const extra = {};

  if (page.type === 'service' || page.type === 'brand' || page.type === 'specialization' || page.type === 'spare_parts') {
    const label = page.nav_label || page.h1;
    const serviceType = page.type === 'spare_parts'
      ? 'Automotive spare parts supply and fitting'
      : page.type === 'service' ? label : `${label} service and repair`;
    mainEntity = `${url}#service`;
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': mainEntity,
      name,
      description: page.meta_description || undefined,
      url,
      serviceType,
      provider: providerRef(),
      areaServed: DUBAI,
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceLocation: { '@type': 'Place', name: site.name, address: postalAddress(), geo: geoLd() },
        servicePhone: { '@type': 'ContactPoint', telephone: site.mobile, contactType: 'customer service' },
      },
      ...(page.hero_image || page.card_image ? { image: abs(page.hero_image || page.card_image) } : {}),
      // Only a single make gets a Brand; group hubs ("German cars") are not brands.
      ...(page.type === 'brand' ? { brand: { '@type': 'Brand', name: label } } : {}),
      mainEntityOfPage: ref(`${url}#webpage`),
    });
  }
  if (page.type === 'location' && !isAreasHub(page)) {
    mainEntity = `${url}#service`;
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': mainEntity,
      name,
      description: page.meta_description || undefined,
      url,
      serviceType: 'Car service and repair',
      provider: providerRef(),
      areaServed: { '@type': 'Place', name: page.nav_label || page.h1, containedInPlace: DUBAI },
      mainEntityOfPage: ref(`${url}#webpage`),
    });
  }
  if (lists.items?.length) {
    const l = itemListLd(path, lists.items);
    if (l) { out.push(l); mainEntity = l['@id']; }
  }
  if (page.path === '/booking/' || page.type === 'booking') {
    extra.potentialAction = {
      '@type': 'ReserveAction',
      name: 'Book car service',
      target: { '@type': 'EntryPoint', urlTemplate: url, actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'] },
      provider: ref(BUSINESS_ID()),
    };
  }
  if (page.path === '/contact/' || page.type === 'contact') {
    mainEntity = BUSINESS_ID();
    extra.significantLink = [site.mapUrl, `https://wa.me/${site.whatsapp}`];
  }
  if (page.path === '/') mainEntity = BUSINESS_ID();

  const type = page.path === '/contact/' ? 'ContactPage'
    : isAreasHub(page) ? 'CollectionPage'
    : (WEBPAGE_TYPE[page.type] || 'WebPage');
  out.unshift(webPageLd({
    path,
    type,
    name: page.title || name,
    description: page.meta_description,
    image: page.hero_image || page.card_image,
    hasCrumbs: crumbs.length > 0,
    mainEntity,
    extra,
  }));
  if (crumbs.length) out.push(breadcrumbLd(crumbs, path));
  const f = faqLd(page.faq, path);
  if (f) out.push(f);
  return out;
}

const EMPLOYMENT_SCHEMA = {
  'Full-time': 'FULL_TIME',
  'Part-time': 'PART_TIME',
  Contract: 'CONTRACTOR',
  Temporary: 'TEMPORARY',
};

function jobLd(job) {
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.body_html || job.meta_description || job.excerpt || '',
    datePosted: new Date(job.published_at).toISOString().slice(0, 10),
    employmentType: EMPLOYMENT_SCHEMA[job.employment_type] || 'FULL_TIME',
    hiringOrganization: { ...orgRef(), sameAs: Object.values(site.social) },
    jobLocation: {
      '@type': 'Place',
      address: postalAddress(),
      geo: geoLd(),
      name: job.location || site.addressLocality,
    },
    identifier: { '@type': 'PropertyValue', name: site.name, value: job.slug },
    url: absPath(jobPath(job)),
  };
}

const wordCount = (h = '') => stripTags(h).split(/\s+/).filter(Boolean).length;

function postLd(post) {
  const path = postPath(post);
  const url = pageUrl(path);
  const image = abs(post.image || site.defaultOgImage);
  const out = [
    webPageLd({
      path,
      name: post.seo_title || post.title,
      description: post.meta_description || post.excerpt,
      image: post.image || site.defaultOgImage,
      hasCrumbs: true,
      aboutBusiness: false,
      mainEntity: `${url}#article`,
      extra: {
        datePublished: new Date(post.published_at).toISOString(),
        dateModified: new Date(post.updated_at || post.published_at).toISOString(),
      },
    }),
    breadcrumbLd(crumbsForPost(post), path),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: trunc(post.title, 110),
      description: post.meta_description || post.excerpt || undefined,
      image: [image],
      datePublished: new Date(post.published_at).toISOString(),
      dateModified: new Date(post.updated_at || post.published_at).toISOString(),
      url,
      mainEntityOfPage: ref(`${url}#webpage`),
      isPartOf: ref(WEBSITE_ID()),
      inLanguage: 'en',
      ...(post.category_name ? { articleSection: post.category_name } : {}),
      ...(post.body_html ? { wordCount: wordCount(post.body_html) } : {}),
      author: orgRef(),
      publisher: orgRef(),
    },
  ];
  const f = faqLd(post.faq, path);
  if (f) out.push(f);
  return out;
}

/* ---------- <head> injection ---------- */

function headHtml({
  title, description, canonicalPath, image, imageAlt, type = 'website',
  noindex = false, jsonLd = [], omitCanonical = false,
}) {
  const url = canonicalPath ? absPath(canonicalPath) : '';
  const img = abs(image || site.defaultOgImage);
  const imgType = /\.png(\?|$)/i.test(img) ? 'image/png' : 'image/jpeg';
  const desc = description ? trunc(description, 160) : '';
  const ogAlt = imageAlt || `${title || site.name} – Master Mechanics Garage DIP 2`;
  const lines = [
    `<title>${escapeHtml(trunc(title, 60))}</title>`,
    desc ? `<meta name="description" content="${escapeHtml(desc)}">` : '',
    !omitCanonical && url ? `<link rel="canonical" href="${escapeHtml(url)}">` : '',
    `<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'}">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="${escapeHtml(site.name)}">`,
    `<meta property="og:title" content="${escapeHtml(trunc(title, 60))}">`,
    desc ? `<meta property="og:description" content="${escapeHtml(desc)}">` : '',
    url ? `<meta property="og:url" content="${escapeHtml(url)}">` : '',
    canonicalPath === '/' ? `<link rel="preload" as="image" href="${escapeHtml(img)}" fetchpriority="high">` : '',
    `<meta property="og:image" content="${escapeHtml(img)}">`,
    `<meta property="og:image:alt" content="${escapeHtml(ogAlt)}">`,
    `<meta property="og:image:width" content="${site.defaultOgImageWidth}">`,
    `<meta property="og:image:height" content="${site.defaultOgImageHeight}">`,
    `<meta property="og:image:type" content="${imgType}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(trunc(title, 60))}">`,
    `<meta name="twitter:image" content="${escapeHtml(img)}">`,
    desc ? `<meta name="twitter:description" content="${escapeHtml(desc)}">` : '',
    `<link rel="icon" href="${escapeHtml(site.favicon)}">`,
  ];
  for (const ld of [websiteLd(), businessLd(), ...jsonLd].filter(Boolean)) {
    // escape "<" so a stray "</script>" in content can never break out of the tag
    lines.push(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`);
  }
  return lines.filter(Boolean).join('\n    ');
}

/* ---------- crawlable fallback HTML (replaced by React on load) ---------- */

const li = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

function rich(s = '') {
  return richTextToHtml(s, { escapeHtml, encodePath });
}

function sectionsHtml(content = {}) {
  const parts = [];
  const intro = Array.isArray(content.intro) ? content.intro : content.intro ? [content.intro] : [];
  intro.forEach((p) => parts.push(`<p>${rich(p)}</p>`));
  for (const s of content.sections || []) {
    if (s.heading) parts.push(`<h2>${escapeHtml(s.heading)}</h2>`);
    (s.paragraphs || []).forEach((p) => parts.push(`<p>${rich(p)}</p>`));
    if (s.bullets?.length) {
      parts.push(li(s.bullets.map((b) => (b.title ? `<strong>${escapeHtml(b.title)}</strong>: ${rich(b.text || '')}` : rich(b)))));
    }
    const rel = s.related_links || (s.links || []).map((l) => (typeof l === 'object' ? l : { href: l, text: decodeURIComponent(l) }));
    if (rel.length) {
      parts.push(li(rel.map((l) => {
        const href = typeof l === 'object' ? l.href : l;
        const text = typeof l === 'object' ? (l.text || href) : href;
        return `<a href="${escapeHtml(encodePath(href))}">${escapeHtml(text)}</a>`;
      })));
    }
  }
  return parts.join('');
}

function napFallbackHtml() {
  return `<h2>Contact information</h2><ul>
    <li><a href="${escapeHtml(site.mapUrl)}" rel="noopener noreferrer" target="_blank">${escapeHtml(site.addressLine)}</a></li>
    <li><a href="tel:${escapeHtml(site.mobile)}">Mobile: ${escapeHtml(site.mobileDisplay)}</a></li>
    <li><a href="tel:${escapeHtml(site.landline)}">Landline: ${escapeHtml(site.landlineDisplay)}</a></li>
    <li><a href="https://wa.me/${escapeHtml(site.whatsapp)}" rel="noopener noreferrer" target="_blank">WhatsApp ${escapeHtml(site.mobileDisplay)}</a></li>
    <li><a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></li>
    <li>${escapeHtml(site.hours)}</li>
  </ul>`;
}

function relatedHtml(content = {}) {
  const rel = content.related_links || [];
  if (!rel.length) return '';
  return `<h2>Related services & guides</h2>${li(rel.map((l) => {
    const href = typeof l === 'object' ? l.href : l;
    const text = typeof l === 'object' ? (l.text || href) : href;
    return `<a href="${escapeHtml(encodePath(href))}">${escapeHtml(text)}</a>`;
  }))}`;
}

function faqHtml(faq = []) {
  if (!faq.length) return '';
  return `<h2>Frequently asked questions</h2>${faq
    .map((f) => `<h3>${escapeHtml(f.q || f.question)}</h3><p>${rich(f.a || f.answer)}</p>`)
    .join('')}`;
}

async function navLinksHtml() {
  // Keep SSR crawl nav aligned with the slim React footer (hubs only).
  return `<nav aria-label="Site">${li([
    '<a href="/">Home</a>',
    '<a href="/services/">Services</a>',
    '<a href="/specializations/">Specialize</a>',
    '<a href="/areas-we-serve/">Areas we serve</a>',
    '<a href="/maintenance-service/">Maintenance</a>',
    '<a href="/ac-repair-service/">AC repair</a>',
    '<a href="/car-brake-service/">Brakes</a>',
    '<a href="/engine-repair-service/">Engine</a>',
    '<a href="/german-car-specialist-dip/">German cars</a>',
    '<a href="/japanese-car-service-dip/">Japanese cars</a>',
    '<a href="/blog/">Blog</a>',
    '<a href="/about/">About</a>',
    '<a href="/contact/">Contact</a>',
    '<a href="/booking/">Book</a>',
    '<a href="/faq/">FAQ</a>',
  ])}</nav>`;
}

async function pageFallback(page) {
  const c = page.content || {};
  let body = '';
  if (page.type === 'home') {
    if (c.intro?.length || c.sections?.length) {
      body += sectionsHtml(c);
      body += relatedHtml(c);
      body += faqHtml(page.faq);
    } else {
      body += `<p>${escapeHtml(c.hero?.sub || '')}</p>`;
      // Mirror what the React home page renders, so the first HTML response carries the same
      // content, links and FAQ that the FAQPage JSON-LD describes.
      if (c.why?.items?.length) {
        body += `<h2>${escapeHtml(c.why.title || 'Why Choose Us')}</h2>`;
        if (c.why.intro) body += `<p>${escapeHtml(c.why.intro)}</p>`;
        body += c.why.items.map((i) => `<h3>${escapeHtml(i.title)}</h3><p>${escapeHtml(i.text)}</p>`).join('');
      }
      if ((c.services || []).length) {
        body += `<h2>${escapeHtml(c.servicesTitle || 'Our Services')}</h2>`;
        body += c.services.map((s) => `<h3><a href="${escapeHtml(encodePath(s.path))}">${escapeHtml(s.title)}</a></h3><p>${escapeHtml(s.text)}</p>`).join('');
      }
      if (c.closing) body += `<p>${escapeHtml(c.closing)}</p>`;
      const rl = (c.related_links || []).filter((l) => l?.href && l?.text);
      if (rl.length) body += li(rl.map((l) => `<a href="${escapeHtml(encodePath(l.href))}">${escapeHtml(l.text)}</a>`));
      body += faqHtml(page.faq);
    }
  } else if (page.type === 'services_index') {
    const all = await listPagesByType('service');
    body += li(all.map((s) => {
      const label = String(s.keywords || '').split(',')[0].trim() || s.nav_label || s.h1;
      return `<a href="${escapeHtml(encodePath(s.path))}">${escapeHtml(label)}</a>`;
    }));
  } else if (page.type === 'specializations_index') {
    const hubs = await listPagesByType('specialization');
    const groups = c.groups || [];
    if (hubs.length) {
      body += `<h2>Specialist groups</h2>${li(hubs.map((s) => {
        const label = s.nav_label || s.h1 || s.title;
        return `<a href="${escapeHtml(encodePath(s.path))}">${escapeHtml(label)}</a>`;
      }))}`;
    }
    for (const g of groups) {
      if (g.heading) body += `<h2>${escapeHtml(g.heading)}</h2>`;
      const paths = (g.paths || []).filter(
        (p) => !/german-car-specialist|japanese-car-service|american-car-repair|chinese-car-service/.test(p),
      );
      if (paths.length) {
        body += li(paths.map((href) => {
          const text = decodeURIComponent(String(href)).replace(/\/$/, '').split('/').pop()
            .replace(/-service-dubai|-repair-dubai/g, '')
            .replace(/-/g, ' ');
          return `<a href="${escapeHtml(encodePath(href))}">${escapeHtml(text)}</a>`;
        }));
      }
      const hub = {
        German: '/german-car-specialist-dip/',
        Japanese: '/japanese-car-service-dip/',
        American: '/american-car-repair-dip/',
        Chinese: '/chinese-car-service-dip/',
      }[g.heading];
      if (hub) body += `<p><a href="${escapeHtml(encodePath(hub))}">View ${escapeHtml(g.heading)} specialist hub →</a></p>`;
    }
  } else if (page.type === 'blog_index' || page.type === 'blog_category') {
    if (page.type === 'blog_category') {
      body += `<p>${escapeHtml(page.meta_description || `${page.h1 || 'Articles'} from Master Mechanics Garage in Dubai Investment Park.`)}</p>`;
    }
    const posts = await listPosts(c.category_slug);
    body += posts.length
      ? li(posts.map((p) => `<a href="${escapeHtml(encodePath(p.path))}">${escapeHtml(p.title)}</a>`))
      : '<p>No articles in this category yet.</p>';
    if (page.type === 'blog_category') {
      body += '<p><a href="/blog/">View all blog articles</a></p>';
    }
  } else if (page.type === 'gallery') {
    body += `<p>${escapeHtml(page.meta_description || 'Photos from our Dubai Investment Park workshop and completed car repairs.')}</p>`;
    const imgs = await listGallery();
    body += imgs.map((g) => `<figure><img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.alt || site.name)}"><figcaption>${escapeHtml(g.alt || '')}</figcaption></figure>`).join('');
    body += '<p><a href="/services/">Explore our car services</a> · <a href="/contact/">Visit the workshop</a></p>';
  } else if (page.type === 'careers_index') {
    const jobs = await listJobs();
    body += page.body_html || sectionsHtml(c);
    body += jobs.length
      ? `<h2>Open roles</h2>${li(jobs.map((j) => `<a href="${escapeHtml(encodePath(j.path))}">${escapeHtml(j.title)}</a>`))}`
      : '<p>No open roles right now. Check back or send a CV via the contact page.</p>';
  } else if (page.type === 'spare_parts') {
    const brands = await listPagesByType('brand');
    body += (c.intro || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    body += `<p><a href="${escapeHtml(site.mapUrl)}">${escapeHtml(site.addressLine)}</a></p>`;
    body += li(brands.map((s) => {
      const label = String(s.keywords || '').split(',')[0].trim() || s.nav_label || s.h1;
      return `<a href="${escapeHtml(encodePath(s.path))}">${escapeHtml(label)}</a>`;
    }));
    body += relatedHtml(c);
    body += faqHtml(page.faq);
  } else if (page.type === 'faq') {
    body += faqHtml(await listFaqs());
  } else if (page.path === '/contact/' || page.type === 'contact') {
    body += napFallbackHtml();
    body += relatedHtml(c);
  } else if (page.path === '/booking/' || page.type === 'booking') {
    body += sectionsHtml(c) + napFallbackHtml();
    body += relatedHtml(c);
  } else if (page.path === '/about/') {
    const about = { ...c, sections: (c.sections || []).filter((s) => !/contact/i.test(s.heading || '')) };
    body += sectionsHtml(about) + napFallbackHtml();
  } else {
    body += page.body_html ? stripDuplicateHero(page.body_html) : sectionsHtml(c);
    body += relatedHtml(c);
    body += faqHtml(page.faq);
  }
  const crumbs = breadcrumbHtml(crumbsForPage(page));
  return `<main>${crumbs}<h1>${escapeHtml(page.h1 || page.title)}</h1>${body}</main>${await navLinksHtml()}`;
}

/* ---------- public API: resolve a URL to head + fallback + status ---------- */

export async function resolveRoute(path) {
  // Live Yoast archives: /blog/category/<slug>/
  const cat = path.match(/^\/blog\/category\/([^/]+)\/$/);
  if (cat) return resolvePage(path);

  const jobMatch = path.match(/^\/careers\/([^/]+)\/$/);
  if (jobMatch && jobMatch[1] !== '') {
    const job = await getJob(jobMatch[1]);
    if (job) {
      const canonical = jobPath(job);
      return {
        status: 200,
        boot: await buildBoot({ primary: { [jobKey(job.slug)]: job } }),
        canonicalPath: canonical,
        head: headHtml({
          title: job.seo_title || job.title,
          description: trunc(job.meta_description || job.excerpt || stripTags(job.body_html || ''), 145),
          canonicalPath: canonical,
          type: 'article',
          noindex: shouldNoindexPath(canonical),
          jsonLd: [jobLd(job)],
        }),
        fallback: `<main>${breadcrumbHtml([
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers/' },
          { name: job.title, path: canonical },
        ])}<article><h1>${escapeHtml(job.title)}</h1><p>${escapeHtml(job.employment_type || '')} · ${escapeHtml(job.location || '')}</p>${job.body_html || ''}</article></main>${await navLinksHtml()}`,
      };
    }
  }

  // /blog/<category>/<slug>/
  const m = path.match(/^\/blog\/([^/]+)\/([^/]+)\/$/);
  if (m) {
    const post = await getPost(foldLookalikes(m[1]), m[2]);
    if (!post) return resolvePage(path);
    const canonical = postPath(post);
    return {
      status: 200,
      // Same shape as GET /api/post (route handler adds `path`).
      boot: await buildBoot({ primary: { [postKey(post.category_slug, post.slug)]: { ...post, path: canonical } } }),
      canonicalPath: canonical,
      head: headHtml({
        title: post.seo_title || `${post.title}`.slice(0, 60),
        description: trunc(post.meta_description || post.excerpt || stripTags(post.body_html || ''), 145),
        canonicalPath: canonical,
        image: post.image,
        type: 'article',
        jsonLd: postLd(post),
      }),
      fallback: `<main>${breadcrumbHtml(crumbsForPost(post))}<article><h1>${escapeHtml(post.title)}</h1>${post.body_html || sectionsHtml(post.content)}${relatedHtml(post.content)}${faqHtml(post.faq)}</article></main>${await navLinksHtml()}`,
    };
  }

  return resolvePage(path);
}

// Pages an index page links to, for its ItemList (same order as the page shows them).
async function indexItems(page) {
  try {
    if (page.type === 'services_index') return await listPagesByType('service');
    if (isAreasHub(page)) return (await listPagesByType('location')).filter((p) => p.path !== AREAS_HUB);
    if (page.type === 'specializations_index') {
      const [hubs, brands] = await Promise.all([listPagesByType('specialization'), listPagesByType('brand')]);
      return [...hubs, ...brands];
    }
    if (page.type === 'blog_index' || page.type === 'blog_category') {
      const cat = page.type === 'blog_category' ? (page.path.match(/^\/blog\/category\/([^/]+)\/$/) || [])[1] : undefined;
      const posts = await listPosts(cat);
      return posts.map((p) => ({ path: postPath(p), title: p.title }));
    }
  } catch { /* structured data must never break a page */ }
  return [];
}

async function resolvePage(path) {
  const page = await getPageByPath(path);
  if (!page) return notFound(path);
  let faq = page.faq;
  if (page.type === 'faq') {
    faq = (await listFaqs()).map((f) => ({ q: f.question, a: f.answer }));
  }
  const noindex = !!(page.noindex || shouldNoindexPath(page.path));
  const lists = { items: await indexItems(page) };
  return {
    status: 200,
    // Same object GET /api/page returns (raw page, not the FAQ-merged copy used for JSON-LD).
    boot: await buildBoot({ primary: { [pageKey(page.path)]: page }, listKeys: listKeysForPage(page) }),
    canonicalPath: page.path,
    head: headHtml({
      title: page.title,
      description: page.meta_description,
      canonicalPath: page.path,
      image: page.hero_image || page.card_image,
      imageAlt: page.og_image_alt || `${page.h1 || page.title} at Master Mechanics Garage DIP 2`,
      noindex,
      jsonLd: pageLd({ ...page, faq }, lists),
    }),
    fallback: await pageFallback(page),
  };
}

async function notFound(path = '/404/') {
  return {
    status: 404,
    // Site + nav only, so the header/footer render; no page entry, the client shows its 404 view.
    boot: await buildBoot(),
    canonicalPath: path,
    head: headHtml({
      title: `Page not found - ${site.shortName}`,
      description: '',
      canonicalPath: path,
      noindex: true,
      omitCanonical: true,
    }),
    fallback: '<main><h1>Page not found</h1><p><a href="/">Back to the homepage</a></p></main>',
  };
}

/* ---------- sitemap.xml / robots.txt ---------- */

export async function buildSitemap() {
  const { sitemapEntries } = await import('./data.js');
  const entries = await sitemapEntries();
  // No <lastmod>: seed/admin bumps updated_at in bulk, so dates look like "today" for every URL
  // and Google treats that signal as untrustworthy. Loc-only sitemap is safer.
  const urls = entries.map((e) => `  <url>
    <loc>${escapeHtml(absPath(e.path))}</loc>
  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

/** Replaces old WordPress sitemap_index.xml so Search Console stops chasing dead post-sitemap URLs. */
export function buildSitemapIndex() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${escapeHtml(`${config.siteUrl}/sitemap.xml`)}</loc>
  </sitemap>
</sitemapindex>
`;
}

export const robotsTxt = () => `# Master Mechanics Garage LLC
# ${site.addressLine}
# ${site.mobileDisplay} · ${site.landlineDisplay} · ${site.email}
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin
Disallow: /admin/

# CSS/JS/images are allowed. Utility pages use meta noindex (not robots Disallow).
# Single canonical sitemap only.

Sitemap: ${config.siteUrl}/sitemap.xml
`;

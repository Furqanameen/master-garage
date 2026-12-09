/**
 * SEO recovery plan constants (Phases 1–5).
 * Single source for redirects, noindex utility pages, and indexable keepers.
 */

export const NOINDEX_PATHS = new Set([
  '/thank-you/',
  '/booking/',
  '/gallery/',
  '/careers/',
  '/spare-parts/',
  '/car-service-centre-in-dubai-investment-park-dip-auto-workshop/',
]);

export const NOINDEX_PATH_PREFIXES = [
  '/admin',
  '/blog/category/',
  '/careers/',
];

/** Paths that must 301 in one hop (no chains). */
export const PLAN_REDIRECTS = {
  '/spare-parts/': '/services/',
  '/feed/': '/blog/',
  '/comments/feed/': '/blog/',
  '/workshop/': '/about/',
  '/appointment/': '/booking/',
  '/car-service-centre-in-dubai-investment-park-dip-auto-workshop/': '/',
  '/car-ac-gas-refill-and-repair/': '/ac-repair-service/',
  '/repair-service/': '/engine-repair-service/',
  '/engine-overhaul-service/': '/engine-repair-service/',
  '/minor-car-service/': '/maintenance-service/',
  '/major-car-service/': '/maintenance-service/',
  '/car-computer-diagnostics/': '/check-engine-light-diagnostics/',
  '/car-brake-pad-replacement/': '/car-brake-service/',
  '/brake-fluid-change/': '/car-brake-service/',
  '/alternator-repair/': '/car-electrical-repair/',
  '/starter-motor-repair/': '/car-electrical-repair/',
  '/shock-absorber-replacement/': '/suspension-and-steering-repair/',
  '/power-steering-repair/': '/suspension-and-steering-repair/',
  '/car-tyre-replacement/': '/wheel-alignment-and-tire-balancing/',
  '/spark-plug-replacement/': '/maintenance-service/',
  '/serpentine-belt-replacement/': '/engine-repair-service/',
  '/throttle-body-cleaning/': '/engine-repair-service/',
  '/exhaust-system-repair/': '/engine-repair-service/',
  '/hail-damage-and-rust-repair/': '/car-denting-painting-service/',
  '/service-wheel-balancing/': '/wheel-alignment-and-tire-balancing/',
  '/electrical-repair-service/': '/car-electrical-repair/',
  '/car-denting-painting-service-2/': '/car-denting-painting-service/',
  '/car-denting-and-painting/': '/car-denting-painting-service/',
  '/repair-service-2/': '/engine-repair-service/',
  // Legacy WordPress URLs Search Console reports as 404 that have an exact equivalent (GSC, 9 Dec 2026).
  // Date/tag archives and Elementor templates stay 404 on purpose: no equivalent page.
  '/home/': '/',
  '/ford/': '/ford-service-dubai/',
  '/care-tips/': '/blog/category/care-tips/',
  '/diagnostic/': '/check-engine-light-diagnostics/',
  '/exhaust-system/': '/engine-repair-service/',
  // Make specialist pages stay published & listed under /specializations/
  // Areas → hub
  '/car-repair-south-dubai/': '/areas-we-serve/',
  '/car-service-dubai-marina/': '/areas-we-serve/',
  '/car-service-jumeirah-village-circle/': '/areas-we-serve/',
  '/car-service-mudon/': '/areas-we-serve/',
  '/car-service-dubai-sports-city/': '/areas-we-serve/',
  '/car-service-al-barsha/': '/areas-we-serve/',
  '/car-service-al-furjan/': '/areas-we-serve/',
  '/car-service-remraam/': '/areas-we-serve/',
  '/car-service-dubai-industrial-city/': '/areas-we-serve/',
  // Blog thin / duplicate clusters
  '/blog/care-tips/how-affordable-tire-balancing-can-extend-the-life-of-your-tires/': '/wheel-alignment-and-tire-balancing/',
  '/blog/care-tips/how-expert-wheel-balancing-improves-vehicle-safety/': '/wheel-alignment-and-tire-balancing/',
  '/blog/care-tips/maximise-tire-life-with-regular-balancing/': '/wheel-alignment-and-tire-balancing/',
  '/blog/care-tips/when-and-how-often-should-you-balance-your-tires/': '/wheel-alignment-and-tire-balancing/',
  '/blog/care-tips/why-regular-wheel-balancing-is-crucial-for-highway-driving/': '/wheel-alignment-and-tire-balancing/',
  '/blog/care-tips/why-tire-balancing-matters-for-extended-tire-lifespan/': '/wheel-alignment-and-tire-balancing/',
  '/blog/care-tips/5-signs-you-need-professional-car-dent-repair-asap/': '/car-denting-painting-service/',
  '/blog/care-tips/how-to-choose-the-best-car-dent-repair-service/': '/car-denting-painting-service/',
  '/blog/uncategorized/5-signs-that-indicate-its-time-to-repaint-your-car/': '/car-denting-painting-service/',
  '/blog/care-tips/the-importance-of-timely-brake-pad-replacement-for-your-safety/': '/car-brake-service/',
  '/blog/uncategorized/explore-why-timely-brake-pad-replacement-is-critical-for-safety/': '/car-brake-service/',
  '/blog/care-tips/why-ignoring-engine-service-can-lead-to-catastrophic-failures/': '/engine-repair-service/',
  '/blog/care-tips/why-ignoring-minor-engine-issues-can-lead-to-major-repairs/': '/engine-repair-service/',
  '/blog/care-tips/why-car-engine-service-should-be-part-of-your-regular-car-care-routine/': '/engine-repair-service/',
  '/blog/care-tips/preventative-car-engine-services-every-driver-should-know/': '/engine-repair-service/',
  // Blog consolidation approved by the owner on 10 Dec 2026: thin or duplicate posts merge into the
  // strongest page on the same topic (brand pages were rewritten to 700+ words the same day).
  '/blog/auto-service/mercedes-car-servicing-in-dubai/': '/mercedes-service-dubai/',
  '/blog/auto-service/audi-car-servicing-in-dubai/': '/audi-service-dubai/',
  '/blog/auto-service/bmw-car-servicing-in-dubai-keep-your-bmw-in-top-condition/': '/bmw-service-dubai/',
  '/blog/category/auto-service/': '/blog/',
  '/blog/uncategorized/the-hidden-benefits-of-regular-fuel-injector-maintenance/': '/blog/uncategorized/what-is-a-fuel-injector-service-and-why-does-your-car-need-it/',
  '/blog/care-tips/fuel-injector-calibration-for-peak-engine-performance/': '/blog/uncategorized/what-is-a-fuel-injector-service-and-why-does-your-car-need-it/',
  '/blog/care-tips/how-a-car-painting-service-can-instantly-boost-your-vehicles-appeal/': '/car-denting-painting-service/',
  '/blog/care-tips/5-signs-its-time-for-car-denting-and-painting-services/': '/car-denting-painting-service/',
  '/blog/care-tips/why-car-detailing-increases-your-vehicles-resale-value/': '/blog/care-tips/the-complete-car-detailing-procedure-from-interior-cleaning-to-ceramic-coating/',
  '/blog/care-tips/why-professional-cooling-system-repair-is-worth-it/': '/blog/uncategorized/what-every-driver-should-know-about-cooling-system-repair/',
  '/blog/care-tips/essential-services-offered-by-a-professional-car-service-centre/': '/blog/care-tips/common-car-problems-only-an-expert-repair-service-can-fix/',
  '/blog/care-tips/how-expert-car-repair-services-improve-vehicle-lifespan/': '/blog/care-tips/common-car-problems-only-an-expert-repair-service-can-fix/',
  '/blog/care-tips/common-car-problems-that-an-auto-workshop-can-solve-efficiently/': '/blog/care-tips/common-car-problems-only-an-expert-repair-service-can-fix/',
  '/blog/care-tips/what-sets-the-best-auto-workshops-apart-from-the-rest/': '/blog/care-tips/common-car-problems-only-an-expert-repair-service-can-fix/',
  // Briefly live on 10 Dec after an 80-character slug cut; the post keeps its original 82-character URL.
  '/blog/care-tips/how-often-should-you-get-your-brakes-checked-a-complete-guide-to-brake-maintenan/': '/blog/care-tips/how-often-should-you-get-your-brakes-checked-a-complete-guide-to-brake-maintenance/',
};

/** Cyrillic WP typos */
export const LEGACY_REDIRECTS = {
  // Point straight at the final pages (no chains) now that the auto-service posts are merged.
  '/blog/category/аuto-service/': '/blog/',
  '/blog/аuto-service/mercedes-car-servicing-in-dubai/': '/mercedes-service-dubai/',
  '/blog/аuto-service/audi-car-servicing-in-dubai/': '/audi-service-dubai/',
  '/blog/аuto-service/bmw-car-servicing-in-dubai-keep-your-bmw-in-top-condition/': '/bmw-service-dubai/',
};

export const ALL_REDIRECTS = { ...PLAN_REDIRECTS, ...LEGACY_REDIRECTS };

export function redirectFor(path) {
  const to = ALL_REDIRECTS[path];
  return to ? { to_path: to, status: 301 } : null;
}

export function shouldNoindexPath(path = '') {
  if (NOINDEX_PATHS.has(path)) return true;
  return NOINDEX_PATH_PREFIXES.some((p) => path === p || path.startsWith(p));
}

/** Resolve internal href through the plan so templates never link to a hop. */
export function finalUrl(href = '') {
  if (!href || typeof href !== 'string') return href;
  let h = href.startsWith('/') ? href : `/${href}`;
  if (!h.includes('.') && !h.endsWith('/')) h += '/';
  const seen = new Set();
  while (ALL_REDIRECTS[h] && !seen.has(h)) {
    seen.add(h);
    h = ALL_REDIRECTS[h];
  }
  return h;
}

export const KEEP_AREA_PATHS = [
  '/car-service-dubai-investment-park/',
  '/car-service-jebel-ali/',
  '/car-service-green-community/',
  '/car-service-dubai-south/',
  '/car-service-arabian-ranches/',
];

export const OWNER_MARKER_RE = /\{\{(OWNER|VERIFY):[^}]+\}\}/g;
export function hasUnresolvedOwnerMarkers(text = '') {
  // OWNER_MARKER_RE is global (/g), so .test() on it is stateful (lastIndex) and alternates
  // true/false for the same text. Reset before testing so the result is deterministic.
  OWNER_MARKER_RE.lastIndex = 0;
  return OWNER_MARKER_RE.test(String(text));
}

const OWN_HOST_RE = /^https?:\/\/(www\.)?mastermechanics\.ae(?=\/|$)/i;

/**
 * Point internal links in stored HTML (WordPress imports, admin edits) at their final URL so pages
 * never link to a 301 hop. Applied when serving; the stored HTML is not modified.
 * Only same-site page links change: assets (paths with a file extension), /wp-content/, /api/,
 * mailto/tel/anchors and other hosts are left exactly as written. Query string and #hash are kept.
 */
export function rewriteInternalLinks(html = '') {
  if (!html || typeof html !== 'string' || !/href/i.test(html)) return html;
  return html.replace(/(\shref\s*=\s*)(["'])([^"']*)\2/gi, (whole, pre, q, raw) => {
    const href = raw.trim();
    const local = href.replace(OWN_HOST_RE, '') || '/';
    if (!local.startsWith('/') || local.startsWith('//')) return whole;
    const cut = local.search(/[?#]/);
    const pathOnly = cut === -1 ? local : local.slice(0, cut);
    const tail = cut === -1 ? '' : local.slice(cut);
    if (/\.[a-z0-9]{2,5}$/i.test(pathOnly) || /^\/(wp-content|api|admin)(\/|$)/.test(pathOnly)) return whole;
    const target = finalUrl(pathOnly) + tail;
    return target === href ? whole : `${pre}${q}${target}${q}`;
  });
}


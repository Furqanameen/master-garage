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
  // Brands → hubs
  '/bmw-service-dubai/': '/german-car-specialist-dip/',
  '/mercedes-service-dubai/': '/german-car-specialist-dip/',
  '/audi-service-dubai/': '/german-car-specialist-dip/',
  '/mini-service-dubai/': '/german-car-specialist-dip/',
  '/toyota-service-dubai/': '/japanese-car-service-dip/',
  '/nissan-service-dubai/': '/japanese-car-service-dip/',
  '/lexus-service-dubai/': '/japanese-car-service-dip/',
  '/honda-service-dubai/': '/japanese-car-service-dip/',
  '/mitsubishi-service-dubai/': '/japanese-car-service-dip/',
  '/suzuki-service-dubai/': '/japanese-car-service-dip/',
  '/mazda-service-dubai/': '/japanese-car-service-dip/',
  '/infiniti-service-dubai/': '/japanese-car-service-dip/',
  '/ford-service-dubai/': '/american-car-repair-dip/',
  '/chevrolet-service-dubai/': '/american-car-repair-dip/',
  '/gmc-service-dubai/': '/american-car-repair-dip/',
  '/mg-service-dubai/': '/chinese-car-service-dip/',
  '/chery-service-dubai/': '/chinese-car-service-dip/',
  '/jetour-service-dubai/': '/chinese-car-service-dip/',
  '/jac-service-dubai/': '/chinese-car-service-dip/',
  '/geely-service-dubai/': '/chinese-car-service-dip/',
  '/byd-service-dubai/': '/chinese-car-service-dip/',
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
};

/** Cyrillic WP typos */
export const LEGACY_REDIRECTS = {
  '/blog/category/аuto-service/': '/blog/category/auto-service/',
  '/blog/аuto-service/mercedes-car-servicing-in-dubai/': '/blog/auto-service/mercedes-car-servicing-in-dubai/',
  '/blog/аuto-service/audi-car-servicing-in-dubai/': '/blog/auto-service/audi-car-servicing-in-dubai/',
  '/blog/аuto-service/bmw-car-servicing-in-dubai-keep-your-bmw-in-top-condition/': '/blog/auto-service/bmw-car-servicing-in-dubai-keep-your-bmw-in-top-condition/',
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
  return OWNER_MARKER_RE.test(String(text));
}

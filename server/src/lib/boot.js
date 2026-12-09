/**
 * First-render data embedded in the HTML response.
 *
 * Why: the React client used to fetch /api/page, /api/site and /api/nav after load. robots.txt
 * disallows /api/ for crawlers, so Googlebot's renderer could not load page data, the client fell
 * into its "Page not found" state and rewrote <head> to noindex with no canonical. Embedding the
 * same JSON the API would return lets the first render complete with zero API requests, for
 * crawlers and visitors alike, while /api/ stays closed to crawlers.
 *
 * Keys are the exact API paths the client passes to useApi() (without the /api prefix), so the
 * client can look them up without knowing anything else about the route.
 */
import { site } from '../site.js';
import { getNav, listPagesByType, listFaqs, listGallery, listJobs, listPosts } from '../data.js';

export const pageKey = (path) => `/page?path=${encodeURIComponent(path)}`;
export const postKey = (category, slug) =>
  `/post?category=${encodeURIComponent(category)}&slug=${encodeURIComponent(slug)}`;
export const jobKey = (slug) => `/job?slug=${encodeURIComponent(slug)}`;

/** List endpoints each page type requests during its first render (see client/src/pages/Lists.jsx). */
export const LIST_KEYS_BY_TYPE = {
  services_index: ['/pages?type=service', '/pages?type=specialization', '/pages?type=location'],
  specializations_index: ['/pages?type=specialization'],
  faq: ['/faqs'],
  gallery: ['/gallery'],
  careers_index: ['/jobs'],
};

export function listKeysForPage(page) {
  if (!page) return [];
  if (page.type === 'blog_index' || page.type === 'blog_category') {
    const cat = page.content?.category_slug;
    return [cat ? `/posts?category=${encodeURIComponent(cat)}` : '/posts'];
  }
  return LIST_KEYS_BY_TYPE[page.type] || [];
}

async function loadListKey(key) {
  const u = new URL(key, 'http://x');
  switch (u.pathname) {
    case '/pages': return listPagesByType(u.searchParams.get('type') || 'service');
    case '/faqs': return listFaqs();
    case '/gallery': return listGallery();
    case '/jobs': return listJobs();
    case '/posts': return listPosts(u.searchParams.get('category') || undefined);
    default: return undefined;
  }
}

// Nav is 4 queries and identical on every page: memoise briefly. Admin edits show within NAV_TTL_MS.
const NAV_TTL_MS = 60_000;
let navCache = { at: 0, value: null };
async function cachedNav() {
  const now = Date.now();
  if (navCache.value && now - navCache.at < NAV_TTL_MS) return navCache.value;
  const value = await getNav();
  navCache = { at: now, value };
  return value;
}
export function resetNavCache() { navCache = { at: 0, value: null }; }

/**
 * @param {object} opts
 * @param {Record<string, unknown>} [opts.primary] already-loaded entries, e.g. { [pageKey(p)]: page }
 * @param {string[]} [opts.listKeys] list endpoints to prefill
 */
export async function buildBoot({ primary = {}, listKeys = [] } = {}) {
  const api = { '/site': site, '/nav': await cachedNav(), ...primary };
  const lists = await Promise.all(listKeys.map(async (k) => [k, await loadListKey(k)]));
  for (const [k, v] of lists) if (v !== undefined) api[k] = v;
  return { v: 1, api };
}

/** Serialise for an inline <script type="application/json">: "<" and line separators can never break out. */
export function bootScriptTag(boot) {
  if (!boot) return '';
  const json = JSON.stringify(boot)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  return `<script id="__MM_BOOT__" type="application/json">${json}</script>`;
}

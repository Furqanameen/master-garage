/**
 * Server-embedded first-render data (see server/src/lib/boot.js) and the server-rendered
 * fallback HTML, both read once before React mounts.
 */
let boot = null;
try {
  const el = typeof document !== 'undefined' ? document.getElementById('__MM_BOOT__') : null;
  if (el) boot = JSON.parse(el.textContent);
} catch { boot = null; }

/** Data for an API path (e.g. "/page?path=%2F"), or undefined if the server did not embed it. */
export function readBoot(key) {
  const api = boot?.api;
  return api && Object.prototype.hasOwnProperty.call(api, key) ? api[key] : undefined;
}

let ssr = { path: null, html: '' };

/** Call before createRoot(): React replaces #root, so keep the crawlable server HTML for fallbacks. */
export function captureServerHtml() {
  const root = document.getElementById('root');
  ssr = { path: window.location.pathname, html: root ? root.innerHTML.trim() : '' };
}

/** Server HTML for the URL the visitor landed on; empty after client-side navigation. */
export function serverHtmlFor(pathname) {
  return ssr.path === pathname ? ssr.html : '';
}

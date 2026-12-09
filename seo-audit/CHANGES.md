# Changes log

## Phase 0 — Recon & plan
- `seo-audit/audit.csv`, `PLAN.md`, `STACK.md`, `OWNER_QUESTIONS.md`

## Phase 1 — Technical
- `server/src/seoPlan.js` redirects + noindex map
- robots.txt / sitemap rewrite; Related dedupe; DB redirect seed

## Phase 2 — Content
- `server/seed/data/expandedKeepPages.js` keepers expanded
- `/areas-we-serve/` added; OWNER markers stripped for publish with WhatsApp fallback

## Phase 3 — Linking
- Slim footer; `finalUrl` on related links; brand/area leaves 301 to hubs

## Phase 4 — On-page
- Homepage intent title; geo meta removed; noindex utilities

## Phase 5 — Guardrails
- `npm run seo:guard`; `BEFORE_AFTER.md`; `PHASE_RECONCILE.md`

## 2026-12-09 — Indexability fix: Googlebot was rendering every page as "Page not found" + noindex
**Evidence (Search Console, 9 Dec 2026):** live test of `/`, `/car-electrical-repair/`, `/ac-repair-service/` →
"Excluded by 'noindex' tag"; rendered HTML had `<title>Page not found — Master Mechanics</title>` and
`<meta name="robots" content="noindex,follow">`; page resources `/api/page`, `/api/nav`, `/api/site` "Googlebot blocked by robots.txt".
Index count fell 22 → 16 from 17 Nov (3 days after this app replaced WordPress on 14 Nov).

**Root cause:** the client fetched page data from `/api/*` after load (robots.txt: `Disallow: /api/`); any failed
request — not only a 404 — rendered `<NotFound/>` and `useSeo({ noindex: !!error })`, which rewrote robots to
noindex and removed the canonical (`canonicalPath` undefined), overriding the correct server-rendered head.

**Fix (no robots.txt change; /api/ stays closed to crawlers):**
- `server/src/lib/boot.js` (new) + `seo.js` `resolveRoute`: embed first-render data (`page`/`post`/`job`, `site`, `nav`,
  list prefills per page type) as `<script id="__MM_BOOT__" type="application/json">`; `<`, U+2028/9 escaped. Nav memoised 60 s.
- `client/src/boot.js` (new), `api.js`: `useApi` serves embedded data synchronously → zero API calls on first render.
- `DynamicPage.jsx`, `BlogPost.jsx`, `JobPost.jsx`: only `error.status === 404` shows NotFound/noindex; loading and
  non-404 failures render the server HTML (`components/ServerContent.jsx`, new) and leave `<head>` untouched (`useSeo({ skip })`).
- `server/src/index.js`: `X-Robots-Tag: noindex, nofollow` on `/api/*`; `/category-sitemap.xml` 301 → `/sitemap.xml`.
- `server/src/seoPlan.js`: `hasUnresolvedOwnerMarkers` reset `lastIndex` (global regex alternated true/false).

**Tested (offline):** 11 server tests (real `resolveRoute`/`inject`, fixture DB) + 7 headless-Chromium scenarios with
`/api/*` blocked: old client reproduces "Page not found"/noindex/no canonical; new client keeps index + canonical + content,
0 API calls; genuine 404 still noindex. Full `npm run build` + staging check still required.

## 2026-12-09 — Follow-up fixes (same branch)
- **Internal links past redirects** (`seoPlan.rewriteInternalLinks`, applied in `data.js` to page/post/job `body_html` when served):
  live crawl of all 91 sitemap URLs found body links to 7 redirecting URLs (`/electrical-repair-service/`, `/repair-service/`,
  `/repair-service-2/`, `/car-denting-painting-service-2/`, `/spare-parts/`, `/workshop/`, `/engine-repair-service` no slash).
  Stored HTML / admin editor unchanged. 20 tests.
- **Breadcrumb mismatch** on `/mini-service-dubai/`: visible "Home > Specialize > Specialize > MINI" vs schema
  "Home > Specialize > MINI". Hub crumb never repeated (client + server).
- **AutoRepair `sameAs`**: removed Google Maps *search* URL (not a profile); still `hasMap`.
- **Legacy 404s from GSC "Not found (404)"** with an exact equivalent now 301: `/home/` → `/`, `/ford/` → `/ford-service-dubai/`,
  `/care-tips/` → `/blog/category/care-tips/`, `/diagnostic/` → `/check-engine-light-diagnostics/`.
  Date/tag archives, `/blog/elementor-hf/footer-new/`, `/exhaust-system/` intentionally stay 404.
- Checked, no change needed: all 91 sitemap URLs 200 + self canonical + index in server HTML, one H1 each, valid JSON-LD,
  no duplicate titles/descriptions/H1s; GSC manual actions & security: none; Breadcrumbs report: valid.

# Stack detection (Phase 0)

| Layer | Implementation |
| --- | --- |
| App | **PERN**: PostgreSQL + Express + React (Vite) + Node |
| Content source | Seed JS under `server/seed/data/*.js` (+ `wp-dump.json`) → upserted into Postgres (`pages`, `posts`, `jobs`) |
| Routing | React Router SPA; Express `resolveRoute` SSR-injects `<head>`, JSON-LD, crawlable fallback HTML |
| Sitemap | `server/src/seo.js` → `buildSitemap()` / `buildSitemapIndex()`; entries from `sitemapEntries()` in `data.js` |
| robots.txt | `robotsTxt()` in `seo.js` (Disallow `/api/`, `/admin`, `/thank-you/`) |
| Redirects | `HARD_REDIRECTS` in `server/src/data.js` + `redirects` table; Nginx www→apex + http→https in `deploy/nginx.conf` |
| Deploy | `pm2` (`ecosystem.config.cjs`), Nginx, optional Docker; docs in `DEPLOY.md` |
| Admin | React `/admin` → `/api/admin/*` (careers/services/blogs/leads/password) |

**Canonical host:** `https://mastermechanics.ae` (non-www). Nginx already 301s `www` and HTTP.

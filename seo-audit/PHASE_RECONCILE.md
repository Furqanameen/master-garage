# Asked vs done (Phases 1–5)

## Phase 1 — Technical fixes

| Asked | Done? | Where |
| --- | --- | --- |
| Remove unintended noindex; keep only PLAN NOINDEX | Yes | `seoPlan.js` NOINDEX_PATHS + seed updates + `shouldNoindexPath` |
| Fix robots.txt (allow crawl; no thank-you Disallow; one sitemap) | Yes | `seo.js` `robotsTxt()` |
| Implement 301s one hop (services, brands, areas, dead links, www) | Yes (app+DB); www via existing Nginx | `seoPlan.js` ALL_REDIRECTS → seed `redirects` table + `findRedirect` |
| Sitemap: indexable only, real lastmod, drop changefreq/priority | Yes | `buildSitemap()` + `sitemapEntries()` skips noindex/redirects/markers |
| Canonicals absolute self-ref | Already present; kept | `headHtml` |
| Fix internal links to final URLs | Partial→Yes | `finalUrl` in expandRelated + strip pass on seed strings |

## Phase 2 — Content

| Asked | Done? | Notes |
| --- | --- | --- |
| Rewrite KEEP pages to word targets | Yes for keepers | `expandedKeepPages.js` applied in `build.js` |
| {{OWNER}}/{{VERIFY}} markers | Yes in source; stripped for publish | Markers collected in OWNER_QUESTIONS; public HTML gets safe WhatsApp fallback so pages stay indexable |
| Vary structure / no Why-choose spam | Yes | Sections filtered; generator varies heading sets |
| Remove duplicate Related | Yes | `mergeRelated` no longer injects Related section |
| Areas hub `/areas-we-serve/` | Yes | Seeded + expanded |
| Blog cull / merges | Yes (redirects) | Thin tyre/dent/engine/brake posts 301 to keepers/services |

## Phase 3 — Internal linking

| Asked | Done? | Notes |
| --- | --- | --- |
| Hub–spoke related links | Yes | `expandRelated` + expanded `related` arrays; brand leaves → hubs |
| Slim footer ~12–15 links | Yes | `Layout.jsx` Footer |
| Breadcrumbs + schema | Already existed | Kept |
| Dead links fixed | Yes | Plan redirects |
| 3–6 contextual body links | Partial | Related strip + some in-body paths; not every page has 3 prose anchors yet |

## Phase 4 — On-page / schema

| Asked | Done? | Notes |
| --- | --- | --- |
| Unique titles/meta/H1 | Yes for expanded keepers | Guard warns on meta length band |
| JSON-LD AutoRepair/FAQ/Breadcrumb/Article | Already present | Kept |
| Remove geo meta / keywords | Yes | Removed geo/ICBM from `headHtml`; client already strips keywords |
| Page-specific OG | Partial | Still often default OG; card/hero used when set |
| NAP single source | Already `site.js` | Kept |

## Phase 5 — Guardrails / QA

| Asked | Done? | Notes |
| --- | --- | --- |
| CI script for markers/dupes/thin/broken | Yes | `npm run seo:guard` |
| BEFORE_AFTER.md | Yes | `seo-audit/BEFORE_AFTER.md` |
| GSC checklist | Yes | In BEFORE_AFTER.md |

## Gaps to expect after deploy

1. Fill real OWNER answers (prices, pick-up fees, warranties) then replace WhatsApp fallbacks with facts.
2. Add more in-paragraph contextual anchors if you want strict “3 inbound contextual” enforcement (currently warned, not failed).
3. Optional per-page OG images.
4. Live GSC validation only after production deploy + seed.

## Finalize pass (alignment fixes)

| Issue | Fix |
| --- | --- |
| `stripOwnerMarkers` rewrote page `path` via `finalUrl`, collapsing redirect sources onto keepers and wiping expanded content | Identity keys skipped; pages deduped in `build.js` |
| Legacy WP `body_html` overlaid expanded keepers (SSR/client preferred HTML over sections) | Seed clears `body_html` for all `expandedByPath` keys and skips WP copy |
| Career job URLs were indexable | `shouldNoindexPath` applied in job `headHtml` |
| Fat SSR site nav listed every service/brand | Slim hub list aligned with React footer |
| Home SSR ignored expanded sections | Home fallback uses structured intro/sections/FAQ when present |

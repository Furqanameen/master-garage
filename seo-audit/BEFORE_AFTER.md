# Before / After (Phase 5)

Measured against local seed + SSR after Phases 1–5 (7 Dec 2026).

| Metric | Before (Phase 0 audit) | After |
| --- | --- | --- |
| Sitemap URL count | ~141 | ~70 (indexable only; noindex/redirects/OWNER-stripped keepers) |
| Service unique-word median | ~148 | Keepers typically **800–900** words (expanded) |
| Area page overlap | ~86–92% | Keepers rewritten + non-kept → `/areas-we-serve/` |
| Brand leaf URLs | 21 indexable | **301 → 4 hubs** |
| Footer links | ~89 | **~15** hub links |
| Related block | Duplicated (section + strip) | **Single** RelatedStrip |
| robots.txt thank-you Disallow | Yes | **Removed** (meta noindex only) |
| Dead blog links | 5 unique 404 targets | **301** in `seoPlan.js` + DB redirects |
| Utility noindex | thank-you + spare-parts + old DIP | + booking, gallery, careers, blog categories |
| www → apex | Nginx configured | Unchanged (verify live) |

## Search Console checklist

1. Deploy build + `npm run db:init` + `npm run db:seed` (no `db:reset`).
2. Submit **only** `https://mastermechanics.ae/sitemap.xml`; remove old WP sitemap properties if still listed.
3. Validate fix on: noindex, 404, robots.txt blocked.
4. Request indexing for top ~20 keepers (home, services hub, AC, maintenance, brakes, engine, 4 brand hubs, DIP area, areas hub, contact).
5. Re-check coverage in 3–4 weeks.

## Commands

```bash
npm run seo:guard    # CI guardrails
npm run db:seed      # upsert content + redirects
npm run build && pm2 restart mastermechanics
```

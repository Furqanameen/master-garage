# Before / After (Phase 5 — content cleanup pass)

Measured against local `buildAll()` + `npm run seo:guard` after the live-site cleanup (7 Dec 2026).

## Structural (unchanged / confirmed live)

| Metric | Before (Phase 0) | After |
| --- | --- | --- |
| Sitemap URL count | ~141 | **~70** indexable (`curl` live confirmed 70) |
| Brand leaf URLs | 21 indexable | **301 → 4 hubs** (e.g. `/bmw-service-dubai/` → German hub) |
| Area clones | Many thin pages | **301 → `/areas-we-serve/`** (e.g. Al Barsha) |
| Footer links | ~89 | **~15** hubs |
| Related block | Duplicated | **Single** RelatedStrip + in-body markdown links |
| OWNER fallback leak | `current details (confirm on WhatsApp)` | **Removed**; guard fails if it reappears |
| www → apex | Nginx | Confirmed `301` to apex |

## Content quality (this pass)

| Check | Result |
| --- | --- |
| `{{OWNER}}` / `(confirm on WhatsApp)` in seed | **0** |
| Self-referential “invented claims” copy | **Removed** |
| Address/hours in body/FAQ | **Dedupe enforced** (NAP lives in contact/footer) |
| Meta length | **140–160**, unique, no doubled “Independent…” pad |
| Contextual body links | **≥3** markdown links on article/index keepers (home uses service cards) |
| Page OG image | Per-path `hero_image` + descriptive `og:image:alt` |
| `seo:guard` | **Pass** |

## Per-page unique words & contextual links (indexable seed)

| Path | Words | Unique | Meta chars | Body links out | Body links in |
| --- | --- | --- | --- | --- | --- |
| `/` | 449 | 253 | 147 | 0* | 0 |
| `/about/` | 407 | 202 | 160 | 7 | 0 |
| `/ac-repair-service/` | 924 | 410 | 146 | 6 | 12 |
| `/american-car-repair-dip/` | 656 | 333 | 153 | 6 | 2 |
| `/areas-we-serve/` | 955 | 382 | 156 | 14 | 8 |
| `/blog/` | 208 | 117 | 156 | 7 | 0 |
| `/car-battery-replacement/` | 878 | 407 | 160 | 6 | 4 |
| `/car-brake-service/` | 895 | 418 | 147 | 6 | 16 |
| `/car-denting-painting-service/` | 900 | 419 | 146 | 6 | 3 |
| `/car-detailing-ceramic-coating/` | 912 | 430 | 142 | 6 | 2 |
| `/car-electrical-repair/` | 888 | 419 | 150 | 6 | 6 |
| `/car-gearbox-transmission-service/` | 900 | 409 | 158 | 6 | 2 |
| `/car-key-programming/` | 927 | 398 | 156 | 6 | 3 |
| `/car-overheating-repair/` | 889 | 405 | 147 | 6 | 7 |
| `/car-radiator-repair/` | 899 | 409 | 152 | 6 | 3 |
| `/car-service-arabian-ranches/` | 654 | 292 | 148 | 6 | 1 |
| `/car-service-dubai-investment-park/` | 650 | 284 | 157 | 6 | 2 |
| `/car-service-dubai-south/` | 652 | 285 | 146 | 6 | 1 |
| `/car-service-green-community/` | 653 | 284 | 146 | 6 | 1 |
| `/car-service-jebel-ali/` | 651 | 289 | 152 | 6 | 2 |
| `/check-engine-light-diagnostics/` | 914 | 412 | 152 | 6 | 18 |
| `/chinese-car-service-dip/` | 681 | 343 | 151 | 6 | 2 |
| `/clutch-repair-service/` | 915 | 416 | 159 | 6 | 2 |
| `/contact/` | 363 | 180 | 153 | 5 | 4 |
| `/coolant-flush-service/` | 899 | 417 | 157 | 6 | 3 |
| `/ecu-programming-service/` | 933 | 406 | 158 | 6 | 3 |
| `/engine-repair-service/` | 911 | 411 | 140 | 6 | 6 |
| `/faq/` | 428 | 230 | 153 | 6 | 1 |
| `/german-car-specialist-dip/` | 652 | 332 | 148 | 6 | 2 |
| `/injector-cleaning-service/` | 898 | 405 | 156 | 6 | 1 |
| `/japanese-car-service-dip/` | 675 | 333 | 144 | 6 | 1 |
| `/maintenance-service/` | 894 | 395 | 151 | 6 | 28 |
| `/oil-change-service/` | 923 | 398 | 142 | 6 | 2 |
| `/pickup-and-drop-off-car-service/` | 972 | 394 | 154 | 6 | 9 |
| `/pre-purchase-car-inspection/` | 919 | 428 | 153 | 6 | 5 |
| `/rta-vehicle-inspection-service/` | 887 | 415 | 156 | 6 | 2 |
| `/services/` | 603 | 271 | 156 | 18 | 32 |
| `/specializations/` | 441 | 220 | 146 | 8 | 23 |
| `/suspension-and-steering-repair/` | 908 | 419 | 154 | 6 | 3 |
| `/thermostat-replacement/` | 881 | 407 | 155 | 6 | 1 |
| `/timing-belt-replacement/` | 882 | 402 | 147 | 6 | 2 |
| `/water-pump-replacement/` | 897 | 401 | 148 | 6 | 4 |
| `/wheel-alignment-and-tire-balancing/` | 890 | 411 | 144 | 6 | 4 |

\*Home outbound markdown is 0 by design; the React home uses service/brand card links instead.

## Duplicate titles / descriptions

- Guard enforces **unique titles** and **unique meta descriptions** across indexable seed pages.
- Repeated Independent-workshop meta padding **removed**.

## Sitemap rules (app)

- Indexable only: published, not `noindex`, not in `ALL_REDIRECTS`, no unresolved `{{OWNER}}`.
- `lastmod` from DB `updated_at` / post `published_at`.
- No `changefreq` / `priority`.
- Jobs under `/careers/` remain noindex via path prefix.

## Search Console checklist

1. Deploy build + `npm run db:init` + `npm run db:seed` (no `db:reset`).
2. Confirm `sitemap.xml` ≈ 70 and excludes brand leaves / area clones / utilities.
3. Validate noindex / 404 / robots in GSC.
4. Request indexing for top keepers (home, services, AC, maintenance, brakes, engine, 4 brand hubs, DIP area, areas hub, contact).
5. Re-check coverage in 3–4 weeks.

## Commands

```bash
npm run seo:guard
npm run db:seed
npm run build && pm2 restart mastermechanics
# or: SEED=1 bash deploy/deploy.sh
```

## Still needs owner facts (not invented here)

Real drive times, price bands, named technicians, job photos, and warranty wording — add via `{{OWNER:…}}` only when ready; unresolved markers keep a page out of the sitemap.

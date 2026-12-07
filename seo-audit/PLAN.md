# SEO recovery plan — Master Mechanics (Phase 0)

**Status:** awaiting your `approved` (edit this file freely, then reply **approved**).  
**Do not run Phases 1–5 until approved.**

Audit snapshot (local DB + SSR, Dec 2026): **144** content URLs · **141** in sitemap · service unique-word **median ~148** (range 120–340) · area overlap **~86–92%** · footer **~89** links · related block **rendered twice**.

---

## A. Stack (short)

PERN site: seed → Postgres → Express SSR head/JSON-LD/sitemap → React. Redirects in `data.js` + DB + Nginx. Full notes: `STACK.md`. Metrics: `audit.csv`.

---

## B. GSC issue root causes

### B1. Unintended / reported `noindex` (validation failed)

| Source | File:line (approx) | What it does |
| --- | --- | --- |
| Meta robots from `page.noindex` | `server/src/seo.js` ~341 | `noindex,follow` when flag true |
| Hard-force paths | `server/src/data.js` ~138–144 | Always noindex: `/thank-you/`, `/spare-parts/`, old DIP URL |
| Seed force | `server/seed/index.js` ~177–184 | Clears noindex on most types; keeps thank-you + old DIP URL |
| HTTP header | `server/src/index.js` ~151–153 | Sets `X-Robots-Tag: noindex, follow` when head contains noindex (incl. `/thank-you/`) |
| Admin shell | `server/src/index.js` ~122–129 | `/admin` → `noindex,nofollow` |
| 404 | `server/src/seo.js` ~580–591 | 404 pages noindex, no canonical |
| Client fallback | `client/src/pages/DynamicPage.jsx` ~22 | `noindex` if API 404 |

**Currently intentional noindex pages in DB:** `/thank-you/`, `/spare-parts/` (also 301), `/car-service-centre-in-dubai-investment-park-dip-auto-workshop/` (also 301).

**Why GSC still shows ~20 “Excluded by noindex”:** mix of (1) `/thank-you/` still noindex by design, (2) **404 responses that also send noindex**, (3) `/admin`, (4) **live production possibly not on the latest seed** that cleared Yoast-era `noindex=true`, (5) legacy URLs Google still probes. Phase 1 will clear any remaining published pages that should be indexable and keep noindex only where this plan says NOINDEX.

### B2. Blocked by robots.txt (the “1”)

`Disallow: /thank-you/` in `server/src/seo.js` ~637.  
**Phase 1:** remove Disallow; keep **meta/X-Robots noindex** on thank-you only (Google’s preferred pattern).

### B3. Thin / near-duplicate content (main ranking cause)

- Services: ~120–340 unique body words; shared “Why choose…” + related boilerplate.
- Related rendered **twice**: `seoOverlay.js` `mergeRelated` (~927–935) pushes a “Related services & guides” **section**, and `DynamicPage.jsx` (~67–71) also renders `<RelatedStrip>`.
- Areas: template swap via `locationCopy.js`; **~90% token overlap** sibling-to-sibling.
- Brands: generic; Chinese/American/Japanese sets heavily overlapped.
- Footer lists **all** services + brands + areas (~89 links) in `Layout.jsx` Footer.

### B4. Dead internal links (404)

| Dead URL | Fix (301 / rewrite links to) |
| --- | --- |
| `/service-wheel-balancing/` | `/wheel-alignment-and-tire-balancing/` |
| `/electrical-repair-service/` | `/car-electrical-repair/` |
| `/car-denting-painting-service-2/` | `/car-denting-painting-service/` |
| `/repair-service-2/` | `/repair-service/` (then merge per plan) |
| `/car-denting-and-painting/` | `/car-denting-painting-service/` |

### B5. www

Nginx already 301s `www` → `https://mastermechanics.ae` (`deploy/nginx.conf`). Verify live; no app change required if DNS still points both hosts here.

---

## C. Proposed final indexable map (~52 URLs)

Target band **45–60**. Counts below ≈ **52** before optional blog culls you approve in OWNER_QUESTIONS.

### Core (8)
`/` · `/services/` · `/specializations/` · `/about/` · `/contact/` · `/faq/` · `/blog/` · `/areas-we-serve/` **(new hub)**

### Utility (NOINDEX,follow — not in sitemap) (5)
`/booking/` · `/thank-you/` · `/gallery/` · `/careers/` · `/careers/automotive-technician-dip/`

### Service hubs + spokes (≈22)
**Keep+expand hubs:**  
`/maintenance-service/` · `/engine-repair-service/` · `/ac-repair-service/` · `/car-electrical-repair/` · `/car-brake-service/` · `/suspension-and-steering-repair/` · `/wheel-alignment-and-tire-balancing/` · `/car-denting-painting-service/` · `/car-detailing-ceramic-coating/` · `/car-overheating-repair/` *(cooling hub)* · `/check-engine-light-diagnostics/` *(diagnostics hub)* · `/pre-purchase-car-inspection/` · `/pickup-and-drop-off-car-service/` · `/oil-change-service/` · `/car-battery-replacement/` · `/car-gearbox-transmission-service/` · `/clutch-repair-service/` · `/timing-belt-replacement/` · `/injector-cleaning-service/` · `/ecu-programming-service/` · `/rta-vehicle-inspection-service/` · `/car-key-programming/`

**Cooling spokes (keep under hub):**  
`/car-radiator-repair/` · `/water-pump-replacement/` · `/thermostat-replacement/` · `/coolant-flush-service/`

### Brand hubs only (4) — individuals 301 into hubs unless OWNER keeps some
`/german-car-specialist-dip/` · `/japanese-car-service-dip/` · `/american-car-repair-dip/` · `/chinese-car-service-dip/`

### Areas (5 + hub)
Keep: DIP · Jebel Ali · Green Community · Dubai South · Arabian Ranches  
New: `/areas-we-serve/`  
(Adjust list via OWNER_QUESTIONS.)

### Blog (≈8–12 keepers after cull)
Keep index `/blog/`. **NOINDEX** all `/blog/category/*/`.  
Keep strongest differentiated posts (brand service guides + a few non-overlapping care tips); **MERGE/NOINDEX** tyre-balancing cluster and thin duplicates (see table). Exact keep list editable after OWNER Q12.

---

## D. Action table (every current URL)

Legend: **KEEP+EXPAND** · **MERGE → url (301)** · **NOINDEX** · **DELETE+301** · **FIX** (tech only)

### Core / static
| URL | Action |
| --- | --- |
| `/` | KEEP+EXPAND (500–700 words; intent title) |
| `/about/` | KEEP+EXPAND |
| `/contact/` | KEEP+EXPAND (NAP single source) |
| `/workshop/` | MERGE → `/about/` (301) |
| `/faq/` | KEEP+EXPAND (real FAQs only) |
| `/gallery/` | NOINDEX (thin utility) |
| `/booking/` | NOINDEX (conversion utility; still linked in nav/CTA) |
| `/thank-you/` | NOINDEX (remove robots Disallow) |
| `/spare-parts/` | DELETE+301 → `/services/` (already) |
| `/car-service-centre-in-dubai-investment-park-dip-auto-workshop/` | DELETE+301 → `/` or DIP area (already → DIP area; change target to `/` **or** keep → DIP — **recommend → `/`**) |
| `/services/` | KEEP+EXPAND (true hub) |
| `/specializations/` | KEEP+EXPAND (true hub) |
| `/careers/` | NOINDEX |
| `/careers/automotive-technician-dip/` | NOINDEX |
| `/admin/` | NOINDEX (already) |

### Services
| URL | Action |
| --- | --- |
| `/ac-repair-service/` | KEEP+EXPAND (AC hub) |
| `/car-ac-gas-refill-and-repair/` | MERGE → `/ac-repair-service/` (section: gas types / leak test) |
| `/engine-repair-service/` | KEEP+EXPAND |
| `/repair-service/` | MERGE → `/engine-repair-service/` |
| `/engine-overhaul-service/` | MERGE → `/engine-repair-service/` (overhaul section) |
| `/maintenance-service/` | KEEP+EXPAND (service hub) |
| `/minor-car-service/` | MERGE → `/maintenance-service/` |
| `/major-car-service/` | MERGE → `/maintenance-service/` |
| `/check-engine-light-diagnostics/` | KEEP+EXPAND (diagnostics hub) |
| `/car-computer-diagnostics/` | MERGE → `/check-engine-light-diagnostics/` |
| `/car-brake-service/` | KEEP+EXPAND |
| `/car-brake-pad-replacement/` | MERGE → `/car-brake-service/` (pads section) |
| `/brake-fluid-change/` | MERGE → `/car-brake-service/` |
| `/car-overheating-repair/` | KEEP+EXPAND (cooling hub) |
| `/car-radiator-repair/` | KEEP+EXPAND (spoke) |
| `/water-pump-replacement/` | KEEP+EXPAND (spoke) |
| `/thermostat-replacement/` | KEEP+EXPAND (spoke) |
| `/coolant-flush-service/` | KEEP+EXPAND (spoke) |
| `/car-electrical-repair/` | KEEP+EXPAND |
| `/alternator-repair/` | MERGE → `/car-electrical-repair/` |
| `/starter-motor-repair/` | MERGE → `/car-electrical-repair/` |
| `/car-battery-replacement/` | KEEP+EXPAND |
| `/car-key-programming/` | KEEP+EXPAND |
| `/ecu-programming-service/` | KEEP+EXPAND |
| `/suspension-and-steering-repair/` | KEEP+EXPAND |
| `/shock-absorber-replacement/` | MERGE → `/suspension-and-steering-repair/` |
| `/power-steering-repair/` | MERGE → `/suspension-and-steering-repair/` |
| `/wheel-alignment-and-tire-balancing/` | KEEP+EXPAND |
| `/car-tyre-replacement/` | MERGE → `/wheel-alignment-and-tire-balancing/` |
| `/oil-change-service/` | KEEP+EXPAND |
| `/spark-plug-replacement/` | MERGE → `/maintenance-service/` or `/engine-repair-service/` (**recommend maintenance**) |
| `/serpentine-belt-replacement/` | MERGE → `/engine-repair-service/` |
| `/throttle-body-cleaning/` | MERGE → `/engine-repair-service/` |
| `/injector-cleaning-service/` | KEEP+EXPAND |
| `/timing-belt-replacement/` | KEEP+EXPAND |
| `/car-gearbox-transmission-service/` | KEEP+EXPAND |
| `/clutch-repair-service/` | KEEP+EXPAND |
| `/exhaust-system-repair/` | MERGE → `/engine-repair-service/` |
| `/car-denting-painting-service/` | KEEP+EXPAND |
| `/hail-damage-and-rust-repair/` | MERGE → `/car-denting-painting-service/` |
| `/car-detailing-ceramic-coating/` | KEEP+EXPAND |
| `/pre-purchase-car-inspection/` | KEEP+EXPAND |
| `/pickup-and-drop-off-car-service/` | KEEP+EXPAND |
| `/rta-vehicle-inspection-service/` | KEEP+EXPAND |
| `/car-service-dubai-investment-park/` | KEEP+EXPAND as **primary area** (not merge to home — home = workshop brand; this = DIP local intent) |

### Brand hubs / brand leaves
| URL | Action |
| --- | --- |
| `/german-car-specialist-dip/` | KEEP+EXPAND |
| `/japanese-car-service-dip/` | KEEP+EXPAND |
| `/american-car-repair-dip/` | KEEP+EXPAND |
| `/chinese-car-service-dip/` | KEEP+EXPAND |
| `/bmw-service-dubai/` · `/mercedes-service-dubai/` · `/audi-service-dubai/` · `/mini-service-dubai/` | MERGE → `/german-car-specialist-dip/` *(unless OWNER keeps BMW/Merc/Audi standalone)* |
| `/toyota-service-dubai/` · `/nissan-service-dubai/` · `/lexus-service-dubai/` · `/honda-service-dubai/` · `/mitsubishi-service-dubai/` · `/suzuki-service-dubai/` · `/mazda-service-dubai/` · `/infiniti-service-dubai/` | MERGE → `/japanese-car-service-dip/` |
| `/ford-service-dubai/` · `/chevrolet-service-dubai/` · `/gmc-service-dubai/` | MERGE → `/american-car-repair-dip/` |
| `/mg-service-dubai/` · `/chery-service-dubai/` · `/jetour-service-dubai/` · `/jac-service-dubai/` · `/geely-service-dubai/` · `/byd-service-dubai/` | MERGE → `/chinese-car-service-dip/` |

### Areas
| URL | Action |
| --- | --- |
| `/areas-we-serve/` | **CREATE** KEEP+EXPAND hub |
| `/car-service-dubai-investment-park/` | KEEP+EXPAND |
| `/car-service-jebel-ali/` | KEEP+EXPAND |
| `/car-service-green-community/` | KEEP+EXPAND |
| `/car-service-dubai-south/` | KEEP+EXPAND |
| `/car-service-arabian-ranches/` | KEEP+EXPAND |
| `/car-repair-south-dubai/` | MERGE → `/areas-we-serve/` (#south-dubai) |
| `/car-service-dubai-marina/` | MERGE → `/areas-we-serve/` |
| `/car-service-jumeirah-village-circle/` | MERGE → `/areas-we-serve/` |
| `/car-service-mudon/` | MERGE → `/areas-we-serve/` |
| `/car-service-dubai-sports-city/` | MERGE → `/areas-we-serve/` |
| `/car-service-al-barsha/` | MERGE → `/areas-we-serve/` |
| `/car-service-al-furjan/` | MERGE → `/areas-we-serve/` |
| `/car-service-remraam/` | MERGE → `/areas-we-serve/` |
| `/car-service-dubai-industrial-city/` | MERGE → `/areas-we-serve/` |

### Blog categories
| URL | Action |
| --- | --- |
| `/blog/` | KEEP+EXPAND |
| `/blog/category/care-tips/` | NOINDEX |
| `/blog/category/maintenance/` | NOINDEX |
| `/blog/category/auto-service/` | NOINDEX |
| `/blog/category/uncategorized/` | NOINDEX |

### Blog posts (default)
| Pattern / URL | Action |
| --- | --- |
| `/blog/auto-service/bmw-…` · `mercedes-…` · `audi-…` | KEEP+EXPAND (tie to brand hubs) **or** MERGE into brand hub if still thin after rewrite attempt |
| Tyre/wheel balancing cluster (6+ near-dup posts) | KEEP **one** best post; others MERGE → that post or → `/wheel-alignment-and-tire-balancing/` |
| Dent/paint near-dups | KEEP one; MERGE rest → keeper or `/car-denting-painting-service/` |
| Engine-service near-dups | KEEP one; MERGE rest → keeper or `/engine-repair-service/` |
| Brake-pad near-dups | KEEP one; MERGE rest → `/car-brake-service/` |
| Cooling / injector / detailing singles | KEEP+EXPAND if unique; else MERGE to service spoke |
| Remaining care-tips with dead links | FIX links + KEEP or NOINDEX if <600 words after cleanup |

*(Full post-by-post list can be tightened in Phase 2 using `audit.csv` + OWNER Q12; defaults above are binding unless you edit.)*

---

## E. Redirect table (Phase 1 — single hop)

Include existing hard redirects; add:

```
/workshop/                                              → /about/
/car-ac-gas-refill-and-repair/                          → /ac-repair-service/
/repair-service/                                        → /engine-repair-service/
/engine-overhaul-service/                               → /engine-repair-service/
/minor-car-service/                                     → /maintenance-service/
/major-car-service/                                     → /maintenance-service/
/car-computer-diagnostics/                              → /check-engine-light-diagnostics/
/car-brake-pad-replacement/                             → /car-brake-service/
/brake-fluid-change/                                    → /car-brake-service/
/alternator-repair/                                     → /car-electrical-repair/
/starter-motor-repair/                                  → /car-electrical-repair/
/shock-absorber-replacement/                            → /suspension-and-steering-repair/
/power-steering-repair/                                 → /suspension-and-steering-repair/
/car-tyre-replacement/                                  → /wheel-alignment-and-tire-balancing/
/spark-plug-replacement/                                → /maintenance-service/
/serpentine-belt-replacement/                           → /engine-repair-service/
/throttle-body-cleaning/                                → /engine-repair-service/
/exhaust-system-repair/                                 → /engine-repair-service/
/hail-damage-and-rust-repair/                           → /car-denting-painting-service/
/service-wheel-balancing/                               → /wheel-alignment-and-tire-balancing/
/electrical-repair-service/                             → /car-electrical-repair/
/car-denting-painting-service-2/                        → /car-denting-painting-service/
/car-denting-and-painting/                              → /car-denting-painting-service/
/repair-service-2/                                      → /engine-repair-service/
# all individual brand URLs → respective hub (see §D)
# non-kept area URLs → /areas-we-serve/
/spare-parts/                                           → /services/   (existing)
/car-service-centre-in-dubai-investment-park-dip-auto-workshop/ → /  (recommended retarget)
www + http                                              → https://mastermechanics.ae$request_uri (nginx)
```

---

## F. Phase 1–5 preview (after approval only)

1. **Tech:** clear bad noindex; robots fix; 301 map; sitemap only indexable + real lastmod; fix internal links; dedupe Related; shrink footer.  
2. **Content:** rewrite KEEP pages to word targets; `{{OWNER}}` / `{{VERIFY}}` markers; exclude unresolved from sitemap.  
3. **Linking:** hub–spoke + 3–6 contextual body links; breadcrumbs.  
4. **On-page/schema:** unique titles/H1/meta; FAQ/Service/Article LD; NAP config.  
5. **Guardrails:** CI script + BEFORE_AFTER.md + GSC checklist.

---

## G. Stop

Reply **approved** (optionally after editing this PLAN + answering `OWNER_QUESTIONS.md`) to start Phase 1.

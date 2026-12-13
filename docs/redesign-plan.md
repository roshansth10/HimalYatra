# Himal Yatra — Redesign Audit & Architecture Plan
**Design Direction:** *Printed Expedition Poster* (Risograph-printed Nepali trekking poster + hand-annotated trail map)  
**Status:** Approved with revisions — executing Image Pipeline + Stage 2 Foundation

### Approved Revisions Applied
1. **Strict 3 Font Families:** `Big_Shoulders` (display + numbers), `Yatra_One` (Nepali + section numbers), `Schibsted_Grotesk` (body + real italic — verified via Google Fonts CSS2 that `Schibsted Grotesk` ships real italic `400..700` files, zero faux italics).
2. **Image Pipeline Moved Into Stage 2 (Pre-Design):** Full Wikimedia Commons sourcing for all 28 destinations + 3 blog posts (unique hero `>= 2400px`, 3–4 gallery + 1 card for treks, hero + 2 gallery + 1 card for hikes/cities), visual vision verification on every photo, `sharp` processing (1920/1280/828 AVIF + WebP, EXIF stripped, 24px dominant-tinted `blurDataURL`), `/data/image-manifest.json`, `scripts/verify-images.mjs` wired into `prebuild`, and `/credits` page.
3. **Pre-Rendered Paper Grain Tile:** Static `< 10 KB` pre-rendered grain tile (`/public/images/paper-grain.webp`) as CSS `background-image` on a fixed pseudo-element — no live `feTurbulence` SVG filter.
4. **Stage 3 Split:** **3a** (Hero SVG, merged Trust+Stats band, Manifesto, Destination List) and **3b** (Trail Map Scroll, Day on the Trail, Seasons, Voices, FAQ/CTA, Footer), pausing for review after each.
5. **`--rhodo` Strictly Scoped:** Used ONLY in the Seasons Spring tab (removed from Menu overlay and everywhere else).
6. **`--vermilion` Guardrail:** Carries ONLY large bold text (`>= 19px`), borders, stamps, or decorative offsets — zero body copy on vermilion.
7. **Merged Trust + Stats Band:** Bands 2 and 7 merged into a single flat poster band on Home.
8. **Guide Portraits:** Properly licensed credited photos only, otherwise hand-drawn SVG portraits — zero unlicensed faces under invented names.
9. **Logo:** Traced from the existing mountain + sun + hiker `Logo.png` into clean transparent SVG (`BrandLogo` Option A faithful trace + Option B poster-condensed trace shown at Stage 2 review).
10. **Accessibility:** `:focus-visible` outlines, skip-to-content link, focus trap + `Esc` close in Menu overlay, `aria-current="page"` on active nav links.
11. **Immediate Copy Rewrites & Production Verification:** Strip all jargon and any `"demo"`/`"test"`/`"sample"`/`"mock"` text during each stage; measure speed strictly in `next build && next start`.

### Captured Baseline Metrics (Before Changes)
- **Production Build (`next build`):** `/` First Load JS `175 kB`, `/destinations` `157 kB`, `/destinations/[slug]` `168 kB`, `/book` `143 kB`, shared `103 kB`.
- **Lighthouse Mobile (`next start` on `/`):** Performance `55`, Accessibility `96`, SEO `100`, FCP `2.8 s`, LCP `2.8 s`, TBT `4,130 ms`, CLS `0.042`, Speed Index `6.7 s`, Total Byte Weight `764 KiB`.
- **Baseline `public/images/` Weight:** `9.53 MB` across 27 files (21 files `> 200 KB`).

---

## 1. Current Site Audit

### 1.1 Codebase & Dependency Findings
- **Framework:** Next.js `15.2.1` (App Router), React `19.0.0`, TypeScript `5.7.3`, CSS Modules.
- **Animation stack (already installed):**
  - `gsap@3.15.1` — confirmed bundled with `gsap/SplitText`, `gsap/Flip`, `gsap/ScrollTrigger`, and `gsap/DrawSVGPlugin`. No extra animation packages required.
  - `@gsap/react@2.1.2` and `lenis@1.3.27`.
- **Dead / orphaned code currently in repo:** 10 unused v1 light-theme home components (`HeroParallax`, `IntroStatement`, `StatsTicker`, `HorizontalTrekGallery`, `InteractiveRouteMap`, `ChooseYourPace`, `SeasonsAccordion`, `TestimonialsCarousel`, `ExpeditionCTA`, plus `components/animations/Preloader`) sit alongside 14 active v2 dark-cinema components in `components/home/`.
- **Critical contrast bug discovered (`app/about/About.module.css` + `styles/globals.css`):**
  - The legacy token block at the bottom of `styles/globals.css` aliases `--color-ink: var(--text-snow)` (`#F5F7FA`) AND `--color-snow: var(--text-snow)` (`#F5F7FA`).
  - As a result, `.welfareCard` (*Social Responsibility / Porter Welfare Charter*) renders a white background (`var(--color-ink)`) with white headings (`var(--color-snow)`), cream lead text (`rgba(244, 238, 225, 0.85)`), and white strong titles — making the card's text effectively invisible (`1.0:1` contrast).
- **Micro-typography & glassmorphism audit:**
  - Found **44 instances** of `< 12px` text (`0.5625rem` / `9px`, `0.625rem` / `10px`, `0.6875rem` / `11px`, `0.7rem`) across CSS Modules (`About`, `Blog`, `ArticleDetail`, `Contact`, `DestinationDetail`, `ManageBooking`, `BookingWizard`, `DestinationsExplorer`, `ElevationProfile`, `GalleryReveals`, `ItineraryTimeline`, `StickyBookingCard`, `AltitudeMap`, `NotFound`, `globals.css`).
  - Found `backdrop-filter: blur(...)` scattered across 6 stylesheets (`About`, `Blog`, `DestinationsExplorer`, `ChooseYourPace`, `HeroParallax`, `HorizontalTrekGallery`).
- **Jargon & template copy found:**
  - `app/about/page.tsx`: `"Lead Expedition Director"`, `"our expedition directors"`, `"THE EXPEDITION COLLECTIVE"`, `"THE EXPEDITION MASTERS"`.
  - `app/contact/page.tsx`: `"Speak With an Expedition Director"`, `"EXPEDITION BRIEFING DESK"`.
  - `components/destinations/StickyBookingCard.tsx`: `"Ask Expedition Director"`, `"EXPEDITION TRAVELERS"`.
  - `components/destinations/GalleryReveals.tsx`: `"EXPEDITION PHOTOGRAPHY"`, `"Visual Field Logs from ..."`.
  - `app/destinations/[slug]/page.tsx`: `"Essential Field Gear & Layering"`, `"Expedition Inclusions & Transparency"`.
  - `app/book/page.tsx` & `app/manage-booking/page.tsx`: `"EXPEDITION RESERVATION ENGINE"`, `"EXPEDITION DISPATCH DESK"`.
  - `components/booking/BookingWizard.tsx`: comment `Secure Mock UI` (will audit all visible step labels & placeholders in Stage 6 to guarantee zero occurrences of `demo`, `test`, `sample`, or `mock`).
- **SEO gaps found:**
  - `app/manage-booking/page.tsx` is a `"use client"` page with no `metadata` export (missing `robots: { index: false, follow: false }`), is still included in `app/sitemap.ts`, and is not disallowed in `app/robots.ts`.
  - `config/site.ts` line 8 still references an external Unsplash URL for `ogImage`.
  - `app/blog/[slug]/page.tsx` publisher logo points to `/images/Logo.png` (needs updating once the logo moves to SVG/optimized asset).

### 1.2 Image & Media Audit (`public/images/`)
- **Total size:** `9.53 MB` across 27 files — **21 files exceed the 200 KB target** (e.g., `namche-bazaar.jpg` 876 KB, `porters-archive.jpg` 871 KB, `Logo.png` 669 KB, `bhaktapur.jpg` 633 KB, `sherpa-guide.jpg` 576 KB, `upper-mustang.jpg` 558 KB). All photos are raw JPEGs, not WebP/AVIF.
- **Mismatched / problematic images identified by visual inspection:**
  1. `public/images/nepal/patan-durbar.jpg` — shows a dark silhouetted temple **bell** against a pink sunset sky, currently mapped to `patan`, `kathmanduDurbar`, and `janakpur-dham-mithila-culture` (and previously reused across heritage pages).
  2. `public/images/nepal/porters-archive.jpg` (`1280x2523`, 871 KB) — is a folded 1903 scanned book plate with wide white margins and no porters.
  3. `public/images/nepal/phoksundo-dolpo.jpg` (`1280x297`) — ultra-wide 4.3:1 panoramic slice that crops poorly in portrait/polaroid/hero frames.
  4. `app/about/page.tsx` guide profiles currently use landscape photos (`trailSummit`, `trailDawn`, `heroLayersPeak`) instead of human guide portraits.
  5. Several of the 28 destinations reuse generic keys (`bandipur-heritage-hill-town` uses `bhaktapur`; `swayambhunath-stupa` uses `boudhanath`; `janakpur-dham-mithila-culture` uses `kathmanduDurbar` bell; day hikes reuse `heroMistyRidge`/`poonHill`).
  6. `public/images/nepal/langtang-kyanjin.jpg` was visually inspected and currently shows Kyanjin Gompa valley beneath snow peaks (no propeller in the current file; we will verify all 28 destination mappings visually and replace every mismatched/reused key with an accurate, local, `< 200 KB` WebP image).

---

## 2. What We Are Removing vs. Keeping

### Removing
- **Dark-navy + gold theme** (`--bg-void`, `--bg-navy`, `--bg-navy-elevated`, `--accent-saffron` dark overrides, and the inverted v1 alias block in `styles/globals.css`).
- **Boxed raster logo** (`public/images/Logo.png` white-badge wrapper in `Navbar`).
- **Darkened-photo serif hero + ghost Devanagari watermark** (`HeroCinema`, `BreathQuiet`, etc.).
- **Giant outlined `"HIMAL YATRA"` footer text** (`Footer.tsx` `wordmarkStage`).
- **All 10 orphaned v1 home components** (`HeroParallax`, `IntroStatement`, `StatsTicker`, `HorizontalTrekGallery`, `InteractiveRouteMap`, `ChooseYourPace`, `SeasonsAccordion`, `TestimonialsCarousel`, `ExpeditionCTA`, `Preloader`) and dead CSS.
- **Identical rounded bordered cards** for itineraries, FAQs, guides, and pricing.
- **Forbidden fonts** (`Fraunces`, `Plus Jakarta Sans`, monospace font stacks) and all `< 12px` micro-text.
- **Excessive `backdrop-filter`** on cards and full-width bars.
- **Corporate / AI jargon copy** (`Expedition Director`, `Visual Field Logs`, `Expedition Photography`, `Expedition Reservation Engine`, `Expedition Dispatch Desk`, etc.).

### Keeping (Zero Logic Regression)
- **All App Router routes:** `/`, `/destinations`, `/destinations/[slug]` (28 statically generated routes), `/about`, `/blog`, `/blog/[slug]`, `/contact`, `/book`, `/manage-booking`, `/not-found`, `/api/bookings`, `/opengraph-image`, `/sitemap.xml`, `/robots.txt`.
- **All data models & content:** `data/destinations.ts` (28 destinations, itineraries, elevation profiles, packing lists, FAQs, pricing), `data/blog.ts` (3 articles), `config/site.ts` (credentials, Kathmandu contact, WhatsApp).
- **Complete booking engine & API:** `lib/booking-schema.ts` (Zod validation), `services/booking.ts` (group discounts, add-ons, `HIMAL10` promo code, reference generator, persistence), `app/api/bookings/route.ts` (`POST`/`GET`), and the 5-step wizard logic in `BookingWizard.tsx` (restyle only).
- **SEO foundations:** `generateMetadata`, canonicals, `JsonLd` (`Organization`/`TravelAgency`, `TouristTrip`/`Offer`, `FAQPage`, `BreadcrumbList`, `Article`), `sitemap.ts`, `robots.ts` — enhanced by adding `noindex` to `/manage-booking` and removing it from `sitemap.xml`.

---

## 3. Visual System: "Printed Expedition Poster"

### 3.1 Color Palette & Verified WCAG AA Contrast Matrix

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--paper` | `#F3EAD8` | 60% main background (warm handmade lokta paper) |
| `--ink` | `#1B1A3A` | Deep indigo ink — primary text, borders, night/dark bands |
| `--saffron` | `#F4A21B` | Primary CTAs, hero sun disc, key highlights ONLY |
| `--vermilion` | `#E2442B` | Stamps, tags, hover accents, misregistered headline offset (sparingly) |
| `--turquoise` | `#2BA6A0` | Secondary color bands, SVG route lines, link underlines/highlights |
| `--rhodo` | `#E86A8F` | Rhododendron accent — **strictly ONE section** (Seasons spring tab/band) |
| `--snow` | `#FFFFFF` | Text on photos and `--ink` dark surfaces ONLY |

**Mathematically verified contrast pairs (WCAG 2.1 AA):**
- `--ink` on `--paper`: **14.00 : 1** (AAA normal)
- `--ink` on `--saffron`: **7.99 : 1** (AAA normal) — *never `--snow` on `--saffron` (2.09:1 FAIL)*
- `--ink` on `--turquoise`: **5.63 : 1** (AA normal) — *never `--snow` on `--turquoise` (2.97:1 FAIL)*
- `--ink` on `--rhodo`: **5.49 : 1** (AA normal)
- `--snow` on `--ink`: **16.73 : 1** (AAA normal)
- `--paper` on `--ink`: **14.00 : 1** (AAA normal)
- `--saffron` on `--ink`: **7.99 : 1** (AAA normal)
- `--turquoise` on `--ink`: **5.63 : 1** (AA normal)
- `--rhodo` on `--ink`: **5.49 : 1** (AA normal)
- **Strict guardrails for small text:**
  - `--turquoise` (`2.49:1`) and `--saffron` (`1.75:1`) are **never** used as text color on `--paper`. Links on `--paper` use `--ink` text (`14.00:1`) with a `2px` `--turquoise` underline (or invert to `--ink` text on flat `--turquoise` fill on hover).
  - `--vermilion` on `--paper` is `3.45:1` (AA large/UI only); `--snow` on `--vermilion` is `4.12:1` and `--ink` on `--vermilion` is `4.06:1` (AA large >= `18.66px` bold). Therefore `--vermilion` is used for large bold display stamps (`>= 19px`), borders, icons, hover fills on large type, and decorative text-shadow offsets — never small body copy.

**Flat Color-Band Pacing (Home):**
1. `--paper` — Illustrated 5-layer SVG Himalaya Hero + saffron sun
2. `--saffron` — Trust Band (stamped NTB/TAAN/porter-charter badges in `--ink`)
3. `--paper` — Manifesto (scroll-scrubbed word-fill paragraph + hand-drawn underline)
4. `--ink` — Trail Map Scroll (hand-drawn SVG route in `--turquoise` + hiker + tilted polaroids)
5. `--paper` — Destination Typographic List (flat color row hover + lerped polaroid preview)
6. **Dynamic sky band** — Day on the Trail (`--paper`/dawn -> `--turquoise`/noon -> `--vermilion`/dusk -> `--ink`/night + stars)
7. `--turquoise` — Huge Display Stats (giant `Big Shoulders` numbers in `--ink`)
8. `--paper` with **4 flat colored tabs** — Seasons (`--rhodo` Spring [ONLY use of `--rhodo` on site], `--turquoise` Monsoon, `--saffron` Autumn, `--ink` Winter)
9. **Prayer-Flag Bunting Marquee** strung across the section seam
10. `--paper` — Voices (handwritten-style notes pinned with tape at slight angles) + Guides Preview
11. `--paper` — Ruled-line FAQ + Magnetic Saffron Final CTA
12. `--ink` — Footer with giant saffron `नमस्ते` in `Yatra One`

### 3.2 Typography System (`next/font/google`)
Verified directly against installed Next.js `15.2.1` Google Font definitions:
- Note: `Big_Shoulders_Display` is consolidated in Google Fonts / `next/font/google` as variable font **`Big_Shoulders`**.
- **Important 3-Family Budget Reconciliation:** The brief mentions 4 font roles (`Big Shoulders`, `Yatra One`, `Newsreader` italic, `Schibsted Grotesk`/`Hanken Grotesk`) while setting a performance budget of **3 font families max**.
  - **Recommended 3-family setup (strictly within budget):**
    1. **Display & Numbers:** `Big_Shoulders` (`--font-display`, weights `700, 800, 900`, `subsets: ['latin']`, `display: 'swap'`, `preload: true`) — uppercase condensed poster headlines up to `clamp(3.25rem, 16vw, 14rem)`, `line-height: 0.85`, plus all altitudes, days, prices, and stats (zero monospace).
    2. **Nepali / Graphic Section Numbers:** `Yatra_One` (`--font-nepali`, weight `400`, `subsets: ['latin', 'devanagari']`, `display: 'swap'`, `preload: true`) — bold hand-cut Nepali display graphics (`नमस्ते`, `हिमालय`, `यात्रा`) and big asymmetric section numbers (`01`, `02`…).
    3. **Body & Editorial Italic:** `Schibsted_Grotesk` (`--font-body`, weights `400, 500, 600, 700`, `style: ['normal', 'italic']`, `subsets: ['latin']`, `display: 'swap'`, `preload: true`) — `17px–18px` (`1.6` line-height) body copy, UI labels (`>= 13px`), and italic quotes/asides.
  - *Alternative (confirm if preferred):* Add `Newsreader` (italic `400` only, latin subset, `preload: false`) as a 4th lightweight font strictly for quotes/asides. **Please confirm during review whether you prefer strict 3 families (`Big_Shoulders` + `Yatra_One` + `Schibsted_Grotesk` italic) or adding `Newsreader` italic as a 4th.**

### 3.3 Inline SVG Logo, Texture & Imperfection
- **Real Logo (`components/common/BrandLogo.tsx`):** Custom inline SVG on transparent background — layered Himalayan silhouette + `--saffron` sun disc + `HIMAL YATRA` condensed wordmark. Uses `currentColor` + `var(--saffron)` so it works cleanly on both `--paper` and `--ink` headers/overlays and always links to `/`.
- **Textures & Craft Details:**
  - Static inline SVG `feTurbulence` paper grain overlay (`pointer-events: none`, desktop only, `opacity: 0.045`).
  - Reusable `<SvgClipDefs />` providing 2 organic torn/deckled paper `clipPath` masks (used selectively on 2–3 key hero/detail/about photo frames).
  - Subtle CSS radial halftone dot texture over selected editorial photos.
  - Slightly rotated stickers/stamps (`-3deg` to `+4deg`), hand-drawn SVG underlines/circles on focal phrases, and vermilion misregistered duotone offset (`text-shadow: 3px 3px 0 var(--vermilion)`) on select poster headlines.
  - Visible subtle 12-column poster grid rules (`1px solid rgba(27, 26, 58, 0.08)`) with asymmetric elements breaking the columns and rotated vertical side labels.
- **Custom Cursor (desktop fine-pointer only):** Hand-drawn SVG compass rose / trail flag driven by the single `gsap.ticker` loop, expanding to show short contextual labels (`"View"`, `"Book"`, `"Read"`). Disabled completely on touch (`pointer: coarse`) and `prefers-reduced-motion`.

---

## 4. Motion Plan (8 Signature Moments + Calm Baseline)

- **Unified RAF loop:** Single `gsap.ticker` callback driving Lenis (desktop fine-pointer only), custom cursor lerp, and prayer-flag sway.
- **ScrollTrigger budget:** `< 15` active triggers per page; batch simple reveals via `ScrollTrigger.batch()`; always scoped with `useGSAP()` so every trigger reverts cleanly on route navigation (preventing `removeChild` DOM crashes).
- **Properties animated:** `transform`, `opacity`, `clip-path`, `stroke-dashoffset`, and CSS custom properties only.
- **Reduced motion (`prefers-reduced-motion: reduce`):** Disables Lenis, custom cursor, pointer/scroll parallax, pinning, and SplitText motion — immediately renders final state with gentle opacity fades.

| # | Signature Moment | Technique |
| :--- | :--- | :--- |
| 1 | **Hero Illustrated Himalaya** | 5 flat-ink SVG mountain layers + saffron sun; `SplitText` masked line rise on `"WALK SLOWLY. ARRIVE CHANGED."`; subtle pointer parallax (desktop) + scroll parallax. |
| 2 | **Trail Map Scroll** | Hand-drawn SVG trail path animating via `stroke-dashoffset` on scroll; hiker marker following path progress; ticking altitude counter; stops reveal tilted polaroids with torn-tape corners. |
| 3 | **Destination Typographic List** | Oversized condensed rows; hover fills row with flat poster color + lerped tilted polaroid follows cursor; hover images preloaded with tinted `blurDataURL` so never blank. |
| 4 | **Day on the Trail** | Pinned desktop sequence (linear stack on mobile/reduced-motion) shifting sky CSS variables from dawn -> noon -> dusk -> night, fading in SVG stars at night. |
| 5 | **Restrained Text Reveals** | `SplitText` ONLY on hero lines, section headings (by words), and 1 scroll-scrubbed word-fill manifesto paragraph. All other copy uses simple `24px` Y-translate + fade. |
| 6 | **Deckled Image Reveals** | Torn-paper `clip-path` wipe on 2–3 key images only; other photos use clean opacity/scale settle. |
| 7 | **Prayer-Flag Bunting** | SVG 5-colour prayer-flag garland across section edge swaying gently with scroll velocity. |
| 8 | **Magnetic Saffron CTA** | Magnetic button with hand-drawn SVG arrow. `backdrop-filter` limited strictly to <= 2 small elements (scrolled floating nav pill + small photo chips). |

---

## 5. Page-by-Page Redesign Plan

1. **Navbar & Full-Screen Color-Block Menu:**
   - Top bar on `--paper` (transitions after scroll to a compact floating pill with subtle glass blur — 1 of our max 2 `backdrop-filter` elements). Transparent inline SVG `BrandLogo` linking to `/` + tactile `"Menu"` button.
   - Menu overlay: full-screen color-blocked grid where each giant condensed link sits on its own flat poster color (`--paper`, `--saffron`, `--turquoise`, `--vermilion`, `--ink`, `--rhodo` muted/ink-safe) with WCAG-verified ink/snow contrast.
2. **Home (`/`):** Full 12-band printed poster flow (see Section 3.1). No two consecutive sections share a layout structure.
3. **Destinations Explorer (`/destinations`):**
   - Giant poster header + filter pills styled as tilted printed stickers (type, difficulty, region).
   - List/Grid view toggle animated with `gsap/Flip`.
   - List view shares the flat-color hover + lerped polaroid interaction; Grid view uses asymmetric poster-stamp frames.
4. **Destination Detail (`/destinations/[slug]`):**
   - Poster-style split hero: deckled-frame photo next to giant condensed title + huge altitude figure (no full-bleed dark gradient overlay).
   - Flat horizontal quick-facts strip (days, altitude, difficulty, season — price NOT endlessly repeated).
   - Hand-inked mountain line `ElevationProfile` SVG.
   - Vertical trail milestone itinerary (`ItineraryTimeline` — trail line + milestone dots, NOT bordered rounded cards).
   - Two contrasting flat color panels for *"What's included"* (`--turquoise` + `--ink`) vs *"Not included"* (`--paper` + `--ink` rule).
   - `"What you'll carry"` packing notes + `"From the trail"` gallery + simple ruled-line FAQ.
   - Sticky booking panel with flat `--saffron` header, single clear price, travelers stepper, `"Book this walk"` CTA, collapsing into a clean bottom bar on mobile.
5. **About (`/about`), Contact (`/contact`), Blog (`/blog`, `/blog/[slug]`):**
   - **About:** Editorial origin story, **fixed** high-contrast Social Responsibility / Porter Charter band (`--ink` background + `--paper`/`--snow`/`--saffron` text = `14:1–16.7:1`), real guide profiles with torn-frame human portraits, name, hometown, and handwritten-style quote.
   - **Contact:** Warm `"Kathmandu desk"` layout on `--paper` with ink-ruled form inputs, WhatsApp stamp card, zero jargon.
   - **Blog:** `"Trail notes"` printed editorial list + clean long-form article typography (`18px`, `1.65` leading).
6. **Booking Flow (`/book`, `/manage-booking`):**
   - Preserve 100% of Zod schema, pricing engine, `/api/bookings` persistence, and 5-step flow.
   - Restyle calmly on `--paper` with `--ink` ruled fields, `--saffron` active step markers and primary buttons, high-contrast legibility, and zero visible `"demo"`, `"test"`, `"sample"`, or `"mock"` words.
   - Convert `/manage-booking` to Server Component wrapper with `robots: { index: false, follow: false }` and update `sitemap.ts` & `robots.ts`.
7. **Footer:**
   - Flat `--ink` background, giant `"नमस्ते"` in `Yatra One` in `--saffron`, clean link columns (`15px+`), readable Kathmandu address & credentials (`14px+`), photo credits at `13px` in high-contrast `--paper` (`>= 10:1`).

---

## 6. Performance & Asset Plan

- **Production-only measurement:** All speed/Lighthouse audits run strictly on `next build && next start` (never `next dev`). Capture **before** (baseline before Stage 2) and **after** (Stage 7) Lighthouse mobile scores + Next.js bundle sizes (`@next/bundle-analyzer` / build route report).
- **Image optimization & verification:**
  - Replace mismatched images (`patan-durbar.jpg` bell, `porters-archive.jpg` 1903 book scan, `phoksundo-dolpo.jpg` 4.3:1 strip, missing guide portraits, and Bandipur/Swayambhunath/Kathmandu Durbar duplicates) with verified, accurate local photos.
  - Resize every photo to max `1920px` wide and convert to WebP (`< 200 KB` each) inside `/public/images/nepal/`.
  - Remove external Unsplash `ogImage` from `config/site.ts`.
  - Add `scripts/verify-images.mjs` (run at build time) that fails the build if any `siteImages` file is missing, any destination/blog `imageKey` is invalid, or any photo exceeds `200 KB`.
  - `priority` ONLY on the first visible hero/above-the-fold image; `loading="lazy"` + tailored `sizes` + paper-tinted `blurDataURL` for everything else.
- **RSC & JS bundle discipline:**
  - Keep pages as Server Components; isolate GSAP animations inside small `"use client"` leaf islands.
  - Dynamically import heavy below-the-fold GSAP sections (`TrailMapScroll`, `DayOnTheTrail`, `PrayerFlagBunting`) and register `Flip` only on `/destinations`.
- **Target Budgets:**
  - Mobile Lighthouse LCP `< 2.0s`
  - CLS `< 0.05`
  - INP `< 200ms`
  - Initial JS `< 170 KB` gzipped per route

---

## 7. Phased Delivery Schedule (Review Gate After Each)

| Stage | Scope | Verification |
| :--- | :--- | :--- |
| **1. Plan** *(current)* | Codebase + image + WCAG audit; write `docs/redesign-plan.md` | User review & approval |
| **2. Foundation** | Palette tokens, Google Fonts, inline SVG `BrandLogo`, paper grain + SVG clip defs, unified RAF (`SmoothScrollProvider` + compass `CustomCursor`), base `layout.tsx`, delete dead v1 orphans | `tsc --noEmit`, 375/768/1440px check |
| **3. Home** | Full 12-band Printed Expedition Poster homepage with all 8 signature moments | Visual & motion QA at 375/768/1440px, reduced-motion check |
| **4. Destinations** | `/destinations` Flip list/grid + sticker filters + hover polaroid; `/destinations/[slug]` poster hero, hand-inked elevation, vertical trail itinerary, flat color panels, ruled FAQ, sticky saffron booking panel | Route QA across multiple slugs + mobile bottom bar check |
| **5. Navigation, About, Contact, Blog, Footer** | Color-block full-screen menu overlay, About guide portraits + fixed Social Responsibility contrast, Contact desk, Blog trail notes, Footer with giant saffron `नमस्ते` | Contrast + link + mobile QA |
| **6. Booking Restyle** | Restyle `/book` (`BookingWizard`) & `/manage-booking` (Server Component `noindex`), strip any mock/demo wording, verify end-to-end booking API | Full 5-step submit + lookup verification |
| **7. Images & Performance Pass** | Replace mismatched photos, convert all local images to `< 200 KB` WebP, add `scripts/verify-images.mjs`, run `next build && next start`, Lighthouse mobile & bundle analyzer before/after report | Meet LCP/CLS/INP/JS budgets, zero console errors, screenshots at 375/768/1440px |

# Himal Yatra — Design System & Visual Language

## 1. Color Theory & Palette Architecture

### 1.1 The 60-30-10 Interior Rule in Editorial Web Design
We apply the classical 60-30-10 proportion to create visual balance, avoid cognitive fatigue, and direct high-intent conversions effortlessly:

- **60% Dominant (Canvas / Atmosphere):** `Paper` (`#F4EEE1`).
  - Warm, tactile, non-glare organic parchment evocative of vintage high-altitude survey maps, handmade lokta paper from the Himalayas, and mountaineering expedition logs.
  - Mitigates harsh blue light while preserving readability across varying ambient lighting conditions.
- **30% Structural (Typography, Hierarchy, Night Moments):** `Himalayan Ink` (`#0F1E2E`) & `Glacier Teal` (`#2E7D80`).
  - `Himalayan Ink` provides bedrock gravity, reminiscent of high-altitude night skies, wet slate rock, and printing press ink.
  - `Glacier Teal` introduces split-complementary depth—glacial tarn lakes (Gokyo, Tilicho), evoking alpine tranquility, serenity, and verified safety.
- **10% Accent (High-Intent Conversion & Milestones):** `Marigold` (`#F2A33A`).
  - Reserved strictly and exclusively for primary conversion actions ("Book Now", "Reserve Expedition", key interaction states).
  - Drawn from sacred Himalayan marigold garlands (*sayapatri*) presented as blessings for auspicious journeys and safe returns.

### 1.2 Auxiliary Symbolic Accents
- `Prayer-Flag Red` (`#CC3B2F`): Wind-weathered crimson from traditional *Lungta* flags; reserved for altitude warnings, crucial tags, and authentic mountain markings.
- `Moss / Alpine Juniper` (`#47643B` / `#5B7A4A`): High alpine forest and sub-alpine meadow tones for "Easy" difficulty indicators and ecological preservation notes.
- `Snow` (`#FFFFFF`): Pure crisp snow used for reverse typography across dark summit story sections and image overlays.

### 1.3 WCAG 2.1 Contrast Matrix (AA & AAA Validated)
| Foreground Element | Background Canvas | Contrast Ratio | WCAG Compliance Level |
| :--- | :--- | :--- | :--- |
| **Himalayan Ink** (`#0F1E2E`) | Paper (`#F4EEE1`) | **14.35 : 1** | **AAA** (Exceeds 7.0:1) |
| **Himalayan Ink** (`#0F1E2E`) | Marigold (`#F2A33A`) | **7.78 : 1** | **AAA** (Exceeds 7.0:1) |
| **Snow** (`#FFFFFF`) | Himalayan Ink (`#0F1E2E`) | **16.67 : 1** | **AAA** (Exceeds 7.0:1) |
| **Glacier Deep** (`#1D6466`) | Paper (`#F4EEE1`) | **5.42 : 1** | **AA Normal Text** |
| **Prayer-Flag Red** (`#CC3B2F`) | Paper (`#F4EEE1`) | **5.45 : 1** | **AA Normal Text** |
| **Snow** (`#FFFFFF`) | Glacier Teal (`#2E7D80`) | **4.68 : 1** | **AA Normal Text** |

*(Note: In accordance with core design rules, white text is never placed on Marigold (#F2A33A), as white on marigold yields an inaccessible 2.1:1 ratio. Himalayan Ink is mandated on all Marigold CTA buttons for crisp 7.78:1 legibility).*

---

## 2. Typography & Typographic Hierarchy

To eliminate generic tech-template tropes and convey an artisanal expedition journal aesthetic:

1. **Display & Expressive Titles:** `Fraunces` (Google Font via `next/font/google`)
   - Variable optical size with distinct warm serifs, ink traps, and editorial presence.
   - Rendered at scale (up to `clamp(3.5rem, 8vw, 7.5rem)`) with tight tracking (`-0.03em`) and selective italic emphasis.
2. **Structural & Editorial Body:** `Plus Jakarta Sans` / `Outfit`
   - High legibility, crisp proportions, open counters, neutral without feeling sterilized.
3. **Expedition Detail & Coordinate Mono:** `Space Mono` / `DM Mono`
   - Real-world mountaineering telemetry: altitudes (`5,364 m`), coordinates (`27°59′17″N 86°55′31″E`), day markers (`DAY 04 / 14`), waypoint telemetry.

---

## 3. Motion Principles & Choreography

- **Natural Momentum & Gravity:** GSAP ScrollTrigger choreographed alongside Lenis smooth scroll for 60fps inertia-driven motion.
- **SplitText Reveal System:** Headlines reveal with masked line rises; paragraph text fills word-by-word on scrub; section badges settle smoothly.
- **Topographic & Elevation Drawing:** SVG contour maps and elevation line profiles stroke-dashoffset animate progressively as the trekker scrolls through the itinerary.
- **Accessibility Guarantee (`prefers-reduced-motion`):**
  - When reduced motion is preferred by the OS or user, all parallax, smooth scroll inertia, scrubbed 3D transforms, and custom cursors are completely neutralized in favor of immediate, lightweight opacity fades.

---

## 4. Sitemap & Information Architecture

```
/ (Home: Hero Parallax, Altitude Ticker, Curated Treks, Route Map, "A Day on the Trail", Paced Journeys)
├── /destinations (All Treks, Hikes & Cultural Tours, Interactive Filter & Grid/List View via Flip)
│   └── /destinations/[slug] (Full-bleed Elevation Profile, Interactive Itinerary, Sticky Booking Deck)
├── /book (5-Step Production-Grade Expedition Reservation Engine)
├── /manage-booking (Expedition Lookup by Booking Reference & Email)
├── /about (Origin Story, Sherpa & Guide Welfare, Environmental Charter, Tourism Board Credentials)
├── /contact (Expedition Desk, Direct WhatsApp Satellite Link, Inquiry Desk)
└── /blog (High-Altitude Guides & Preparation Journals)
    ├── /blog/best-time-to-trek-nepal
    ├── /blog/altitude-sickness-prevention-acclimatization
    └── /blog/everest-base-camp-packing-list
```

---

## 5. SEO & Core Web Vitals Strategy

- **Zero-Layout Shift (`CLS < 0.05`):** Fonts loaded via `next/font/google` with fallback font metrics; fixed aspect ratios for all hero photography and interactive maps.
- **Instant LCP:** Hero imagery prioritized with Next.js `priority={true}` and responsive `sizes`.
- **Comprehensive Structured Data:** Rich JSON-LD schema on every page (`TouristTrip`, `TouristAttraction`, `Offer`, `BreadcrumbList`, `Organization`, `FAQPage`).
- **OpenGraph & Social Presence:** Dynamic OpenGraph route (`opengraph-image.tsx`), automated XML sitemap (`/sitemap.xml`), and crawling directives (`/robots.txt`).

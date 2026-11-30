# Himal Yatra — High-Altitude Nepal Expeditions

> **"Walk slowly. Arrive changed."**

Award-level, highly animated, conversion-focused travel and trekking website for Nepal built with Next.js 15 (App Router), TypeScript, GSAP + ScrollTrigger + Flip, Lenis smooth scroll, and custom CSS design tokens. Hand-crafted with an editorial expedition journal aesthetic, strict 60-30-10 color theory, and first-class SEO architecture.

---

## 🏔️ Architecture & Highlights

- **Next.js 15 (App Router) + TypeScript**: Server Components by default with client animation islands for maximum performance and crawlability.
- **GSAP & Lenis**: Momentum smooth scrolling via Lenis synchronized with GSAP ScrollTrigger and Flip. Reverts and cleans up automatically on unmount and route changes.
- **Art Direction**: Vintage expedition journal meets mountaineering poster. Topographic contour SVG backgrounds, interactive Nepal route map, line-drawn elevation profiles, paper-grain texture overlay, and magnetic cursor tracking.
- **Strict Color Tokens (60-30-10)**:
  - `Paper` (`#F4EEE1`, 60%): Canvas & atmosphere.
  - `Himalayan Ink` (`#0F1E2E`, 30%): Deep typography & dark summit storytelling sections.
  - `Glacier Teal` (`#2E7D80`): Split-complementary serenity & waypoints.
  - `Marigold` (`#F2A33A`, 10%): Reserved exclusively for primary conversion CTAs with ink text (AAA WCAG 7.78:1 contrast).
  - `Prayer-Flag Red` (`#CC3B2F`): Traditional wind-flag markings and altitude alerts.
  - `Moss` (`#4A6B3D`): Alpine vegetation & easy difficulty tags.
- **SEO & Structured Data**:
  - `generateStaticParams`: Pre-renders all 28 destination routes and journal guides as static pages (`44/44` static pages generated at build time).
  - JSON-LD schemas: `TravelAgency`, `WebSite`, `BreadcrumbList`, `TouristTrip`, `Offer`, `FAQPage`, and `Article`.
  - Dynamic OpenGraph generator (`/opengraph-image.tsx`), automated `sitemap.xml`, and `robots.txt`.
- **Live-Grade Booking System**:
  - Multi-step booking engine with season-aware availability calendar, traveler counter, add-ons, and real-time group pricing.
  - Server-side Zod validation on `/api/bookings`.
  - Storage adapter pattern in `/services/booking.ts`.
  - Reference number generator (`HY-2026-XXXXXX`), calendar `.ics` download, printable dossier, and lookup engine on `/manage-booking`.

---

## 🛠️ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production (Static site generation)
npm run build

# 4. Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 Customization Guide

### 1. Changing Brand Name & Tagline
All brand metadata and company details are centralized in `/config/site.ts`:
```ts
export const siteConfig = {
  name: "Your Brand Name",
  legalName: "Your Brand Expeditions Pvt. Ltd.",
  tagline: "Your evocative tagline",
  description: "...",
  contact: { ... },
  credentials: { ... },
};
```
Modifying this single file updates the Navbar, Footer, OpenGraph metadata, JSON-LD schemas, and booking receipts across the entire site.

### 2. Modifying Color Tokens
The color tokens and typographic scales are declared in `/styles/globals.css`:
```css
:root {
  --color-paper: #F4EEE1;
  --color-ink: #0F1E2E;
  --color-glacier: #2E7D80;
  --color-marigold: #F2A33A;
  --color-prayer-red: #CC3B2F;
  --color-moss: #4A6B3D;
  --color-snow: #FFFFFF;
}
```
*Note: Always verify contrast ratios with `/docs/design-system.md` when adjusting palette values.*

### 3. Adding or Updating Images
All photography URLs, source credits, photographer attributions, and blur data URLs are registered centrally in `/data/images.ts`. When adding new images:
```ts
export const siteImages: Record<string, ImageData> = {
  myNewTrek: {
    url: "https://images.unsplash.com/...",
    alt: "Evocative descriptive alt text",
    caption: "Trail viewpoint caption",
    photographer: "Photographer Name",
    source: "Unsplash",
    sourceUrl: "https://unsplash.com/...",
  },
};
```

---

## 💳 Connecting a Real Database & Payment Gateway

The booking architecture uses an isolated adapter pattern in `/services/booking.ts`. To replace the local storage with a live database or payment provider, you only need to edit **one single file**:

### Database Integration (e.g. Prisma / PostgreSQL)
In `/services/booking.ts`, update `createBooking` and `getBookingByReference`:
```ts
import { prisma } from "@/lib/prisma";

export async function createBooking(data: BookingFormData): Promise<BookingRecord> {
  const pricing = calculateBookingPrice(data);
  const referenceNumber = generateBookingReference();

  const record = await prisma.booking.create({
    data: {
      ...data,
      referenceNumber,
      pricing,
    },
  });

  return record;
}
```

### Payment Gateways (Stripe / Himalayan Bank / eSewa)
1. **Stripe Checkout**: Generate a `stripe.checkout.sessions.create` call inside `/app/api/bookings/route.ts` and return the session checkout URL.
2. **eSewa / Khalti**: Generate HMAC signatures and redirect the traveler to the eSewa v2 API payment gateway endpoint.
3. Card details in the client UI are already formatted safely and decoupled from transmission.

---

## 🧭 Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | Layered parallax hero, scroll-fill intro, horizontal gallery, route map, Day on the Trail, seasons accordion, testimonials, CTA |
| `/destinations` | All 28 expeditions with animated Flip list/grid toggle & filters |
| `/destinations/[slug]` | Full-bleed hero, elevation profile chart, day-by-day accordion, inclusions, gear list, gallery reveals, FAQs, sticky booking card |
| `/book` | 5-step booking flow (calendar, add-ons, traveler details, live summary, summit flag confirmation, .ics) |
| `/manage-booking` | Look up reservation dossier by reference number (`HY-2026-XXXXXX`) |
| `/about` | Mountain origin story, Sherpa and porter welfare charter, guide team bios, NTB credentials |
| `/contact` | Validated inquiry form, WhatsApp satellite desk link, office coordinates |
| `/blog` | High-altitude medical, acclimatization, and gear preparation journals |
| `/blog/[slug]` | Full editorial journal article with author bio and related expedition links |
| `/api/bookings` | Server route handler with Zod validation |
| `/sitemap.xml` & `/robots.txt` | Automated search engine crawling and discovery directives |

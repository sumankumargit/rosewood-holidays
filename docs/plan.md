# RoseWood Holidays — Architecture & Build Plan

## Vision
A luxury-concierge travel booking platform built on Next.js 16 (App Router) and TypeScript, pairing calm editorial aesthetics (ivory, rose burgundy, antique gold) with the familiar, effortless booking patterns of leading Indian travel portals.

## Design System Tokens
- **Palette (60/30/10 balance):** Ivory `#FAF8F5`, White `#FFFFFF`, Sand `#F3EEE7`, Primary Burgundy `#5B1325`, Burgundy Dark `#3D0B18`, Text `#1E191A`, Muted `#5A5254`, Border `#E6E0D8`, Input Border `#8F8581`, Gold `#C5A059` (icons/stars/hairlines on dark), Gold Text `#7A5C22` (AA-compliant on light), Rose `#EEDCE0`, Success `#2E6F40`, Warning `#9C4E12`, Danger `#A62626`.
- **Typography:** `Cormorant Garamond` 600 (≥ 24px headings) and `Plus Jakarta Sans` 400/500/600 (UI, body, tabular INR prices), self-hosted via `next/font/google`.
- **Spacing & Radii:** 4/8/12/16/24/32/48/64/96px scale; 1280px container; 10px controls, 16px cards, 24px search/sheets, arched tops exclusively on destination imagery.
- **Motion:** GSAP + CSS transitions (transform & opacity only), `cubic-bezier(.22,1,.36,1)`, respecting `prefers-reduced-motion`. All content remains visible without JS.
- **Component Preview:** `/design-system` showcases palette, type scale, buttons, floating-label fields, calendar, guest stepper, badges, skeletons, cards, tabs, toasts, and sheets.

## Sitemap

### Public Website
- `/` — Showpiece homepage (hero slider, overlapping 8-tab search, offers, featured hotels with city tabs, arched destinations mosaic, alternating service showcase, holiday themes, burgundy experiences & events band, panoramic cruises, trust reasons, recently viewed, travel journal, newsletter, PWA install prompt)
- `/design-system` — Living token & component preview
- `/hotels` — Filterable/sortable hotel listing with active chips, map view toggle, pagination
- `/hotels/[slug]` — Editorial hotel detail (mosaic gallery + lightbox, sticky section tabs, room comparison, amenities, distances, sample reviews, policies, sticky price box / mobile action bar)
- `/transfers`, `/transfers/[slug]` — Airport, station, point-to-point & hourly chauffeur transfers
- `/holiday-packages`, `/holiday-packages/[slug]` — Curated holiday packages with day-by-day itinerary timeline
- `/cruises`, `/cruises/[slug]` — Sailing routes & cabin comparison
- `/services` — Overview of travel services
- `/services/tours-activities`, `/services/tours-activities/[slug]` — Tours & activities with time slots & tiers
- `/services/experiences`, `/services/experiences/[slug]` — Experiences & events with seat categories & gate info
- `/services/visa`, `/services/visa/[slug]` — Visa guidance with 6-month passport validity check & document checklist
- `/book` — Dedicated multi-step booking & hosted-checkout simulation (no card numbers collected) + confirmation, voucher & invoice view
- `/offers` — Tabbed offers with coupon copy & terms
- `/about`, `/contact`, `/faq` — Brand story, concierge contact & FAQ accordion
- `/login`, `/register`, `/my-trips`, `/wishlist` — Account UI, trip dashboard & saved stays (client-stored demo state marked clearly)
- `/policies/[slug]` — Privacy, Terms, Cancellation & Refund, Payment, Cookie, Disclaimer (marked draft needing legal review)
- `/not-found` — Designed 404 experience

### Admin Console (`/rose-wood-sys-console`)
- Overview Dashboard — Live KPIs from stored data, revenue/bookings SVG charts, pending tasks, recent activity
- Inventory — My Hotels (manual CRUD, editor, publish/draft), API Hotels (read-only supplier badge, mock adapter ready), plus catalogue tabs for Packages, Transfers, Tours & Activities, Experiences & Events, Cruises, Visa
- Sales — Bookings & Enquiries (`#RWH-XXXX`) with status updates, executive assignment, timeline, voucher preview, WhatsApp/email note templates
- Content — Hero Banners, Offers & Coupons, Homepage Section ordering/visibility toggles
- Access — Users & Role Templates, granular permission matrix (view/create/edit/delete/publish/export/approve per module), Audit Log
- Shell — Collapsible burgundy-dark sidebar, top bar with `Ctrl+K` command menu, light & dark modes, responsive mobile drawer

## Data Models & Storage
- Repository layer (`lib/repository.ts`) reading/writing JSON stores under `data/` and `data/admin/`, keeping manual vs. API inventory cleanly separated, ready to swap to PostgreSQL + Prisma (`bookings` table with `service_type` + 7 detail tables).
- Existing routes and slugs preserved in full (`data/hotels.json`, `data/packages.json`, `data/transfers.json`, `data/tours.json`, `data/experiences.json`, `data/cruises.json`, `data/visa.json`).
- Honest sample-data labeling on all demo rates, ratings, reviews, offers, and supplier feeds. No invented statistics, partner logos, or visa approval guarantees.

## SEO, Performance & Accessibility
- Unique `generateMetadata` (title, description, canonical, Open Graph, Twitter cards) on every route.
- Structured data (`JSON-LD`): `TravelAgency`, `Hotel`, `TouristTrip`, `BreadcrumbList`, `ItemList`, `FAQPage`.
- Dynamic `sitemap.xml`, `robots.txt`, and `site.webmanifest` pointing to `/icon/*`.
- Next.js `<Image>` optimization with `remotePatterns`, explicit aspect ratios (zero CLS), priority LCP hero loading, lazy below-the-fold media.
- WCAG AA contrast, semantic landmarks, skip-to-content link, keyboard-accessible menus/dialogs/sheets, visible focus rings, 44px touch targets, 16px inputs on mobile to avoid iOS zoom.

## Delivery Phases
1. Design tokens, fonts, config & `/design-system` preview.
2. Navigation shell (desktop mega menu + iOS-style mobile bottom bar & sheets) & footer.
3. Showpiece homepage with 8-tab search panel & sticky search bar.
4. Hotels listing, detail, quote, booking/checkout & voucher view.
5. Remaining 6 services + Offers, About, Contact, FAQ, My Trips, Wishlist, Auth, Policies & 404.
6. Upgraded Admin Console (dashboard, inventory, bookings, content controls, RBAC & audit log).
7. Typecheck, lint, build & visual verification at 390px, 820px and 1440px.

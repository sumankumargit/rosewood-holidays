# RoseWood Holidays: build prompt

## Your role
Act as a senior product designer and full-stack engineer. Upgrade the existing RoseWood Holidays project into a production-quality travel booking platform with a public website and an admin console. The experience must be as complete and easy as leading Indian travel portals such as MakeMyTrip, and more refined. Use their familiar booking patterns, but create original design, artwork and copy. Do not copy their logo, assets or text.

## Before writing code
1. Read the whole repository, including AGENTS.md. It is Next.js 16 (App Router) with TypeScript.
2. Keep the existing theme colours (rose burgundy and ivory), fonts, logo (`public/logo_rosewood.png`) and favicons (`public/icon/`).
3. Keep existing routes and data. The console lives at `/rose-wood-sys-console`.
4. Write `docs/plan.md` with the sitemap, data models, components and phases. Wait for my approval.

## Priorities
1. Homepage. 2. Hotels. 3. Admin console. 4. All other services.

## Design rules (layout and UX)
- **Phone (below 768px): feel like a native iOS app.** Compact top bar, bottom tab bar (Home, Hotels, Packages, My Trips, More), bottom sheets for dates, guests and filters, full-screen search, swipeable cards, sticky "Book" bar, safe-area spacing, 44px touch targets, smooth page and sheet transitions. No hover-only actions and no sideways page scroll. Installable as a PWA.
- **Tablet and iPad:** two-column layouts, side filter drawer, touch friendly, correct in both orientations.
- **Laptop and Mac:** wide grid, mega menu, sticky search, filter sidebar, hover previews. Check in Safari and Chrome.
- Real, high-quality photography with correct licences. Outline icons, used sparingly. No emojis.
- Subtle GSAP scroll animations that respect reduced-motion settings.
- Every screen needs loading skeletons, empty, error and success states.
- Never invent statistics, reviews, discounts or partner logos. Mark sample data as sample.

## Navbar
Home, Hotels, Transfers, Services (Tours & Activities, Experiences & Events, Visa Services), Holiday Packages, Cruises, Contact Us. Add Login and My Trips.

## Homepage, in this order
1. **Hero slider:** auto-playing promotional banners managed from the console (image, mobile image, headline, button, link, start and end dates). Swipe, arrows, dots and pause.
2. **Search panel overlapping the slider:** service tabs (Hotels first and selected, then Packages, Transfers, Tours, Activities, Experiences, Cruises, Visa). Each tab has its own fields. Hotels: city or property with suggestions, check-in and check-out range calendar, rooms and guests (with child ages), nationality, price range. Large search button that opens real filtered results.
3. **Offers:** tabbed offer cards by service, with coupon codes and terms.
4. **Featured hotels:** the largest section, with city tabs and cards showing photos, stars, location, amenities, price, taxes and cancellation.
5. **Popular destinations:** image grid linking to filtered results.
6. **All services showcase:** one distinct, attractive block per service.
7. **Holiday packages by theme:** honeymoon, family, adventure, luxury, pilgrimage.
8. **Experiences and events, then cruises.**
9. **Why book with us,** using only true claims.
10. **Recently viewed, travel guides, newsletter, app-style install prompt.**
11. **Footer:** services, destinations, company, support, policies, contacts.

Every section and its order can be switched on, off or rearranged from the console.

## Public pages
For each of the seven services (hotels, transfers, tours and activities, experiences and events, visa, holiday packages, cruises): a search and listing page, a dedicated detail page, a quote form, and a booking and payment flow. Also: About, Contact, Offers, Login, Register, My Trips, booking confirmation, voucher and invoice view, wishlist, FAQ, 404, and policy pages (Privacy, Terms, Cancellation and Refund, Payment, Cookie, Disclaimer). Mark policy text as a draft needing legal review.

**Listing pages:** filters (price, stars, location, type, amenities, rating, cancellation), sorting, map view, chips for active filters, pagination.

**Hotel detail page:** photo gallery by category, video, sticky section tabs, overview, room types with bed, size, view, occupancy, extra bed, meal plan, inventory and rate, amenities, map with distances to airport, station, bus terminal, centre, hospital and landmarks, rating breakdown and guest reviews with traveller filters and property replies, all policies (check-in, ID, cancellation tiers, smoking, pets, couples, visitors, deposit, invoicing), taxes and fees, offers, similar hotels, sticky price box.

## Booking forms
**All forms:** full name as per ID, email, phone with country code and WhatsApp toggle, nationality, adults, children, a dynamic age (0 to 17) for each child, special requests and accessibility notes.

- **Transfers:** airport or station, point-to-point (one way or return), full-day or hourly. Pickup, drop, dates, times, flight or train number, city and duration package, large and cabin bags, child seat, placard name, extra stop, vehicle category cards with capacity.
- **Tours:** city or landmark, half, full or multi-day, private or shared, date, time slot, guide language, hotel pickup, meal preference.
- **Activities:** zone, type, activity, date and time slot, ticket tier, transfer option, height and weight where required, waiver.
- **Experiences and events:** category, city, event, date and gate time, seat category, seats together, package type, attendee ID where required, add-ons.
- **Visa:** passport country, residence, destination, category, entry and validity, processing speed, travel dates, per-applicant passport details and dates, six-month validity check, uploads (passport, photo, tickets, hotel proof, financial proof). Never promise approval.
- **Holiday packages:** departure city, multiple destinations, date or flexible month, duration, room-by-room guests, private or fixed departure, flights, hotel class, meal plan, theme, budget.
- **Cruises:** region, ports, line and ship, date, duration, cabins and guests per cabin, age rules, loyalty number, cabin type, deck, dining time, add-ons.

## Admin console
A professional, dense but clear SaaS console with a collapsible sidebar, global search, notifications, breadcrumbs and light and dark modes. Usable on phone and tablet.

**Users and permissions (important):** one console for everyone. The Super Admin creates any number of users with name, email, phone and status, then ticks exactly what each may do: view, create, edit, delete, publish, export and approve, separately for every module. Allow saved role templates (for example Hotel Manager or Visa Executive) and per-user overrides. This is access control, not an HR system. Hide what a user cannot access, and enforce every permission on the server. Include invite, password reset, deactivate, login history and an audit log of who changed what.

**Dashboard:** bookings, revenue, enquiries, cancellations and pending tasks by date range and service, with charts and recent activity. Figures must come from stored data and respect permissions.

**Inventory for all seven services:** list with search, filters, bulk actions, import and export; create, edit, duplicate, draft, preview, publish, archive. Multi-step forms with autosave, validation, completeness score and drag-and-drop photo uploads.

**Hotel form:** every item on the hotel detail page, plus property type, chain, star source, badges, pincode, coordinates, seasonal and date-wise pricing, availability calendar, MRP and selling rate, GST and fees, payment options, promo and loyalty, internal ID, rate codes, channel sync status, commission, net rate, allotment, release window, currency rules and blackout dates.

**Service-specific staff fields:**
- Transfers: vehicle, plate, driver and contact, vendor, fares and surcharges, waiting time, dispatch status.
- Tours and activities: supplier and inventory code, meeting point map, guide, pickup window, confirmation type, e-ticket or QR, restrictions, redemption instructions, cancellation cutoff, net and selling price.
- Events: block, row, seat, delivery format, release date, refund lock, hospitality vendor, ID status.
- Visa: jurisdiction, appointment, reference number, document checklist, fee and GST breakdown, approved visa and expiry.
- Packages: day-by-day itinerary, inclusions, exclusions, cost sheet, markup, quote PDF, payment milestones.
- Cruises: reservation ID, cabin and deck, port charges, gratuities, check-in window, excursion list, passport and visa compliance.

**Manual and API inventory:** manual items have full create, edit and delete. Supplier API items are clearly badged, with supplier details read only, but their bookings, queries and cancellations are fully manageable. Build a supplier adapter interface with mock data so real APIs can be added later.

**Bookings and enquiries:** reference `#RWH-XXXX`, service, source (web, B2B agent, mobile), customer geo and currency, status (New, Quoted, Confirmed, Cancelled), assigned executive, internal remarks, timeline, payments, refunds, cancellations, vouchers, invoices, email and WhatsApp templates.

**Content and business:** banners, offers, coupons, homepage sections, pages, policies, FAQs, blog, media library, SEO fields, customers, B2B agents, reviews moderation, taxes, markups, currencies, reports and settings.

## Data and engineering
- Use a repository layer so storage can be swapped. Start with JSON files, separate for manual and API data, then move to PostgreSQL with Prisma. One `bookings` table with `service_type` and seven detail tables.
- Changes published in the console must appear on the website.
- Before any live deployment: real authentication, hashed passwords, secure sessions, server-side validation and rate limiting.
- Store passports and ID files privately with access checks, never in `public/` or JSON files.
- Payments use a gateway's hosted checkout (for example Razorpay) in test mode, with server-side verification. Never collect or store card numbers in our own forms.
- SEO: unique title, description, canonical, Open Graph and schema per page, dynamic metadata, sitemap and robots.
- Accessibility to WCAG AA, optimised images, Lighthouse score above 90.
- Small, separate, reusable components. No file that does everything.

## Delivery phases
1. Plan, design system and navigation.
2. Homepage for phone, tablet and laptop.
3. Hotels: listing, detail, quote and booking.
4. Console login, users, permissions and audit log.
5. Hotel management and bookings in the console.
6. Other six services, on both website and console.
7. Content pages, policies, test payments, database.
8. Testing and polish.

After each phase: run type check, lint and build, fix all errors, test in the browser at 390px, 820px and 1440px, show me screenshots, list what is unfinished, and wait for my approval. Never leave placeholder buttons or dead links, and never call something done without testing it.

**Start now with the plan only.**

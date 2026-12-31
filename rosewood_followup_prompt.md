# RoseWood Holidays: follow-up rebuild prompt

The earlier two prompts (`docs/`) were applied, but the result is not acceptable: the homepage is flat, there is little or no animation, some photos are missing or poor, cards are uneven, service flows are too basic, dynamic pages are slow, and the admin console lacks most functions. Do not patch lightly. Redesign and complete the parts below. Where this prompt differs from the earlier ones, follow this one.

## Rules of work
- Work one part at a time (A to H). Stop after each for my approval.
- Start by auditing every route and component. Give me a table: page, what is broken or missing, what you will do.
- A part is done only when you have run it in the browser, clicked every control, and shown screenshots at 390, 820 and 1440px (plus a screen recording for animations).
- No placeholders, dead buttons or "coming soon". If something cannot be built yet, say so.

## A. Photos, alignment and colour (fix first)
- Download licensed high-resolution photos into `public/images/<section>/` and keep a credits file. Do not hotlink. Open every photo and confirm it loads and matches its caption. Serve with `next/image`, correct `sizes`, blur placeholder and focal point.
- In each row, all cards have equal width and height: CSS grid, fixed image ratios (hotel 4:3, destination 3:4, offer 16:9), titles clamped to 2 lines, price and button pinned to the bottom. Deliberate feature layouts must still align to the grid.
- Make colour richer and brighter: keep burgundy #5B1325 as the base, add ruby #8E1B3A for highlights and glowing gradients, luminous gold `linear-gradient(110deg,#8A6A2F,#F3DFA6,#C5A059)`, ivory and white for contrast. Alternate dramatic dark sections with bright ones. All text must stay readable (WCAG AA).

## B. Hero section (the most important screen)
- Full screen (100svh) cinematic slider with 4 to 5 slides, optional muted video, image and mobile image per slide.
- Three depth layers: background photo moving slowest, soft gradient and light glow, text moving fastest.
- Slide change: smooth mask wipe with slow zoom. Headline reveals word by word; a gold shine sweeps once across the key word; subtitle and button follow.
- Glass-and-white search panel overlapping the bottom, rising in on load, with a gliding tab indicator and a shining Search button. It must be usable without scrolling on phone and laptop.
- Slide thumbnails with progress bars, swipe, pause.
- Give me two different hero designs to choose from before building the rest.

## C. Homepage animation (GSAP with ScrollTrigger)
Every section needs its own entrance, not one repeated fade:
- Hero: parallax layers as above.
- Offers: cards slide in with stagger; draggable rail.
- Featured hotels: images unmask upward; hover zoom, 3D tilt on laptop, gold border sweep.
- Destinations: columns move at different parallax speeds.
- Services: pinned section where the image changes as the text scrolls (laptop); stacked cards on phone.
- Holiday themes: horizontal scroll driven by vertical scroll (laptop); swipe on phone.
- Experiences: full-bleed parallax band. Cruises: slow drifting panorama.
- Trust figures count up only if real.
- Footer: gentle reveal with a gold line drawing across.
Shine on primary buttons, badges and headline keywords. Keep 60fps, animate transform and opacity, simplify on phones, respect reduced motion, and never hide content if a script fails. Apply matching, lighter motion to all other public pages.

## D. Booking flows
Each service has its own search, listing, detail page and step-by-step flow with progress bar, live price summary and saved answers. Every one offers both **Get a quote** and **Book and pay online**, plus a promo code field. All collect: name as per ID, email, phone with country code and WhatsApp toggle, nationality, adults, children with each age, special requests.

- **Transfers:** first choose Airport pickup, Airport drop, Point to point, Round trip, Hourly, Full day or Outstation; fields change to match. Flight number and terminal, pickup and drop with map, date and time, stops, return details, hours and km package, luggage, child seat, meet-and-greet name, vehicle comparison, driver notes, night, toll and waiting charges.
- **Tours:** destination, tour, private or shared, date, time slot, traveller ages, guide language, pickup hotel and room number or meeting point, meal preference, mobility needs, emergency contact, add-ons, itinerary, inclusions, exclusions.
- **Holiday packages:** departure city, several destinations, dates or flexible month, nights, room-by-room guests, fixed or customised, flights, hotel class, meals, theme, budget, day-by-day itinerary with optional upgrades, payment schedule.
- **Hotels:** dates, rooms and guests, room and rate plan, meal plan, extra bed, arrival time, GST details, policies.
- **Activities:** date, slot, ticket tier, transfer option, height and weight where needed, waiver.
- **Experiences and events:** event, date, seat category, seats together, hospitality, attendee ID where required.
- **Visa:** nationality, residence, destination, type, speed, dates, per-applicant passport details, document checklist and uploads, status tracking.
- **Cruises:** sailing, ports, cabins, guests per cabin, cabin type, deck, dining, packages, excursions, passport details.

Payments: gateway hosted checkout in test mode (for example Razorpay), full or deposit, success, failure and retry screens, invoice and voucher. Never collect card numbers in our forms.

## E. Accounts, profile and support
- Customer register, login, password reset.
- **Profile:** photo, personal details, contacts, nationality, address, saved travellers, passport details (stored privately), preferences, GST details, password, delete account.
- **My Trips:** upcoming, past, cancelled, quotes; details, voucher, invoice, cancel and refund status.
- **Support:** help centre, searchable FAQ, raise a ticket with booking reference, ticket replies, WhatsApp, phone and email, contact page with map. Add "Need help?" on every booking page.

## F. Users and permissions (must really work)
- Use a real database (Prisma with SQLite locally, PostgreSQL later) and real authentication with hashed passwords.
- Super Admin has **Add user**: name, email, phone, photo, temporary password or invite link, status, role and ticked permissions.
- That user logs in at `/rose-wood-sys-console`, is made to change the temporary password, and sees only permitted modules.
- Permission matrix: each module against view, create, edit, delete, publish, export, approve. Enforce on the server, not just by hiding menus.
- Edit, deactivate, delete, reset password, login history, audit log, role templates.
- Customers are a separate list: view profile, bookings, tickets, block.
- Test: create a user with hotel view only, log in as them, and show me that editing is refused.

## G. Admin console
Premium, rich and fast: deep burgundy sidebar, gold active marker, animated KPI cards, clear spacing, light and dark mode. Every module below needs list, search, filters, view, create, edit, delete with confirmation and restore, duplicate, publish and unpublish, bulk actions and export:
- **Inventory:** hotels, rooms and rates, transfers, vehicles and drivers, tours, activities, experiences and events, visa products, holiday packages, cruises, suppliers.
- **Sales:** bookings, quotes, payments, refunds, cancellations, coupons.
- **Website:** hero slides, banners, homepage sections and order, photo and media library, destinations, offers, pages, policies, FAQs, journal, navigation, footer, contact details, SEO.
- **Support:** tickets, enquiries, review moderation.
- **Access:** users, roles, customers, audit log, settings.

Records such as bookings, payments and audit logs are cancelled or reversed, not erased.

**Analytics:** date range and compare; revenue, bookings, average value, quote-to-booking rate, cancellations, payments due; charts by service, destination and source; top hotels; staff performance; recent activity; export. Calculate from the database. Use clearly labelled seed data.

Every change to website content must appear on the public site without editing code. Prove it by replacing a hero slide.

## H. Speed
- First find the cause. Measure with `npm run build && npm start`, because development mode compiles each page on first visit.
- Use server components, static generation with revalidation for detail pages, revalidate on publish, `loading.tsx` skeletons, link prefetching, indexed queries, optimised images, and lazy-loaded maps, galleries and animation code.
- Target: detail page visible within 1 second on a normal connection after the first load, Lighthouse performance 90 or higher. Report before and after figures.

**Begin with the audit and part A.**

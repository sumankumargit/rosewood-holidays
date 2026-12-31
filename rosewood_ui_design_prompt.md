# RoseWood Holidays: UI and UX design prompt

## Your role
You are a senior product designer and front-end engineer. Design and build the RoseWood Holidays public website and admin console. It should feel like a luxury hotel concierge: editorial, calm, spacious and precise, with the booking ease of MakeMyTrip and far less clutter. Create original layouts and artwork; never copy another brand's assets or text.

This prompt governs all visual design. Where it differs from earlier instructions or existing styles, follow this one. Keep existing features, routes, data and the logo.

## 1. Design principles
1. Photography leads, interface supports.
2. One primary action per screen section.
3. Generous space; group by spacing before adding borders.
4. Hotels get the most prominence.
5. Price, taxes and cancellation terms are always clear.
6. Motion guides the eye and never delays a task.

## 2. Colour tokens (use only these, as CSS variables)
| Token | Value | Use |
|---|---|---|
| primary | #5B1325 | buttons, active states, headings |
| primary-dark | #3D0B18 | hover, footer, overlays |
| canvas | #FAF8F5 | page background |
| surface | #FFFFFF | cards, search, modals |
| sand | #F3EEE7 | alternate section bands |
| border | #E6E0D8 | dividers and card edges |
| border-input | #8F8581 | form field edges |
| text | #1E191A | body and headings |
| text-muted | #5A5254 | secondary text |
| gold | #C5A059 | hairlines, stars, icons on burgundy |
| gold-text | #7A5C22 | gold-coloured text on light backgrounds |
| rose | #EEDCE0 | tags, hover tints |
| success | #2E6F40 | confirmed, available |
| warning | #9C4E12 | limited availability |
| danger | #A62626 | errors, sold out |

Balance: about 60% ivory and white, 30% burgundy and charcoal, 10% gold and rose. Never use pure black. Never put #C5A059 text on ivory or white. Status is never shown by colour alone.

Gradients: burgundy `linear-gradient(135deg, #5B1325, #3D0B18)`; gold foil `linear-gradient(110deg, #A8823F, #E4CB93, #C5A059)` for thin lines and badges only.

## 3. Typography
- Headings: **Cormorant Garamond** 600, only at 24px and above.
- Everything else: **Plus Jakarta Sans** 400, 500, 600.
- Load with `next/font`.
- Scale (desktop / phone): hero 72/40, H1 52/34, H2 40/28, H3 28/24, body 16/16, small 14/14, caption 12/12.
- Overline labels: 12px, uppercase, 0.16em tracking, gold-text.
- Prices: sans-serif, 600, tabular numbers. Indian format (₹1,25,000).
- Line length 65 characters at most.

## 4. Layout system
- Content width 1280px; hero is full bleed.
- Grid: 12 columns (laptop), 8 (tablet), 4 (phone). Gutters 24/20/16.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. Section padding 96 desktop, 48 phone.
- Radius: inputs and buttons 10, cards 16, search panel and sheets 24. One arch shape (rounded top) as the signature, only on destination images.
- Shadows, warm and soft: resting `0 1px 3px rgb(61 11 24 / .08)`, raised `0 16px 40px rgb(61 11 24 / .14)`.
- Icons: one outline set (Lucide), 1.5px stroke. No emojis.

## 5. Motion (GSAP and CSS)
- Timing: hover 180ms, menus 240ms, sheets and dialogs 320ms, section reveals 600ms. Easing `cubic-bezier(.22,1,.36,1)`.
- Hero: slow image zoom (1.0 to 1.08 over 8s), crossfade between slides, headline rising line by line.
- Scroll: sections fade and rise 24px once, cards staggered 70ms, light parallax on large images (desktop only).
- **Shine:** a soft diagonal light sweep on the primary button (on hover, and once when it first appears) and on gold badges (once). Nothing shines continuously.
- Cards: lift 4px, image scales 1.05, gold hairline draws in.
- Navigation: underline slides between items; header shrinks and turns solid on scroll.
- Search tabs: the active pill glides to the selected tab.
- Wishlist heart: small spring. Booking success: drawn tick.
- Page changes: View Transitions where supported; card image expands into the detail hero.
- Animate only transform and opacity, hold 60fps, respect `prefers-reduced-motion`, and keep all content visible if scripts fail.

## 6. Components
- Buttons: primary (burgundy), secondary (burgundy outline), gold (on dark only), text link. Height 48; 52 for search and pay.
- Fields: 56px, floating labels, clear focus ring (2px gold-text), inline errors with a fix.
- Calendar: two months on laptop, vertical scroll on phone, range highlight, prices only from real data.
- Guests: steppers with a child-age selector per child.
- Hotel card: swipeable photos, wishlist, stars, name, locality and distance, three amenities, rating only if real, cancellation terms, price, taxes, one button.
- Also: chips, tabs, toasts, dialogs, bottom sheets, skeleton shimmer, pagination, empty and error states. Build a `/design-system` preview page first.

## 7. Homepage (the showpiece)
**Header:** transparent over the hero with white logo area legible; ivory and solid after 80px. Laptop: Home, Hotels, Transfers, Services (mega menu with image cards), Holiday Packages, Cruises, Contact, Login. If the logo is unreadable on photos, place it on an ivory plate.

1. **Hero slider:** 78vh laptop, 60vh phone. Full-bleed photography, burgundy gradient from the bottom, overline, serif headline, one button, progress-bar indicators, pause, swipe. Art-directed phone images.
2. **Search panel:** white, radius 24, raised shadow, overlapping the hero by half. Icon tabs with Hotels first, then Packages, Transfers, Tours, Activities, Experiences, Cruises, Visa. Fields in one segmented row on laptop, two columns on tablet, stacked on phone. Large search button with shine. Recent searches beneath. Becomes a compact sticky bar after scrolling.
3. **Offers:** tabbed horizontal rail, wide cards with image, title, code with copy, validity.
4. **Featured hotels:** city tabs; one large editorial card beside four smaller ones on laptop, swipe rail on phone.
5. **Destinations:** asymmetric mosaic with arched images and serif names.
6. **Services:** alternating large image and text blocks, one per service, not eight identical icons.
7. **Holiday themes:** tall portrait cards with gradient captions.
8. **Experiences and events:** burgundy band, gold hairlines, date chips.
9. **Cruises:** full-width panoramic feature with sailing cards.
10. **Trust:** three or four true reasons, plenty of space.
11. **Journal, newsletter, install prompt.**
12. **Footer:** burgundy-dark, gold hairline on top, grouped links, contacts, policies, payment methods actually accepted. Accordions on phone.

Alternate ivory, white, sand and burgundy bands so the page has rhythm.

## 8. Other pages
- **Listings:** compact search on top; left filter rail (laptop), drawer (tablet), bottom sheet (phone); sort, active chips, horizontal result cards, map toggle.
- **Hotel detail:** mosaic gallery with lightbox; title, stars, location; sticky tabs (Overview, Rooms, Amenities, Location, Reviews, Policies); room comparison cards; sticky price box on laptop, bottom "Select room" bar on phone.
- **Other details:** same structure, adapted: itinerary timeline (packages), vehicle cards (transfers), time slots and tiers (activities), seat categories (events), document checklist (visa), cabin comparison and route (cruises).
- **Quote forms:** short steps with progress, saved answers, side summary, clear confirmation.
- **Checkout:** details, review, payment; no distractions; fee breakdown; hosted gateway only.
- **Also:** login, My Trips, wishlist, offers, about, contact, FAQ, policies (readable column with contents list), 404. Every page has its own designed header.

## 9. Phone experience (iOS app feel)
Large title that collapses on scroll; bottom tab bar with frosted background (Home, Hotels, Packages, My Trips, More); bottom sheets with drag handle and swipe to close; full-screen search; segmented controls; snap rails that show part of the next card; sticky action bar; safe areas; 44px targets; 16px inputs to prevent zoom; no hover dependence; no sideways page scroll.

## 10. Admin console design
Same brand, quieter. Efficiency comes before decoration.
- Burgundy-dark collapsible sidebar, grouped by Overview, Inventory, Sales, Content, Access. Thin gold active marker.
- Top bar: global search and command menu (Ctrl or Cmd K), notifications, profile. Breadcrumbs under it.
- All sans-serif except page titles. 14px body, 44px table rows, comfortable and compact density.
- Dashboard: KPI cards, revenue and booking charts in brand colours, tasks, recent activity.
- Tables: sticky header, search, filter chips, column picker, sorting, bulk actions, side drawer for quick view.
- Forms: left section list with completion ticks, two-column fields, sticky save bar, autosave state, live preview, drag-and-drop media grid with cover selection.
- Users: list, invite drawer, role templates, permission matrix (modules as rows; view, create, edit, delete, publish, export, approve as columns).
- Status pills with icon and text. Light and dark modes. Tablet: icon sidebar. Phone: drawer and card lists.
- Motion limited to 150 to 240ms; no parallax or shine.

## 11. Quality bar
Check 360, 390, 768, 1024, 1440 and 1920px in Chrome and Safari. WCAG AA contrast, keyboard use and visible focus. Lighthouse 90 or higher, optimised images, no layout shift. No invented reviews, statistics or discounts. No lorem ipsum, dead links or stretched images.

## 12. Order of work
1. Tokens, type and component preview.
2. Homepage at phone and laptop sizes.
3. Hotel listing, detail and booking.
4. Remaining public pages.
5. Admin console.

After each step, show screenshots at 390, 820 and 1440px, critique your own work against this prompt, fix what falls short, then wait for my approval. **Start with step 1.**

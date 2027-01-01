export type HeroSlide = {
  id: string;
  overline: string;
  headline: string;
  /** Deliberate display line breaks for the hero headline. */
  lines: string[];
  highlightWord: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  mobileImage: string;
  startDate: string;
  endDate: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "uae",
    overline: "01 · United Arab Emirates",
    headline: "Where the desert meets the skyline.",
    lines: ["Where the", "desert meets", "the skyline."],
    highlightWord: "skyline",
    subtitle: "Burj Khalifa at golden hour, a private desert camp at dusk, and a suite above the marina — composed to your pace.",
    ctaLabel: "Discover the UAE",
    ctaHref: "/services/packages?destination=UAE",
    image: "/images/hero/hero-uae.webp",
    mobileImage: "/images/hero/hero-uae.webp",
    startDate: "2026-01-01",
    endDate: "2027-12-31",
  },
  {
    id: "maldives",
    overline: "02 · Maldives",
    headline: "An island that keeps your hours.",
    lines: ["An island", "that keeps", "your hours."],
    highlightWord: "island",
    subtitle: "Overwater villas, seaplane arrivals and unhurried lagoon mornings — arranged with quiet precision.",
    ctaLabel: "Find your island",
    ctaHref: "/services/packages?destination=Maldives",
    image: "/images/hero/hero-maldives.webp",
    mobileImage: "/images/hero/hero-maldives.webp",
    startDate: "2026-01-01",
    endDate: "2027-12-31",
  },
  {
    id: "thailand",
    overline: "03 · Thailand",
    headline: "Golden temples, emerald bays.",
    lines: ["Golden", "temples,", "emerald bays."],
    highlightWord: "emerald",
    subtitle: "Longtail boats through Phang Nga, lantern-lit markets and a beachfront sanctuary to return to each evening.",
    ctaLabel: "Explore Thailand",
    ctaHref: "/services/packages?destination=Thailand",
    image: "/images/hero/hero-thailand.webp",
    mobileImage: "/images/hero/hero-thailand.webp",
    startDate: "2026-01-01",
    endDate: "2027-12-31",
  },
  {
    id: "mauritius",
    overline: "04 · Mauritius",
    headline: "A lagoon at your doorstep.",
    lines: ["A lagoon", "at your", "doorstep."],
    highlightWord: "lagoon",
    subtitle: "Volcanic coastlines, sugar-white beaches and days with nothing to do but decide where to swim next.",
    ctaLabel: "Escape to Mauritius",
    ctaHref: "/services/packages?destination=Mauritius",
    image: "/images/hero/hero-mauritius.webp",
    mobileImage: "/images/hero/hero-mauritius.webp",
    startDate: "2026-01-01",
    endDate: "2027-12-31",
  },
  {
    id: "indonesia",
    overline: "05 · Indonesia",
    headline: "Bali, beyond the brochure.",
    lines: ["Bali,", "beyond the", "brochure."],
    highlightWord: "Bali",
    subtitle: "Rice terraces at first light, clifftop temples and private Ubud retreats — an island that still surprises.",
    ctaLabel: "Explore Indonesia",
    ctaHref: "/services/packages?destination=Indonesia",
    image: "/images/hero/hero-indonesia.webp",
    mobileImage: "/images/hero/hero-indonesia.webp",
    startDate: "2026-01-01",
    endDate: "2027-12-31",
  },
];

export type OfferItem = {
  id: string;
  service: "Hotels" | "Packages" | "Transfers" | "Cruises" | "Visa";
  title: string;
  description: string;
  code: string;
  validity: string;
  terms: string;
  image: string;
};

export const sampleOffers: OfferItem[] = [
  {
    id: "off-1",
    service: "Hotels",
    title: "Sample Stay Privilege: Breakfast & Late Check-out",
    description: "Illustrative demo code for previewing the booking flow — confirm active rates with our desk.",
    code: "RWSTAYDEMO",
    validity: "Sample preview · Subject to confirmation",
    terms: "Demo placeholder coupon. Actual partner privileges are confirmed at quotation.",
    image: "/images/travel/photo-1582719508461-905c673771fd.jpg",
  },
  {
    id: "off-2",
    service: "Packages",
    title: "Sample Honeymoon Planning Credit",
    description: "Preview how curated package codes apply in our multi-step checkout summary.",
    code: "RWPACKDEMO",
    validity: "Sample preview · Min 5 nights",
    terms: "Illustrative sample only. No cash value; final terms shared on booking quote.",
    image: "/images/travel/photo-1514282401047-d79a71a590e8.jpg",
  },
  {
    id: "off-3",
    service: "Transfers",
    title: "Sample Return Airport Transfer Pairing",
    description: "Bundle arrival and return chauffeur rides in one coordinated itinerary reference.",
    code: "RWRIDEDEMO",
    validity: "Sample preview · Select cities",
    terms: "Sample offer for UI demonstration. Rates verified on confirmation.",
    image: "/images/travel/photo-1449965408869-eaa3f722e40d.jpg",
  },
  {
    id: "off-4",
    service: "Cruises",
    title: "Sample Sailing Priority Cabin Brief",
    description: "Receive a structured cabin and deck comparison sheet prior to deposit.",
    code: "RWSAILDEMO",
    validity: "Sample preview · Selected sailings",
    terms: "Demo code illustrating coupon copy and filter UX.",
    image: "/images/travel/photo-1548574505-5e239809ee19.jpg",
  },
  {
    id: "off-5",
    service: "Visa",
    title: "Sample Family Document Review Bundle",
    description: "Organize multi-applicant checklists and six-month validity checks in one place.",
    code: "RWVISADEMO",
    validity: "Sample preview · 2+ applicants",
    terms: "Visa approval always rests with the respective embassy or authority.",
    image: "/images/travel/photo-1524492412937-b28074a5d7da.jpg",
  },
];

export const destinationMosaic = [
  {
    name: "UAE",
    subtitle: "Skylines, desert & grand events",
    href: "/services/packages?destination=UAE",
    image: "/images/hero/hero-uae.webp",
    note: "Dubai · Abu Dhabi",
  },
  {
    name: "Maldives",
    subtitle: "Overwater calm, island time",
    href: "/services/packages?destination=Maldives",
    image: "/images/hero/hero-maldives.webp",
    note: "Atolls & private islands",
  },
  {
    name: "Thailand",
    subtitle: "Temples, bays & city nights",
    href: "/services/packages?destination=Thailand",
    image: "/images/hero/hero-thailand.webp",
    note: "Phuket · Krabi · Bangkok",
  },
  {
    name: "Mauritius",
    subtitle: "Lagoon-side serenity",
    href: "/services/packages?destination=Mauritius",
    image: "/images/hero/hero-mauritius.webp",
    note: "Belle Mare · Le Morne",
  },
  {
    name: "Indonesia",
    subtitle: "Bali's green interiors",
    href: "/services/packages?destination=Indonesia",
    image: "/images/hero/hero-indonesia.webp",
    note: "Ubud · Uluwatu",
  },
];

export const vipEvents = [
  {
    id: "football",
    kicker: "Sporting Spectacle",
    title: "Football Match Tickets",
    description:
      "Premier League, UEFA Champions League and UAE Pro League fixtures — with premium seating, hospitality lounges and matchday transfers arranged around kick-off.",
    image: "/images/editorial/events-football.png",
    tags: ["Club & premium seats", "Hospitality lounge", "Matchday transfer"],
    href: "/services/experiences?event=football",
    cta: "Reserve match tickets",
  },
  {
    id: "f1",
    kicker: "Grand Prix Weekends",
    title: "Formula 1 Grand Prix Races",
    description:
      "Abu Dhabi and international Grand Prix weekends — grandstand or paddock access, luxury transfers and marina-side stays for the full race calendar.",
    image: "/images/editorial/events-f1.png",
    tags: ["Grandstand & paddock", "Weekend stays", "Circuit transfers"],
    href: "/services/experiences?event=f1",
    cta: "Plan your race weekend",
  },
];

export const guestReviews = [
  {
    quote: "Every transfer, dinner and excursion simply happened on time. We only had to decide what we felt like doing that morning.",
    name: "Ananya & Rohit",
    trip: "Maldives overwater escape",
    place: "Maldives",
  },
  {
    quote: "The Grand Prix weekend was planned to the minute — passes, transfers, and a suite overlooking the marina. Flawless.",
    name: "Karan Mehta",
    trip: "Abu Dhabi Grand Prix",
    place: "UAE",
  },
  {
    quote: "RoseWood handled our visa checklists and every hotel detail, so the only surprise in Bali was how good the food was.",
    name: "The Iyers",
    trip: "Bali highlands & coast",
    place: "Indonesia",
  },
];

export const holidayThemes = [
  {
    label: "Honeymoon",
    caption: "Private pools, candlelit tables and unhurried pacing",
    href: "/holiday-packages?theme=Honeymoon",
    image: "/images/travel/photo-1573843981267-be1999ff37cd.jpg",
  },
  {
    label: "Family",
    caption: "Interconnecting stays, smooth transfers and flexible days",
    href: "/holiday-packages?theme=Family",
    image: "/images/travel/photo-1566073771259-6a8506099945.jpg",
  },
  {
    label: "Adventure",
    caption: "Safari drives, desert dunes and emerald island coves",
    href: "/holiday-packages?theme=Adventure",
    image: "/images/travel/photo-1516426122078-c23e76319801.jpg",
  },
  {
    label: "Luxury",
    caption: "Signature suites, private chauffeurs and rare access",
    href: "/holiday-packages?theme=Luxury",
    image: "/images/travel/photo-1540541338287-41700207dee6.jpg",
  },
  {
    label: "Pilgrimage",
    caption: "Respectful heritage itineraries arranged with care",
    href: "/holiday-packages?destination=India",
    image: "/images/travel/photo-1524492412937-b28074a5d7da.jpg",
  },
];

export const serviceShowcase = [
  {
    key: "transfers",
    overline: "Seamless Arrivals",
    title: "Private transfers & chauffeur hire",
    description: "Airport meet-and-greet, live flight tracking, luggage assistance, child seats and flexible full-day cars with drivers who know the route.",
    cta: "Explore transfers",
    href: "/transfers",
    image: "/images/travel/photo-1449965408869-eaa3f722e40d.jpg",
  },
  {
    key: "tours",
    overline: "Local Perspective",
    title: "Tours & curated activities",
    description: "Step past the standard checklist with guided walks, limestone bay cruises, desert evenings and private half- or full-day excursions.",
    cta: "Explore tours & activities",
    href: "/services/tours-activities",
    image: "/images/travel/photo-1528181304800-259b08848526.jpg",
  },
  {
    key: "visa",
    overline: "Paperwork, Simplified",
    title: "Visa guidance & document checklists",
    description: "Country-specific checklists, six-month passport validity checks, form review and appointment preparation. Approval rests with the respective authority.",
    cta: "Explore visa services",
    href: "/services/visa",
    image: "/images/travel/photo-1524492412937-b28074a5d7da.jpg",
  },
];

export const journalGuides = [
  {
    id: "guide-kyoto",
    tag: "Destination Note",
    title: "How to pace a quiet week between Kyoto and Tokyo",
    excerpt: "Balancing early shrine walks, traditional ryokan stays and bullet-train transfers without rushing.",
    readTime: "4 min read",
    href: "/hotels/kyoto-machiya-house",
    image: "/images/travel/photo-1493976040374-85c8e12f0c0e.jpg",
  },
  {
    id: "guide-visa",
    tag: "Practical Prep",
    title: "Before you apply: the six-month passport validity rule explained",
    excerpt: "A quick checklist of passport dates, supporting proofs and realistic buffer timelines before booking flights.",
    readTime: "3 min read",
    href: "/services/visa",
    image: "/images/travel/photo-1516483638261-f4dbaf036963.jpg",
  },
  {
    id: "guide-maldives",
    tag: "Island Guide",
    title: "Speedboat vs. seaplane: choosing your Maldives resort transfer",
    excerpt: "What flight landing times mean for daytime seaplanes, lounge waits and total island arrival comfort.",
    readTime: "4 min read",
    href: "/transfers/maldives-seaplane-connection",
    image: "/images/travel/photo-1514282401047-d79a71a590e8.jpg",
  },
];

export const faqItems = [
  {
    q: "Are the prices shown on this preview final booking rates?",
    a: "All rates, GST percentages and coupon codes currently shown are clearly labeled sample figures for platform demonstration. Before any live payment, our travel team confirms final real-time availability, taxes and cancellation cutoffs on your official quotation.",
  },
  {
    q: "Do you store my card numbers or passport files publicly?",
    a: "No. Payments will be handled exclusively through a hosted payment gateway (such as Razorpay) in test or live mode. We never collect or store card numbers in our forms. Passport and ID uploads are kept strictly private with access controls prior to live deployment.",
  },
  {
    q: "Can RoseWood guarantee visa approval?",
    a: "No travel agency can guarantee visa approval. We provide structured eligibility guidance, document checklists, form reviews and appointment preparation; the final decision always rests with the respective embassy, consulate or immigration authority.",
  },
  {
    q: "How are cancellations and refunds calculated?",
    a: "Each hotel, transfer, tour, cruise or event follows its own cancellation tier and cutoff window shown on the detail page and voucher. Refund timelines depend on the supplier and payment gateway settlement schedule.",
  },
  {
    q: "Can I plan multi-service trips (hotel + transfer + tour) under one booking team?",
    a: "Yes. Every enquiry or booking receives a unified RoseWood reference (#RWH-XXXX), allowing our concierge team to coordinate flights, stays, airport pickups, activities and visa timelines together.",
  },
  {
    q: "How do I install RoseWood Holidays like an app on my phone?",
    a: "Open the site in Safari on iPhone or Chrome on Android and choose 'Add to Home Screen' from your browser menu, or use the install prompt when supported.",
  },
];

export type PolicyPageData = {
  slug: string;
  title: string;
  updated: string;
  summary: string;
  sections: { id: string; heading: string; body: string }[];
};

export const policyPages: PolicyPageData[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    updated: "Draft — Legal review required before live launch",
    summary: "How RoseWood Holidays intends to collect, protect and use traveller enquiry and booking information.",
    sections: [
      { id: "collect", heading: "1. Information we collect", body: "Name as per government ID, email, phone number (and optional WhatsApp preference), nationality, travel dates, passenger counts, child ages, accessibility requests and service-specific details required to prepare travel quotes or bookings." },
      { id: "documents", heading: "2. Identity & visa documents", body: "Sensitive documents such as passport copies and photographs are never placed in public folders or client-side JSON files. Production deployments must store them in private encrypted object storage with role-based access control." },
      { id: "use", heading: "3. How information is used", body: "Information is used strictly to prepare quotations, confirm bookings with vetted suppliers, issue vouchers/invoices and communicate itinerary updates." },
      { id: "rights", heading: "4. Your privacy rights", body: "You may request access, correction or deletion of your personal records by writing to our concierge desk at the contact address listed in the footer." },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Use",
    updated: "Draft — Legal review required before live launch",
    summary: "General terms governing use of the RoseWood Holidays website, quotes and booking requests.",
    sections: [
      { id: "scope", heading: "1. Role as travel arranger", body: "RoseWood Holidays coordinates hotels, transfers, tours, events, cruises, packages and visa guidance with independent suppliers. All bookings remain subject to supplier availability and terms." },
      { id: "sample", heading: "2. Sample & preview content", body: "Prices, sample ratings, illustrative offers and availability shown during preview mode are demonstrative only and do not represent binding offers until confirmed on an official quotation." },
      { id: "accuracy", heading: "3. Traveller accuracy", body: "Travellers are responsible for verifying names match passports/IDs exactly, checking entry rules and ensuring passport validity meets destination requirements." },
    ],
  },
  {
    slug: "cancellation-refund",
    title: "Cancellation & Refund Policy",
    updated: "Draft — Legal review required before live launch",
    summary: "How cancellation cutoffs, supplier penalties and refund processing apply across services.",
    sections: [
      { id: "tiers", heading: "1. Service-specific cutoffs", body: "Free cancellation windows vary by hotel rate plan, transfer type, cruise line and event ticket tier. Each property or service page clearly displays its cutoff prior to confirmation." },
      { id: "non-refundable", heading: "2. Non-refundable components", body: "Promotional hotel rates, certain event seats, peak-season deposits and submitted government visa fees are typically non-refundable once issued or lodged." },
      { id: "timelines", heading: "3. Refund settlement", body: "Eligible refunds are initiated after supplier confirmation and returned to the original payment source per bank and gateway settlement timelines." },
    ],
  },
  {
    slug: "payment",
    title: "Payment Policy",
    updated: "Draft — Legal review required before live launch",
    summary: "Safe hosted-checkout standards, GST invoicing and currency presentation.",
    sections: [
      { id: "gateway", heading: "1. Hosted checkout only", body: "RoseWood Holidays never collects, transmits or stores raw card numbers, CVVs or UPI PINs inside our own forms. Live payments route exclusively through a PCI-compliant hosted gateway (e.g., Razorpay) with server-side signature verification." },
      { id: "taxes", heading: "2. Taxes & fees", body: "Displayed Indian rupee (INR) prices separate base charges from applicable GST and supplier fees prior to checkout." },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    updated: "Draft — Legal review required before live launch",
    summary: "Essential browser storage used to power smooth navigation, saved wishlists and recent searches.",
    sections: [
      { id: "essential", heading: "1. Local preferences", body: "We use essential browser storage to remember your saved wishlist stays, recently viewed items, search history and admin console display theme." },
      { id: "analytics", heading: "2. Optional analytics", body: "Third-party marketing or analytics tags are not loaded without explicit consent and configuration prior to production launch." },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    updated: "Draft — Legal review required before live launch",
    summary: "Important disclosures regarding sample data, visa decisions and third-party imagery.",
    sections: [
      { id: "visa-disc", heading: "1. Visa decisions", body: "Visa approval is never guaranteed. Guidance and checklists are informational aids; official decisions belong exclusively to the relevant embassy or immigration authority." },
      { id: "imagery", heading: "2. Photography & sample records", body: "Editorial photography is illustrative of destination mood and hospitality style. Sample rates, demo bookings, demo coupons and mock supplier feeds are clearly labeled and should be replaced with live verified feeds before production." },
    ],
  },
];

export type HomeSectionConfig = {
  id: string;
  label: string;
  enabled: boolean;
};

export const defaultHomeSections: HomeSectionConfig[] = [
  { id: "destinations", label: "Destinations (UAE → Indonesia)", enabled: true },
  { id: "vipEvents", label: "VIP events spotlight", enabled: true },
  { id: "hotels", label: "Hotels by destination", enabled: true },
  { id: "tours", label: "Tours & activities preview", enabled: true },
  { id: "transfers", label: "Private transfers", enabled: true },
  { id: "packages", label: "Holiday packages", enabled: true },
  { id: "cruises", label: "Cruises teaser", enabled: true },
  { id: "trust", label: "Why choose RoseWood", enabled: true },
  { id: "reviews", label: "Guest reviews", enabled: true },
  { id: "inquiry", label: "Quick inquiry", enabled: true },
];

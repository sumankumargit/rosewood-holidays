export const site = {
  name: "RoseWood Holidays",
  shortName: "RoseWood",
  tagline: "Considered journeys, arranged around you.",
  url: "https://rosewoodholidays.com",
  email: "hello@rosewoodholidays.com",
  phone: "+91 (0) — Concierge Desk",
  whatsapp: "",
  address: "Private Travel Desk, India (update office address before launch)",
  hours: "Mon – Sat, 9:30 AM – 7:30 PM IST",
  currency: "INR",
};

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Hotels", href: "/hotels" },
  { label: "Transfers", href: "/transfers" },
  { label: "Holiday Packages", href: "/services/packages" },
  { label: "Cruises", href: "/cruises" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceMenuItems = [
  {
    label: "Tours & Activities",
    href: "/services/tours-activities",
    description: "Landmark tours, skydiving, bungee and desert adventures.",
    image: "/images/travel/photo-1528181304800-259b08848526.jpg",
  },
  {
    label: "Experiences & Events",
    href: "/services/experiences",
    description: "Football tickets, F1 Grand Prix, cruise parties and galas.",
    image: "/images/editorial/events-football.png",
  },
  {
    label: "Visa Services",
    href: "/services/visa",
    description: "Checklists, document review and appointment guidance.",
    image: "/images/travel/photo-1516483638261-f4dbaf036963.jpg",
  },
] as const;

export const footerColumns = [
  {
    heading: "Services",
    links: [
      { label: "Hotels & Resorts", href: "/hotels" },
      { label: "Holiday Packages", href: "/services/packages" },
      { label: "Private Transfers", href: "/transfers" },
      { label: "Tours & Activities", href: "/services/tours-activities" },
      { label: "Football & F1 Tickets", href: "/services/experiences" },
      { label: "Cruises & Sailings", href: "/cruises" },
      { label: "Visa Services", href: "/services/visa" },
    ],
  },
  {
    heading: "Destinations",
    links: [
      { label: "UAE — Dubai & Abu Dhabi", href: "/services/packages?destination=UAE" },
      { label: "Maldives", href: "/services/packages?destination=Maldives" },
      { label: "Thailand", href: "/services/packages?destination=Thailand" },
      { label: "Mauritius", href: "/services/packages?destination=Mauritius" },
      { label: "Indonesia — Bali", href: "/services/packages?destination=Indonesia" },
    ],
  },
  {
    heading: "Company & Support",
    links: [
      { label: "About RoseWood", href: "/about" },
      { label: "Offers & Privileges", href: "/offers" },
      { label: "My Trips", href: "/my-trips" },
      { label: "Saved Wishlist", href: "/wishlist" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Concierge", href: "/contact" },
    ],
  },
  {
    heading: "Policies (Draft)",
    links: [
      { label: "Privacy Policy", href: "/policies/privacy" },
      { label: "Terms of Use", href: "/policies/terms" },
      { label: "Cancellation & Refund", href: "/policies/cancellation-refund" },
      { label: "Payment Policy", href: "/policies/payment" },
      { label: "Cookie Policy", href: "/policies/cookies" },
      { label: "Disclaimer", href: "/policies/disclaimer" },
    ],
  },
] as const;

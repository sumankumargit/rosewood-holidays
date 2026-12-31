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
  { label: "Holiday Packages", href: "/holiday-packages" },
  { label: "Cruises", href: "/cruises" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceMenuItems = [
  {
    label: "Tours & Activities",
    href: "/services/tours-activities",
    description: "Guided city walks, island boats and desert evenings.",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Experiences & Events",
    href: "/services/experiences",
    description: "Private beach tables, celebrations and cultural access.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Visa Services",
    href: "/services/visa",
    description: "Checklists, document review and appointment guidance.",
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
  },
] as const;

export const footerColumns = [
  {
    heading: "Services",
    links: [
      { label: "Hotels & Resorts", href: "/hotels" },
      { label: "Holiday Packages", href: "/holiday-packages" },
      { label: "Private Transfers", href: "/transfers" },
      { label: "Tours & Activities", href: "/services/tours-activities" },
      { label: "Experiences & Events", href: "/services/experiences" },
      { label: "Cruises & Sailings", href: "/cruises" },
      { label: "Visa Services", href: "/services/visa" },
    ],
  },
  {
    heading: "Destinations",
    links: [
      { label: "Dubai", href: "/hotels?destination=Dubai" },
      { label: "Maldives", href: "/holiday-packages?destination=Maldives" },
      { label: "Bali", href: "/hotels?destination=Bali" },
      { label: "Kyoto", href: "/hotels?destination=Kyoto" },
      { label: "Santorini", href: "/hotels?destination=Santorini" },
      { label: "Tuscany", href: "/hotels?destination=Tuscany" },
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

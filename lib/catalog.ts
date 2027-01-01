import rawHotels from "@/data/hotels.json";
import rawManualHotels from "@/data/admin/manual-hotels.json";
import rawPackages from "@/data/packages.json";
import rawTransfers from "@/data/transfers.json";
import rawTours from "@/data/tours.json";
import rawActivities from "@/data/activities.json";
import rawExperiences from "@/data/experiences.json";
import rawCruises from "@/data/cruises.json";
import rawVisa from "@/data/visa.json";
import type { Item } from "./types";

export type ServiceKey =
  | "hotels"
  | "packages"
  | "transfers"
  | "tours"
  | "activities"
  | "experiences"
  | "cruises"
  | "visa";

export type RoomOption = {
  id: string;
  name: string;
  bed: string;
  sizeSqFt: number;
  view: string;
  maxAdults: number;
  maxChildren: number;
  extraBed: boolean;
  mealPlan: string;
  rate: number;
  inventory: number;
  cancellation: string;
  image: string;
};

export type HotelDetail = Item & {
  id: string;
  propertyType: string;
  stars: number;
  locality: string;
  pricePerNight: number;
  mrp: number;
  gstPercent: number;
  cancellation: string;
  cancellationCutoffHours: number;
  checkIn: string;
  checkOut: string;
  gallery: { url: string; category: string; caption: string }[];
  inRoomAmenities: string[];
  onPropertyAmenities: string[];
  distances: { label: string; value: string }[];
  rooms: RoomOption[];
  policies: { title: string; detail: string }[];
  badge?: string;
  source: "Manual" | "API";
};

export type PackageDetail = Item & {
  nights: number;
  theme: "Honeymoon" | "Family" | "Adventure" | "Luxury" | "Pilgrimage";
  priceFrom: number;
  gstPercent: number;
  hotelClass: string;
  mealPlan: string;
  departureType: "Private" | "Fixed Departure";
  highlights: string[];
  exclusions: string[];
  itinerary: { day: number; title: string; description: string }[];
};

export type ServiceCatalogItem = Item & {
  priceFrom: number;
  gstPercent: number;
  category: string;
  cancellation: string;
  highlights: string[];
};

const secondaryImages = [
  "/images/editorial/hotel-dubai.png",
  "/images/editorial/hotel-maldives.png",
  "/images/editorial/hotel-thailand.png",
  "/images/travel/photo-1582719508461-905c673771fd.jpg",
  "/images/travel/photo-1566073771259-6a8506099945.jpg",
];

const placeGallery: Record<string, string[]> = {
  Dubai: [
    "/images/editorial/hotel-dubai.png",
    "/images/hero/hero-uae.webp",
    "/images/travel/photo-1512453979798-5ea266f8880c.jpg",
    "/images/travel/photo-1582719508461-905c673771fd.jpg",
    "/images/travel/photo-1566073771259-6a8506099945.jpg",
  ],
  "Abu Dhabi": [
    "/images/editorial/hotel-dubai.png",
    "/images/hero/hero-uae.webp",
    "/images/travel/photo-1512453979798-5ea266f8880c.jpg",
    "/images/travel/photo-1582719508461-905c673771fd.jpg",
    "/images/travel/photo-1566073771259-6a8506099945.jpg",
  ],
  Maldives: [
    "/images/editorial/hotel-maldives.png",
    "/images/hero/hero-maldives.webp",
    "/images/travel/photo-1514282401047-d79a71a590e8.jpg",
    "/images/travel/photo-1582719508461-905c673771fd.jpg",
    "/images/travel/photo-1566073771259-6a8506099945.jpg",
  ],
  Phuket: [
    "/images/editorial/hotel-thailand.png",
    "/images/hero/hero-thailand.webp",
    "/images/travel/photo-1528181304800-259b08848526.jpg",
    "/images/travel/photo-1566073771259-6a8506099945.jpg",
    "/images/travel/photo-1582719508461-905c673771fd.jpg",
  ],
  Mauritius: [
    "/images/hero/hero-mauritius.webp",
    "/images/travel/photo-1540541338287-41700207dee6.jpg",
    "/images/travel/photo-1582719508461-905c673771fd.jpg",
    "/images/editorial/hotel-thailand.png",
    "/images/travel/photo-1566073771259-6a8506099945.jpg",
  ],
  Bali: [
    "/images/hero/hero-indonesia.webp",
    "/images/travel/photo-1582719508461-905c673771fd.jpg",
    "/images/editorial/hotel-thailand.png",
    "/images/travel/photo-1566073771259-6a8506099945.jpg",
    "/images/travel/photo-1540541338287-41700207dee6.jpg",
  ],
};

const localityMap: Record<string, string> = {
  Dubai: "Palm Jumeirah West Crescent",
  Mauritius: "Belle Mare Coastline",
  Kyoto: "Higashiyama Heritage Quarter",
  Zanzibar: "Nungwi Beachfront",
  Santorini: "Oia Caldera Ridge",
  Bali: "Sayan Ridge, Ubud",
  Tuscany: "Val d'Orcia Hills",
};

const distanceMap: Record<string, { label: string; value: string }[]> = {
  Dubai: [
    { label: "International Airport (DXB)", value: "34 min drive" },
    { label: "Nearest Metro / Station", value: "12 min drive" },
    { label: "City Centre", value: "22 min drive" },
    { label: "Nearest Hospital", value: "14 min drive" },
    { label: "Beachfront Promenade", value: "Direct access" },
  ],
  Mauritius: [
    { label: "SSR International Airport", value: "55 min drive" },
    { label: "Bus Terminal", value: "8 min walk" },
    { label: "Port Louis Centre", value: "48 min drive" },
    { label: "Nearest Clinic", value: "10 min drive" },
    { label: "Lagoon Shoreline", value: "Direct access" },
  ],
  Kyoto: [
    { label: "Kansai Airport (KIX)", value: "75 min train" },
    { label: "Kyoto Station", value: "14 min drive" },
    { label: "Gion District", value: "10 min walk" },
    { label: "Nearest Hospital", value: "11 min drive" },
    { label: "Historic Shrine Lane", value: "4 min walk" },
  ],
  default: [
    { label: "Nearest Airport", value: "35 – 55 min drive" },
    { label: "Transit Station", value: "15 min drive" },
    { label: "Town Centre", value: "12 min drive" },
    { label: "Nearest Hospital", value: "15 min drive" },
    { label: "Main Landmark", value: "10 min walk" },
  ],
};

const manualBySlug = new Map(rawManualHotels.map((h) => [h.slug, h]));

export const hotelsCatalog: HotelDetail[] = rawHotels.map((item, idx) => {
  const m = manualBySlug.get(item.slug);
  const price = Number(m?.price || 18500 + idx * 2500);
  const mrp = Number(m?.mrp || Math.round(price * 1.18));
  const gst = Number(m?.gst || 18);
  const stars = Number(m?.stars || 5);
  const cutoff = Number(m?.cutoff || 48);
  const baseRoom = m?.rooms?.[0];
  const pool = [...(placeGallery[item.place] ?? [...secondaryImages, ...secondaryImages])].filter(
    (url) => url !== item.image
  );
  while (pool.length < 4) {
    const next = [...secondaryImages, ...secondaryImages].find((url) => url !== item.image && !pool.includes(url));
    if (!next) break;
    pool.push(next);
  }
  const altImage1 = pool[0];
  const altImage2 = pool[1];

  const gallery = [
    { url: item.image, category: "Exterior", caption: `${item.title} signature view` },
    { url: altImage1, category: "Suites", caption: "Spacious daylight suite interior" },
    { url: altImage2, category: "Pool & Spa", caption: "Quiet courtyard pool and wellness deck" },
    { url: pool[2], category: "Dining", caption: "Seasonal breakfast terrace" },
    { url: pool[3], category: "Surroundings", caption: `Around ${item.place}` },
  ];

  const rooms: RoomOption[] = [
    {
      id: `${item.slug}-std`,
      name: baseRoom?.name || "Deluxe Suite",
      bed: baseRoom?.bed || "King",
      sizeSqFt: Number(baseRoom?.size || 420),
      view: idx % 2 === 0 ? "Sea / Horizon view" : "Garden courtyard view",
      maxAdults: Number(baseRoom?.adults || 2),
      maxChildren: Number(baseRoom?.children || 1),
      extraBed: true,
      mealPlan: baseRoom?.meal || "Breakfast included",
      rate: Number(baseRoom?.rate || price),
      inventory: Number(baseRoom?.inventory || 4),
      cancellation: `Free cancellation up to ${cutoff} hrs before check-in`,
      image: item.image,
    },
    {
      id: `${item.slug}-club`,
      name: "Premier Terrace Suite",
      bed: "King",
      sizeSqFt: Number(baseRoom?.size || 420) + 165,
      view: "Panoramic elevated view",
      maxAdults: 3,
      maxChildren: 1,
      extraBed: true,
      mealPlan: "Breakfast & evening tea",
      rate: Math.round(Number(baseRoom?.rate || price) * 1.28),
      inventory: 2,
      cancellation: `Free cancellation up to ${cutoff} hrs before check-in`,
      image: altImage1,
    },
    {
      id: `${item.slug}-villa`,
      name: "Signature Private Villa",
      bed: "King + Daybed",
      sizeSqFt: Number(baseRoom?.size || 420) + 420,
      view: "Private plunge pool",
      maxAdults: 3,
      maxChildren: 2,
      extraBed: true,
      mealPlan: "Half board (Breakfast & Dinner)",
      rate: Math.round(Number(baseRoom?.rate || price) * 1.72),
      inventory: 1,
      cancellation: "Partially refundable — confirm on quote",
      image: altImage2,
    },
  ];

  return {
    ...item,
    id: m?.id || `H-${idx + 1}`,
    propertyType: m?.propertyType || "Boutique Resort",
    stars,
    locality: localityMap[item.place] || item.place,
    pricePerNight: price,
    mrp,
    gstPercent: gst,
    cancellation: m?.cancellation || "Free cancellation",
    cancellationCutoffHours: cutoff,
    checkIn: m?.checkIn || "14:00",
    checkOut: m?.checkOut || "12:00",
    gallery,
    inRoomAmenities: m?.inRoom || ["AC", "Wi-Fi", "King bed", "Safe", "Rain shower", "Espresso bar"],
    onPropertyAmenities: m?.onProperty || ["Pool", "Restaurant", "Spa", "Concierge", "Airport transfers"],
    distances: distanceMap[item.place] || distanceMap.default,
    rooms,
    policies: [
      { title: "Check-in & Check-out", detail: `Check-in from ${m?.checkIn || "14:00"} · Check-out until ${m?.checkOut || "12:00"}. Early check-in subject to availability.` },
      { title: "Government ID", detail: "Valid passport or government photo ID is required for all adult guests at check-in." },
      { title: "Cancellation Tiers", detail: `Sample terms: Free cancellation up to ${cutoff} hours prior to check-in; inside ${cutoff} hours, one night's room charge may apply.` },
      { title: "Smoking & Pets", detail: "All suites are non-smoking indoors. Pets are not permitted unless confirmed in advance." },
      { title: "Couples & Visitors", detail: "Unmarried couples with valid ID are welcome. External visitors require front-desk registration." },
      { title: "Security Deposit & Invoicing", detail: "A refundable incidental hold may be taken on arrival. GST tax invoice provided on confirmed bookings." },
    ],
    badge: idx === 0 ? "Concierge Pick" : idx === 4 ? "Limited Suites" : undefined,
    source: "Manual",
  };
});

const packageMetaBySlug: Record<string, { theme: PackageDetail["theme"]; price: number }> = {
  "uae-skyline-and-desert": { theme: "Luxury", price: 148000 },
  "maldives-lagoon": { theme: "Honeymoon", price: 128000 },
  "thailand-bays-and-temples": { theme: "Adventure", price: 96000 },
  "mauritius-lagoon-retreat": { theme: "Honeymoon", price: 84000 },
  "bali-highlands": { theme: "Adventure", price: 102000 },
};
const fallbackThemes: PackageDetail["theme"][] = ["Luxury", "Family", "Adventure", "Honeymoon", "Pilgrimage"];
const fallbackPrices = [165000, 152000, 132000, 98000, 78000];

export const packagesCatalog: PackageDetail[] = rawPackages.map((item, idx) => {
  const nightsMatch = item.length.match(/\d+/);
  const nights = nightsMatch ? Number(nightsMatch[0]) : 5;
  return {
    ...item,
    nights,
    theme: packageMetaBySlug[item.slug]?.theme ?? fallbackThemes[idx % fallbackThemes.length],
    priceFrom: packageMetaBySlug[item.slug]?.price ?? fallbackPrices[idx % fallbackPrices.length],
    gstPercent: 5,
    hotelClass: "5-star / Boutique curated",
    mealPlan: "Daily breakfast + select dinners",
    departureType: idx % 3 === 0 ? "Fixed Departure" : "Private",
    highlights: [
      ...item.includes,
      "Dedicated RoseWood travel coordinator",
      "Transparent day-by-day cost sheet",
    ],
    exclusions: [
      "International airfare unless added in quote",
      "Visa government fees & travel insurance",
      "Personal expenses, tips and optional activities",
    ],
    itinerary: Array.from({ length: Math.min(nights, 6) }, (_, d) => ({
      day: d + 1,
      title:
        d === 0
          ? `Arrive in ${item.place}`
          : d === Math.min(nights, 6) - 1
            ? "Unwind & onward departure"
            : `${item.place} — Day ${d + 1} curated experience`,
      description:
        d === 0
          ? "Private meet-and-greet arrival transfer, check-in at your handpicked stay, and an unhurried evening."
          : d === Math.min(nights, 6) - 1
            ? "Leisurely breakfast followed by private airport drop timed smoothly to your departure flight."
            : "Balanced pacing combining guided local discovery, time to rest at the property, and optional dining recommendations.",
    })),
  };
});

export const transfersCatalog: ServiceCatalogItem[] = rawTransfers.map((item, idx) => ({
  ...item,
  priceFrom: 4500 + idx * 1800,
  gstPercent: 5,
  category: item.length === "Full day" || item.length === "Half day" ? "Chauffeur Hire" : "Airport & Point-to-Point",
  cancellation: "Free cancellation up to 24 hrs prior",
  highlights: [...item.includes, "Live flight/train delay tracking", "Professional English-speaking driver"],
}));

export const toursCatalog: ServiceCatalogItem[] = rawTours.map((item, idx) => ({
  ...item,
  priceFrom: 6200 + idx * 2100,
  gstPercent: 5,
  category: idx % 2 === 0 ? "Guided Tour" : "Day Excursion",
  cancellation: "Free cancellation up to 24 hrs prior",
  highlights: [...item.includes, "Flexible private or small-group option", "Clear meeting point details"],
}));

export const activitiesCatalog: ServiceCatalogItem[] = rawActivities.map((item, idx) => ({
  ...item,
  priceFrom: 12000 + idx * 3500,
  gstPercent: 5,
  category: "Adrenaline Activity",
  cancellation: "Free cancellation up to 24 hrs prior",
  highlights: [...item.includes, "Certified instructors & safety gear", "Hotel pickup where available"],
}));

export const experiencesCatalog: ServiceCatalogItem[] = rawExperiences.map((item, idx) => ({
  ...item,
  priceFrom: 14500 + idx * 4500,
  gstPercent: 18,
  category:
    item.slug === "football-match-tickets"
      ? "Football Tickets"
      : item.slug === "formula-1-grand-prix"
        ? "Grand Prix"
        : item.slug === "luxury-cruise-party"
          ? "Luxury Cruise Party"
          : "VIP Access & Gala",
  cancellation: "Terms vary by venue & seat release",
  highlights: [...item.includes, "Dedicated event host", "Confirmed gate & seating briefing"],
}));

export const cruisesCatalog: ServiceCatalogItem[] = rawCruises.map((item, idx) => ({
  ...item,
  priceFrom: 9500 + idx * 7200,
  gstPercent: 5,
  category: item.length.includes("Overnight") ? "Overnight Sailing" : "Day & Evening Cruise",
  cancellation: "Refund window depends on sailing line",
  highlights: [...item.includes, "Port charges itemized clearly", "Pre-boarding document checklist"],
}));

export const visaCatalog: ServiceCatalogItem[] = rawVisa.map((item, idx) => ({
  ...item,
  priceFrom: 2900 + idx * 900,
  gstPercent: 18,
  category: "Document & Application Support",
  cancellation: "Service fee non-refundable once submitted",
  highlights: [
    ...item.includes,
    "Six-month passport validity check",
    "Approval rests solely with the respective embassy/authority",
  ],
}));

export const allCities = Array.from(new Set(hotelsCatalog.map((h) => h.place)));

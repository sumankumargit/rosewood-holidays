export type EventTier = {
  name: string;
  perks: string;
};

export type EventOption = {
  name: string;
  city: string;
  date: string;
  venue: string;
};

export type EventType = {
  key: "football" | "f1" | "cruise" | "gala";
  label: string;
  headline: string;
  tagline: string;
  image: string;
  tiers: EventTier[];
  options: EventOption[];
};

export const eventTypes: EventType[] = [
  {
    key: "football",
    label: "Football Matches",
    headline: "Football match tickets",
    tagline: "Premier League, Champions League and UAE Pro League fixtures with premium seating, hospitality and matchday transfers.",
    image: "/images/editorial/events-football.png",
    tiers: [
      { name: "Club Level", perks: "Mid-tier seats, padded, close to the halfway line" },
      { name: "Premium Sideline", perks: "Lower-tier sideline seats with dedicated entry" },
      { name: "Hospitality Lounge", perks: "Pre-match dining, inclusive drinks and lounge access" },
    ],
    options: [
      { name: "Premier League — Matchday", city: "London", date: "2027-02-13", venue: "Emirates Stadium" },
      { name: "UEFA Champions League — Round of 16", city: "Manchester", date: "2027-02-24", venue: "Etihad Stadium" },
      { name: "UAE Pro League — Derby", city: "Dubai", date: "2027-03-06", venue: "Al Maktoum Stadium" },
    ],
  },
  {
    key: "f1",
    label: "Formula 1 Grand Prix",
    headline: "Formula 1 Grand Prix races",
    tagline: "Abu Dhabi and international Grand Prix weekends — grandstand or paddock access, luxury transfers and marina-side stays.",
    image: "/images/editorial/events-f1.png",
    tiers: [
      { name: "Grandstand", perks: "Reserved race-day seat with circuit views" },
      { name: "Marina Club", perks: "Air-conditioned lounge, gridside terrace and dining" },
      { name: "Paddock Club", perks: "Pit-lane access, team hospitality and driver appearances" },
    ],
    options: [
      { name: "Abu Dhabi Grand Prix", city: "Abu Dhabi", date: "2027-11-28", venue: "Yas Marina Circuit" },
      { name: "Singapore Grand Prix", city: "Singapore", date: "2027-09-26", venue: "Marina Bay Street Circuit" },
      { name: "Monaco Grand Prix", city: "Monaco", date: "2027-05-30", venue: "Circuit de Monaco" },
    ],
  },
  {
    key: "cruise",
    label: "Luxury Cruise Parties",
    headline: "Luxury cruise parties",
    tagline: "Private deck charters with dining, live music and a skyline or lagoon backdrop.",
    image: "/images/editorial/events-cruise-party.png",
    tiers: [
      { name: "Sunset Deck", perks: "Open deck access, welcome drink and canapés" },
      { name: "Reserved Table", perks: "Private table, full dinner service and bottle service" },
      { name: "Full Charter", perks: "Whole-vessel exclusive use with custom menu and DJ" },
    ],
    options: [
      { name: "Dubai Marina sunset charter", city: "Dubai", date: "2027-02-20", venue: "Dubai Marina" },
      { name: "Maldives private lagoon soirée", city: "Maldives", date: "2027-03-14", venue: "North Malé Atoll" },
    ],
  },
  {
    key: "gala",
    label: "VIP Galas",
    headline: "VIP gala nights",
    tagline: "Front-row tables, red-carpet arrivals and after-party access at the season's marquee galas.",
    image: "/images/travel/photo-1764397576341-30ccea0109c4.jpg",
    tiers: [
      { name: "Premium Table", perks: "Seated dinner, entertainment and hosted drinks" },
      { name: "VIP Table", perks: "Front-row placement, champagne and gift package" },
      { name: "Crown Box", perks: "Private box with host, personal waiter and after-party" },
    ],
    options: [
      { name: "New Year's Eve gala", city: "Dubai", date: "2027-12-31", venue: "Downtown Dubai" },
      { name: "Phuket Riviera gala", city: "Phuket", date: "2027-04-10", venue: "Beachfront ballroom" },
    ],
  },
];

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

const allServices = [
  {
    title: "Hotels & Resorts",
    href: "/hotels",
    desc: "Handpicked stays with transparent taxes, room comparisons and cancellation terms.",
    image: "/images/travel/photo-1582719508461-905c673771fd.jpg",
  },
  {
    title: "Holiday Packages",
    href: "/holiday-packages",
    desc: "Private and fixed-departure itineraries paced around honeymoon, family or luxury travel.",
    image: "/images/travel/photo-1514282401047-d79a71a590e8.jpg",
  },
  {
    title: "Private Transfers",
    href: "/transfers",
    desc: "Airport meet-and-greet, flight tracking and dedicated chauffeur hire.",
    image: "/images/travel/photo-1449965408869-eaa3f722e40d.jpg",
  },
  {
    title: "Tours & Activities",
    href: "/services/tours-activities",
    desc: "Guided heritage walks, desert safaris and private island boat days.",
    image: "/images/travel/photo-1528181304800-259b08848526.jpg",
  },
  {
    title: "Experiences & Events",
    href: "/services/experiences",
    desc: "Private beach dinners, celebration evenings and rare cultural access.",
    image: "/images/travel/photo-1764397576341-30ccea0109c4.jpg",
  },
  {
    title: "Cruises & Sailings",
    href: "/cruises",
    desc: "Day sails, marina dinner cruises and overnight voyages with port guidance.",
    image: "/images/travel/photo-1548574505-5e239809ee19.jpg",
  },
  {
    title: "Visa Services",
    href: "/services/visa",
    desc: "Country-specific checklists, six-month validity checks and application preparation.",
    image: "/images/travel/photo-1516483638261-f4dbaf036963.jpg",
  },
];

export const metadata = pageMeta(
  "All Travel Services",
  "Explore RoseWood Holidays' seven travel services: hotels, holiday packages, transfers, tours, experiences, cruises and visa guidance.",
  "/services",
  allServices[0].image
);

export default function ServicesPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"]])} />
      <Hero
        overline="Complete Concierge"
        title="Seven travel services, one calm desk"
        text="Plan a single airport transfer or coordinate an entire multi-country itinerary under one RoseWood reference."
        image={allServices[0].image}
      />
      <section className="rw-container py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allServices.map((s) => (
            <Link key={s.href} href={s.href} className="rw-card group overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                <Image src={s.image} alt={s.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="rw-card-img object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-serif text-[26px] font-semibold text-primary-dark group-hover:text-primary">{s.title}</h2>
                <p className="mt-2 text-sm text-text-muted">{s.desc}</p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Explore <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import TripBundler from "@/components/booking/TripBundler";
import { crumbs, pageMeta } from "@/lib/seo";

const allServices = [
  {
    title: "Hotels & Resorts",
    href: "/hotels",
    desc: "Handpicked stays with transparent terms, room comparisons and cancellation cut-offs.",
    image: "/images/editorial/hotel-dubai.png",
  },
  {
    title: "Holiday Packages",
    href: "/services/packages",
    desc: "Day-by-day journeys across UAE, Maldives, Thailand, Mauritius and Indonesia.",
    image: "/images/travel/photo-1514282401047-d79a71a590e8.jpg",
  },
  {
    title: "Experiences & Events",
    href: "/services/experiences",
    desc: "Football match tickets, Formula 1 Grand Prix weekends, cruise parties and VIP galas.",
    image: "/images/editorial/events-football.png",
  },
  {
    title: "Tours & Activities",
    href: "/services/tours-activities",
    desc: "Landmark tours and high-adrenaline activities with certified crews.",
    image: "/images/editorial/activity-skydiving.png",
  },
  {
    title: "Cruises & Sailings",
    href: "/cruises",
    desc: "Marina dinner sails, superyacht charters and overnight voyages.",
    image: "/images/travel/photo-1548574505-5e239809ee19.jpg",
  },
  {
    title: "Private Transfers",
    href: "/transfers",
    desc: "Airport meet-and-greet, live flight tracking and dedicated chauffeurs.",
    image: "/images/travel/photo-1449965408869-eaa3f722e40d.jpg",
  },
  {
    title: "Visa Services",
    href: "/services/visa",
    desc: "Checklists, document review and appointment guidance — honest, never guarantees.",
    image: "/images/travel/photo-1516483638261-f4dbaf036963.jpg",
  },
  {
    title: "Trip bundler",
    href: "#bundler",
    desc: "Combine two or three services into one combined quote, checkout and payment link.",
    image: "/images/editorial/events-cruise-party.png",
  },
];

export const metadata = pageMeta(
  "All Travel Services & Trip Bundler",
  "Hotels, holiday packages, football & F1 tickets, tours, activities, cruises, private transfers and visa support — combine up to three services into one RoseWood trip bundle.",
  "/services",
  "/images/editorial/events-football.png"
);

export default function ServicesPage() {
  return (
    <div className="bg-canvas">
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"]])} />
      <Hero
        overline="Complete Concierge"
        title="Seven services. One calm desk."
        text="Plan a single airport transfer or combine stays, tickets, tours and visas under one RoseWood reference."
        image="/images/travel/photo-1548574505-5e239809ee19.jpg"
      />

      <section className="rw-section bg-canvas">
        <div className="rw-container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="rw-overline mb-3">The collection</p>
              <h2 className="rw-h2 text-primary-dark text-balance">
                Everything the journey needs, <span className="rw-italic text-ruby">considered.</span>
              </h2>
            </div>
            <Link href="/contact" className="rw-btn rw-btn-secondary shrink-0">
              Talk to a designer
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((s, idx) => (
              <Link
                key={s.href}
                href={s.href}
                className={`rw-card group relative flex min-h-[420px] flex-col justify-end overflow-hidden p-6 ${idx === 0 ? "sm:col-span-2 sm:min-h-[460px]" : ""}`}
              >
                <Image src={s.image} alt={s.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="rw-card-img object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_6_14_/_0.15)_0%,rgb(26_6_14_/_0.45)_55%,rgb(26_6_14_/_0.94)_100%)]" />
                <div className="relative">
                  <h2 className="font-serif text-[32px] leading-tight text-white md:text-[38px]">{s.title}</h2>
                  <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[#e9ddd2]">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#e6c98d] uppercase">
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-service trip bundler */}
      <section id="bundler" className="relative scroll-mt-24 overflow-hidden bg-primary-dark py-20 text-canvas md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgb(198_161_90_/_0.18),transparent_42%),radial-gradient(circle_at_88%_100%,rgb(142_33_65_/_0.4),transparent_46%)]" />
        <div className="rw-container relative">
          <div className="max-w-3xl">
            <p className="rw-overline rw-overline-light mb-4">Multi-service trip bundler</p>
            <h2 className="rw-h2 text-white text-balance">
              Combine two or three services into <span className="rw-italic text-[#e6c98d]">one checkout.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#e9ddd2]">
              Add transfers to your hotel, match tickets to your weekend, or a cruise to your island stay. We quote the bundle together and send a single combined payment link — or take it to WhatsApp.
            </p>
          </div>
          <div className="mt-10">
            <TripBundler />
          </div>
        </div>
      </section>
    </div>
  );
}

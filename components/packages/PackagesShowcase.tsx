"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CalendarRange, Compass, Hotel, MapPin, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";
import { packagesCatalog } from "@/lib/catalog";

const DESTINATIONS = ["All", "UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"];

export default function PackagesShowcase() {
  const [destination, setDestination] = useState("All");
  const list = useMemo(
    () => (destination === "All" ? packagesCatalog : packagesCatalog.filter((p) => p.place.toLowerCase() === destination.toLowerCase())),
    [destination]
  );
  const featured = list[0];
  const rest = list.slice(1);

  return (
    <div className="bg-canvas">
      <Hero
        overline="Curated itineraries"
        title="Escapes, already imagined."
        text="Day-by-day journeys written with pacing in mind — private departures and fixed-date escapes across the UAE, Maldives, Thailand, Mauritius and Indonesia."
        image="/images/travel/photo-1514282401047-d79a71a590e8.jpg"
      >
        <div className="flex flex-wrap gap-2">
          {DESTINATIONS.filter((d) => d !== "All").map((d) => (
            <a key={d} href="#package-list" onClick={() => setDestination(d)} className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition hover:border-[#a8e9ee] hover:text-[#a8e9ee]">
              {d}
            </a>
          ))}
        </div>
      </Hero>

      <section id="package-list" className="rw-section scroll-mt-24 bg-canvas">
        <div className="rw-container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="rw-overline mb-3">Magazine of journeys</p>
              <h2 className="rw-h2 text-primary-dark text-balance">
                Choose a destination. <span className="rw-italic text-ruby">We’ll write the days.</span>
              </h2>
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter packages by destination">
              {DESTINATIONS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={destination === tab}
                  onClick={() => setDestination(tab)}
                  className={`h-11 shrink-0 rounded-full border px-5 text-[12px] font-bold tracking-[0.1em] uppercase transition ${
                    destination === tab
                      ? "border-primary bg-primary text-canvas"
                      : "border-border bg-surface text-text-muted hover:border-gold hover:text-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {featured ? (
            <>
              {/* Featured magazine spread */}
              <article className="mt-10 grid overflow-hidden rounded-[34px] border border-border bg-surface shadow-[var(--shadow-resting)] lg:grid-cols-12">
                <div className="relative min-h-[360px] lg:col-span-7 lg:min-h-[560px]">
                  <Image src={featured.image} alt={featured.title} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_17_25_/_0.2)_0%,transparent_35%,rgb(4_17_25_/_0.85)_100%)]" />
                  <span className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-[#a8e9ee] px-4 py-1.5 text-[10px] font-bold tracking-[0.18em] text-primary-dark uppercase">
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.7} />
                    Editor’s pick · {featured.nights} nights
                  </span>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[#a8e9ee] uppercase">{featured.place}</p>
                    <h3 className="mt-2 font-serif text-[38px] leading-[0.98] md:text-[52px]">{featured.title}</h3>
                  </div>
                </div>

                <div className="flex flex-col p-7 lg:col-span-5 lg:p-9">
                  <p className="text-sm leading-relaxed text-text-muted">{featured.summary}</p>

                  <div className="mt-6 grid grid-cols-2 gap-3 text-[13px]">
                    {[
                      { icon: CalendarRange, label: "Duration", value: `${featured.nights} nights` },
                      { icon: Hotel, label: "Stay", value: featured.hotelClass },
                      { icon: Compass, label: "Departure", value: featured.departureType },
                      { icon: MapPin, label: "Theme", value: featured.theme },
                    ].map((meta) => (
                      <div key={meta.label} className="rounded-2xl bg-canvas p-3.5">
                        <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-gold-text uppercase">
                          <meta.icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                          {meta.label}
                        </p>
                        <p className="mt-1 font-semibold text-primary-dark">{meta.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Day-by-day itinerary highlights */}
                  <div className="mt-7">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-gold-text uppercase">Day-by-day highlights</p>
                    <ol className="mt-3 space-y-0">
                      {featured.itinerary.slice(0, 5).map((day, i, arr) => (
                        <li key={day.day} className="relative flex gap-4 pb-4">
                          {i < arr.length - 1 && <span aria-hidden="true" className="absolute top-7 left-[13px] h-full w-px bg-border" />}
                          <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-sans text-[10px] font-bold text-canvas">
                            {day.day}
                          </span>
                          <div>
                            <p className="text-[13px] font-bold text-primary-dark">{day.title}</p>
                            <p className="mt-0.5 line-clamp-2 text-[12px] leading-relaxed text-text-muted">{day.description}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
                    <Link href={`/holiday-packages/${featured.slug}`} className="rw-btn rw-btn-primary rw-shine">
                      View full itinerary
                      <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                    </Link>
                    <a href="#custom-package" className="rw-btn rw-btn-secondary">
                      Customise this trip
                    </a>
                  </div>
                </div>
              </article>

              {/* Other packages */}
              {rest.length > 0 && (
                <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {rest.map((pkg) => (
                    <Link
                      key={pkg.slug}
                      href={`/holiday-packages/${pkg.slug}`}
                      className="rw-card group flex flex-col overflow-hidden"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                        <Image src={pkg.image} alt={pkg.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="rw-card-img object-cover" />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(4_17_25_/_0.8)_100%)]" />
                        <span className="absolute top-4 left-4 rounded-full bg-canvas/92 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-primary-dark uppercase">
                          {pkg.nights} nights · {pkg.theme}
                        </span>
                        <p className="absolute bottom-4 left-4 font-serif text-[26px] text-white">{pkg.place}</p>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-serif text-[27px] leading-tight text-primary-dark transition group-hover:text-primary">{pkg.title}</h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">{pkg.summary}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {pkg.highlights.slice(0, 3).map((h) => (
                            <span key={h} className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium text-text">{h}</span>
                          ))}
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-6">
                          <span className="text-[11px] font-bold tracking-[0.14em] text-primary uppercase">View itinerary</span>
                          <ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" strokeWidth={1.6} />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="mt-10 rounded-2xl border border-dashed border-border-input/50 p-10 text-center text-sm text-text-muted">
              New itineraries for this destination are being written. Request a custom plan below.
            </p>
          )}
        </div>
      </section>

      {/* Custom package inquiry */}
      <section id="custom-package" className="relative scroll-mt-24 overflow-hidden bg-primary-dark py-20 md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgb(140_220_228_/_0.18),transparent_42%)]" />
        <div className="rw-container relative grid gap-8 lg:grid-cols-12">
          <div className="text-canvas lg:col-span-5">
            <p className="rw-overline rw-overline-light mb-3">Bespoke journeys</p>
            <h2 className="rw-h2 text-white text-balance">
              Want it <span className="rw-italic text-[#a8e9ee]">yours alone?</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#d5e6ec]">
              Tell us the destination, the dates and the feeling you want. Our designers will draft a private itinerary with day-by-day pacing, stays and experiences — then refine until it fits.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-[#e6f1f5]">
              {["Private departures on your dates", "Hotel, transfer and ticket bundling", "Day-by-day plan before any payment"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a8e9ee]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ServiceInquiryForm
              tone="dark"
              service="Custom holiday package"
              title="Design my holiday"
              fields={[
                { name: "destination", label: "Destination", type: "select", options: ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia", "Multi-country"], required: true },
                { name: "travelDate", label: "Travel month", type: "month", required: true },
                { name: "nights", label: "Nights", type: "select", options: ["4–5", "6–7", "8–10", "10+"], required: true },
                { name: "travellers", label: "Travellers", type: "select", options: ["2 adults", "2 adults + children", "Family", "Group of friends"], required: true },
                { name: "occasions", label: "Occasion", type: "select", options: ["Honeymoon", "Family holiday", "Anniversary", "Adventure", "Just because"], required: true },
                { name: "hotelClass", label: "Preferred stay", type: "select", options: ["Boutique 4-star", "5-star luxury", "Overwater villa", "Private villa"], required: true },
              ]}
              submitLabel="Request custom itinerary"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

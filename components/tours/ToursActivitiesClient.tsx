"use client";

import Image from "@/components/ui/TravelImage";
import { useMemo, useState } from "react";
import { ArrowRight, Flame, Landmark, MapPin, MountainSnow, ShieldAlert } from "lucide-react";
import Cards from "@/components/Cards";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";
import { activitiesCatalog, toursCatalog } from "@/lib/catalog";

const TOUR_DESTINATIONS = ["All", "UAE", "Maldives", "Thailand"];

const TOUR_PLACE_GROUP: Record<string, string> = {
  Dubai: "UAE",
  Maldives: "Maldives",
  Thailand: "Thailand",
};

const THRILL_LEVEL: Record<string, string> = {
  "skydiving-over-the-palm": "Extreme · 13,000 ft",
  "bungee-gorge-jump": "Extreme · 60 m",
  "dune-bashing-sunset": "High · 4x4",
  "scuba-discovery-dive": "Moderate · Reef dive",
  "jet-ski-lagoon-run": "High · 1 hour",
  "parasailing-bay-view": "High · 50 m",
};

export default function ToursActivitiesClient() {
  const [destination, setDestination] = useState("All");

  const filteredTours = useMemo(() => {
    if (destination === "All") return toursCatalog;
    return toursCatalog.filter((t) => (TOUR_PLACE_GROUP[t.place] || t.place) === destination);
  }, [destination]);

  const activities = activitiesCatalog.map((a) => ({ ...a, badge: THRILL_LEVEL[a.slug] || "Thrill" }));

  return (
    <div className="bg-canvas">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary-dark pt-[112px] pb-8 text-canvas md:pt-[136px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgb(140_220_228_/_0.16),transparent_42%),radial-gradient(circle_at_90%_100%,rgb(13_124_139_/_0.4),transparent_46%)]" />
        <div className="rw-container relative grid items-center gap-10 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="rw-overline rw-overline-light rw-rise mb-5">Tours &amp; Activities</p>
            <h1 className="rw-hero-title text-white text-balance">
              See it slowly. <br />
              <span className="rw-italic text-[#a8e9ee]">Feel it fast.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#d5e6ec]">
              Two distinct ways to know a place: landmark tours with a guide who reads the city like a book, and high-adrenaline activities for the stories you will retell for years.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#tours" className="rw-btn rw-btn-gold rw-btn-lg rw-shine">
                <Landmark className="h-4 w-4" strokeWidth={1.7} />
                Explore tours
              </a>
              <a href="#activities" className="rw-btn rw-btn-ghost-light rw-btn-lg">
                <MountainSnow className="h-4 w-4" strokeWidth={1.7} />
                Thrill activities
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/12">
              <Image src="/images/travel/photo-1512453979798-5ea266f8880c.jpg" alt="Dubai skyline at golden hour" fill sizes="(max-width: 1024px) 45vw, 26vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(4_17_25_/_0.9)_100%)]" />
              <div className="absolute bottom-5 left-5 right-4">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#a8e9ee] uppercase">Tours</p>
                <p className="font-serif text-[26px] leading-tight text-white">Landmarks &amp; sightseeing</p>
              </div>
            </div>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-[28px] border border-white/12">
              <Image src="/images/editorial/activity-skydiving.png" alt="Skydiving above an island coast" fill sizes="(max-width: 1024px) 45vw, 26vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(4_17_25_/_0.9)_100%)]" />
              <div className="absolute bottom-5 left-5 right-4">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#a8e9ee] uppercase">Activities</p>
                <p className="font-serif text-[26px] leading-tight text-white">High-adrenaline adventures</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tours */}
      <section id="tours" className="rw-section scroll-mt-24 bg-canvas">
        <div className="rw-container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="rw-overline mb-3">
                <Landmark className="h-4 w-4" strokeWidth={1.5} />
                Tours · Landmarks &amp; sightseeing
              </p>
              <h2 className="rw-h2 text-primary-dark text-balance">
                The icons, with the <span className="rw-italic text-ruby">context.</span>
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-text-muted">
                Burj Khalifa at golden hour, the Palm’s quiet island shoreline, a private dhoni to a shifting Maldives sandbank — guided, unhurried and timed well.
              </p>
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter tours by destination">
              {TOUR_DESTINATIONS.map((tab) => (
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
          <div className="mt-9">
            <Cards items={filteredTours} base="/services/tours-activities" />
          </div>
        </div>
      </section>

      {/* Activities */}
      <section id="activities" className="relative scroll-mt-24 overflow-hidden bg-primary-dark py-20 text-canvas md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgb(140_220_228_/_0.18),transparent_40%)]" />
        <div className="rw-container relative">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="rw-overline rw-overline-light mb-3">
                <Flame className="h-4 w-4" strokeWidth={1.5} />
                Activities · High-adrenaline adventures
              </p>
              <h2 className="rw-h2 text-white text-balance">
                Adrenaline, <span className="rw-italic text-[#a8e9ee]">properly briefed.</span>
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#d5e6ec]">
                Skydiving from 13,000 ft, a 60-metre bungee leap, dune bashing at sunset and reef dives with certified crews — every thrill comes with equipment, insurance and a clear safety brief.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: ParachuteIcon, label: "Skydiving & bungee" },
                  { icon: Flame, label: "Desert & dune adventures" },
                  { icon: MountainSnow, label: "Water sports & diving" },
                  { icon: ShieldAlert, label: "Certified safety crews" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 text-sm text-[#e6f1f5]">
                    <item.icon className="h-4.5 w-4.5 shrink-0 text-[#a8e9ee]" strokeWidth={1.5} />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 [&_a]:!bg-white/[0.05] [&_a]:!border-white/12 [&_a]:backdrop-blur-md [&_a_h3]:!text-white [&_a_p]:!text-[#b9cdd7]">
            <Cards items={activities} base="/services/tours-activities" />
          </div>
        </div>
      </section>

      {/* Activity booking */}
      <section id="activity-booking" className="rw-section bg-canvas">
        <div className="rw-container grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="rw-overline mb-3">Thrill booking</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              Book an activity with a <span className="rw-italic text-ruby">human brief.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
              Tell us which adventure and when. We confirm the operator, pickup time, weight or medical requirements and send a payment link once everything checks out.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-text">
              {[
                "Operator vetted for safety record and equipment",
                "Pickup and drop included where available",
                "Free cancellation up to 24 hours prior",
                "Photos and video add-ons available on request",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-text" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ServiceInquiryForm
              service="Adrenaline activity"
              title="Activity booking request"
              fields={[
                { name: "activity", label: "Activity", type: "select", options: activities.map((a) => a.title), required: true },
                { name: "destination", label: "Destination", type: "select", options: ["Dubai", "Maldives", "Thailand", "Bali"], required: true },
                { name: "preferredDate", label: "Preferred date", type: "date", required: true },
                { name: "participants", label: "Number of participants", type: "select", options: ["1", "2", "3", "4", "5+"], required: true },
                { name: "pickup", label: "Hotel / pickup location", type: "text", placeholder: "Hotel name or area", span: 2 },
                { name: "level", label: "Experience level", type: "select", options: ["First time", "Some experience", "Experienced"], required: true },
                { name: "medical", label: "Medical or weight notes", type: "text", placeholder: "Optional — shared only with the operator" },
              ]}
              submitLabel="Request activity"
            />
          </div>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="bg-sand py-12">
        <div className="rw-container flex flex-col items-start justify-between gap-5 rounded-[26px] border border-border bg-surface p-7 md:flex-row md:items-center md:p-9">
          <div>
            <p className="rw-overline mb-2">Prefer a seat in the stands?</p>
            <h3 className="font-serif text-[28px] leading-tight text-primary-dark">Football tickets &amp; Formula 1 Grand Prix weekends</h3>
          </div>
          <a href="/services/experiences" className="rw-btn rw-btn-primary shrink-0">
            View experiences
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </a>
        </div>
      </section>
    </div>
  );
}

function ParachuteIcon({ className, strokeWidth = 1.5 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9a9 9 0 0 1 18 0" />
      <path d="M12 9v8" />
      <path d="M9 20l3-3 3 3" />
      <path d="M3 9h18" />
      <path d="M8 9l4 8 4-8" />
    </svg>
  );
}

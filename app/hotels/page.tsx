import Image from "next/image";
import { Suspense } from "react";
import HotelsListingClient from "@/components/hotels/HotelsListingClient";
import JsonLd from "@/components/JsonLd";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";
import items from "@/data/hotels.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/hotels";
const title = "Hotels & Resorts";
const description =
  "Browse curated beachfront, city and island hotels with transparent terms, room comparisons and clear cancellation cut-offs.";
const image = "/images/travel/photo-1566073771259-6a8506099945.jpg";

export const metadata = pageMeta(title, description, path, image);

export default function HotelsPage() {
  return (
    <div className="bg-canvas pb-24">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: items.map((i, n) => ({
            "@type": "ListItem",
            position: n + 1,
            name: i.title,
            url: `${site.url}${path}/${i.slug}`,
          })),
        }}
      />

      {/* Header band */}
      <section className="relative isolate overflow-hidden bg-primary-dark pt-[128px] pb-16 text-canvas md:pt-[156px] md:pb-20">
        <Image
          src="/images/hero/hero-uae.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="rw-hero-zoom -z-20 object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_17_25_/_0.93)_0%,rgb(4_17_25_/_0.72)_40%,rgb(4_17_25_/_0.22)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_17_25_/_0.55)_0%,transparent_30%,rgb(4_17_25_/_0.72)_100%)]"
        />
        <div className="rw-container relative">
          <p className="rw-overline rw-overline-light mb-4">Destination-wise hotel collection</p>
          <h1 className="rw-hero-title max-w-4xl text-balance text-white">
            Stays worth <span className="rw-italic text-[#a8e9ee]">travelling for.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#d5e6ec] md:text-base">{description}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"].map((d) => (
              <a
                key={d}
                href="#hotel-list"
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition hover:border-[#a8e9ee] hover:text-[#a8e9ee]"
              >
                {d}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="hotel-list" className="rw-container scroll-mt-24 pt-10 md:pt-14">
        <Suspense
          fallback={
            <div className="space-y-4">
              <div className="rw-skeleton h-20 w-full rounded-[20px]" />
              <div className="rw-skeleton h-52 w-full rounded-[20px]" />
              <div className="rw-skeleton h-52 w-full rounded-[20px]" />
            </div>
          }
        >
          <HotelsListingClient />
        </Suspense>
      </section>

      {/* Tailored hotel request */}
      <section className="rw-container pt-16 md:pt-24">
        <div className="grid gap-10 rounded-[32px] border border-border bg-surface p-7 md:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="rw-overline mb-3">Room preferences</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              Can’t see your dates? <span className="rw-italic text-ruby">Ask the desk.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
              Tell us the view you want, the bed setup, breakfast or half board — we will check live availability across our partner stays and come back with a shortlist.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ServiceInquiryForm
              service="Hotel stay"
              serviceKey="hotels"
              title="Request a hotel stay"
              fields={[
                { name: "destination", label: "Destination", type: "select", options: ["UAE — Dubai", "UAE — Abu Dhabi", "Maldives", "Thailand — Phuket", "Mauritius", "Indonesia — Bali"], required: true },
                { name: "travelDate", label: "Check-in date", type: "date", required: true },
                { name: "checkOut", label: "Check-out date", type: "date", required: true },
                { name: "guests", label: "Guests", type: "select", options: ["2 adults", "2 adults + 1 child", "Family of 4", "Group of 5+"], required: true },
                { name: "roomPreference", label: "Room preference", type: "select", options: ["Deluxe room", "Suite", "Overwater villa", "Private pool villa", "Sea view"], required: true },
                { name: "mealPlan", label: "Meal plan", type: "select", options: ["Room only", "Breakfast included", "Half board", "All inclusive"], required: true },
                { name: "bedSetup", label: "Bed setup", type: "select", options: ["King bed", "Twin beds", "King + extra bed"], required: true },
                { name: "budget", label: "Preferred category", type: "select", options: ["Boutique 4-star", "5-star", "Ultra-luxury"], required: true },
              ]}
              submitLabel="Request hotel options"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

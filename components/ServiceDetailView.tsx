import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, MapPin, ShieldCheck, XCircle } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import type { PackageDetail, ServiceCatalogItem } from "@/lib/catalog";

type ServiceDetailViewProps = {
  serviceKey: "packages" | "transfers" | "tours" | "activities" | "experiences" | "cruises" | "visa";
  backHref: string;
  backLabel: string;
  item: ServiceCatalogItem | PackageDetail;
};

export default function ServiceDetailView({
  serviceKey,
  backHref,
  backLabel,
  item,
}: ServiceDetailViewProps) {
  const isPackage = "itinerary" in item;

  return (
    <div className="bg-canvas pt-[100px] pb-24 md:pt-[112px]">
      <div className="rw-container">
        <Link href={backHref} className="mb-6 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-primary uppercase hover:underline">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          Back to {backLabel}
        </Link>

        <div className="relative aspect-[16/10] overflow-hidden rounded-[32px] bg-primary-dark shadow-[var(--shadow-raised)] md:aspect-[21/9]">
          <Image src={item.image} alt={item.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_6_14_/_0.25)_0%,transparent_30%,rgb(26_6_14_/_0.9)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
            <p className="rw-overline rw-overline-light mb-3">
              {item.length} · {item.place}
            </p>
            <h1 className="rw-h1 max-w-3xl text-balance text-white">{item.title}</h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-[#f3eee7]">
              <MapPin className="h-4 w-4 text-[#e6c98d]" strokeWidth={1.6} />
              {item.place}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-12">
            <section className="space-y-3">
              <p className="rw-overline">Overview</p>
              <h2 className="rw-h2 text-primary-dark">The experience</h2>
              <p className="rw-prose text-[15px] leading-relaxed text-text-muted">{item.summary}</p>
              {"category" in item && item.category && (
                <p className="inline-flex rounded-full bg-rose px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-primary uppercase">
                  {item.category}
                </p>
              )}
            </section>

            {serviceKey === "visa" && (
              <div className="flex items-start gap-3 rounded-2xl border border-warning/30 bg-warning/8 p-5 text-sm text-primary-dark">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" strokeWidth={1.7} />
                <div>
                  <p className="font-semibold">Important visa notice</p>
                  <p className="mt-1 text-text-muted">
                    RoseWood Holidays provides checklist preparation, form review and appointment guidance. We never guarantee visa approval — final decisions rest solely with the respective embassy or immigration authority.
                  </p>
                </div>
              </div>
            )}

            <section className="space-y-4">
              <h2 className="rw-h2 text-primary-dark">What is included</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {(isPackage ? item.highlights : item.includes).map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface p-4 text-sm text-text">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={1.7} />
                    {inc}
                  </li>
                ))}
              </ul>
            </section>

            {isPackage && (
              <>
                <section className="space-y-5">
                  <div>
                    <p className="rw-overline mb-2">Day by day</p>
                    <h2 className="rw-h2 text-primary-dark">Itinerary highlights</h2>
                  </div>
                  <div className="space-y-4 border-l border-gold/60 pl-7">
                    {item.itinerary.map((day) => (
                      <div key={day.day} className="relative rounded-2xl border border-border bg-surface p-6">
                        <span aria-hidden="true" className="absolute top-7 -left-[37px] flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-canvas">
                          {day.day}
                        </span>
                        <p className="text-[10px] font-bold tracking-[0.18em] text-gold-text uppercase">Day {day.day}</p>
                        <h3 className="mt-1 font-serif text-[26px] leading-tight text-primary-dark">{day.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{day.description}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="rw-h2 text-primary-dark">Exclusions</h2>
                  <ul className="space-y-2.5 rounded-2xl border border-border bg-surface p-6">
                    {item.exclusions.map((exc) => (
                      <li key={exc} className="flex items-center gap-2.5 text-sm text-text-muted">
                        <XCircle className="h-4 w-4 shrink-0 text-text-muted" strokeWidth={1.6} />
                        {exc}
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            )}

            {serviceKey === "cruises" && (
              <section className="space-y-4">
                <div>
                  <p className="rw-overline mb-2">Staterooms</p>
                  <h2 className="rw-h2 text-primary-dark">Cabin &amp; suite tiers</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { name: "Interior Cabin", desc: "Comfortable entry tier with full dining & ship access." },
                    { name: "Oceanview Window", desc: "Natural daylight window overlooking the route." },
                    { name: "Private Balcony", desc: "Dedicated outdoor deck seating for sea horizons." },
                  ].map((cab) => (
                    <div key={cab.name} className="rounded-2xl border border-border bg-surface p-5">
                      <h3 className="font-serif text-[22px] leading-tight text-primary-dark">{cab.name}</h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-text-muted">{cab.desc}</p>
                      <p className="mt-3 text-[11px] font-bold tracking-[0.14em] text-gold-text uppercase">Quote on request</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {serviceKey === "transfers" && (
              <section className="space-y-4">
                <div>
                  <p className="rw-overline mb-2">Fleet</p>
                  <h2 className="rw-h2 text-primary-dark">Vehicle categories</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { name: "Executive Sedan", cap: "Up to 3 guests · 2 large bags" },
                    { name: "Luxury SUV / MPV", cap: "Up to 5 guests · 4 large bags" },
                    { name: "Private Van", cap: "Up to 9 guests · 8 large bags" },
                  ].map((v) => (
                    <div key={v.name} className="rounded-2xl border border-border bg-surface p-5">
                      <h3 className="font-serif text-[22px] leading-tight text-primary-dark">{v.name}</h3>
                      <p className="mt-1.5 text-[13px] text-text-muted">{v.cap}</p>
                      <p className="mt-3 text-[11px] font-bold tracking-[0.14em] text-gold-text uppercase">Quote on request</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section id="enquiry" className="scroll-mt-24 space-y-4">
              <div>
                <p className="rw-overline mb-2">Tailored quote</p>
                <h2 className="rw-h2 text-primary-dark">Plan this with our desk</h2>
              </div>
              <EnquiryForm subject={item.title} />
            </section>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-[104px] space-y-5 rounded-[26px] border border-border bg-surface p-7 shadow-[var(--shadow-raised)]">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-gold-text uppercase">Reservation</p>
                <p className="mt-2 font-serif text-[28px] leading-tight text-primary-dark">Pricing on request</p>
                <p className="mt-2 text-[13px] leading-relaxed text-text-muted">
                  Every quote is tailored to your dates, party size and availability — shared transparently before any payment.
                </p>
              </div>
              <p className="flex items-start gap-2 rounded-xl bg-sand p-3 text-xs text-text">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={1.6} />
                No card details are collected here. Payments route through a verified hosted gateway once you approve the quote.
              </p>
              <Link
                href={`/book?service=${serviceKey}&slug=${encodeURIComponent(item.slug)}`}
                className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full"
              >
                Reserve with our desk
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Link>
              <a href="#enquiry" className="rw-btn rw-btn-secondary w-full">
                Request a quote
              </a>
            </div>
          </aside>
        </div>

        <div
          className="fixed inset-x-0 bottom-[68px] z-[95] flex items-center justify-between border-t border-border bg-surface/96 px-4 py-3 shadow-[0_-8px_24px_rgb(42_7_18_/_0.08)] backdrop-blur-md lg:hidden"
          style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}
        >
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-gold-text uppercase">Tailored quote</p>
            <p className="font-serif text-xl text-primary-dark">Pricing on request</p>
          </div>
          <Link href={`/book?service=${serviceKey}&slug=${encodeURIComponent(item.slug)}`} className="rw-btn rw-btn-primary rw-shine">
            Reserve
          </Link>
        </div>
      </div>
    </div>
  );
}

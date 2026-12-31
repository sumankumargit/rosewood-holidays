import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle2, MapPin, ShieldCheck, XCircle } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import type { PackageDetail, ServiceCatalogItem } from "@/lib/catalog";
import { formatINR } from "@/lib/format";

type ServiceDetailViewProps = {
  serviceKey: "packages" | "transfers" | "tours" | "experiences" | "cruises" | "visa";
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
  const gst = Math.round((item.priceFrom * item.gstPercent) / 100);

  return (
    <div className="bg-canvas pt-[88px] pb-20">
      <div className="rw-container">
        <Link href={backHref} className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          Back to {backLabel}
        </Link>

        <div className="relative overflow-hidden rounded-[24px] aspect-[16/9] md:aspect-[21/9] bg-primary-dark shadow-[var(--shadow-raised)]">
          <Image src={item.image} alt={item.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/88 via-primary-dark/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 text-white">
            <p className="rw-overline rw-overline-light mb-2">
              {item.length} · {item.place}
            </p>
            <h1 className="rw-h1 max-w-3xl text-white">{item.title}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-[#f3eee7]">
              <MapPin className="h-4 w-4 text-gold" strokeWidth={1.6} />
              {item.place}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <section className="space-y-3">
              <h2 className="rw-h2 text-primary-dark">Overview</h2>
              <p className="rw-prose text-base leading-relaxed text-text-muted">{item.summary}</p>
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

            <section className="space-y-3">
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
                <section className="space-y-4">
                  <h2 className="rw-h2 text-primary-dark">Sample itinerary timeline</h2>
                  <div className="space-y-4 border-l-2 border-gold/50 pl-6">
                    {item.itinerary.map((day) => (
                      <div key={day.day} className="relative rounded-2xl border border-border bg-surface p-5">
                        <span
                          aria-hidden="true"
                          className="absolute top-6 -left-[33px] h-3.5 w-3.5 rounded-full border-2 border-surface bg-primary"
                        />
                        <p className="text-[11px] font-semibold tracking-wider text-gold-text uppercase">
                          Day {day.day}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-primary-dark">
                          {day.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                          {day.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="rw-h2 text-primary-dark">Exclusions</h2>
                  <ul className="space-y-2 rounded-2xl border border-border bg-surface p-5">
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
                <h2 className="rw-h2 text-primary-dark">Sample cabin tiers</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { name: "Interior Cabin", desc: "Comfortable entry tier with full dining & ship access.", add: 0 },
                    { name: "Oceanview Window", desc: "Natural daylight window overlooking the route.", add: 6500 },
                    { name: "Private Balcony", desc: "Dedicated outdoor deck seating for sea horizons.", add: 14000 },
                  ].map((cab) => (
                    <div key={cab.name} className="rounded-2xl border border-border bg-surface p-5">
                      <h3 className="font-serif text-xl font-semibold text-primary-dark">{cab.name}</h3>
                      <p className="mt-1.5 text-xs text-text-muted">{cab.desc}</p>
                      <p className="rw-price mt-3 text-lg text-primary">{formatINR(item.priceFrom + cab.add)}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {serviceKey === "transfers" && (
              <section className="space-y-4">
                <h2 className="rw-h2 text-primary-dark">Vehicle categories (sample)</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { name: "Executive Sedan", cap: "Up to 3 guests · 2 large bags", add: 0 },
                    { name: "Luxury SUV / MPV", cap: "Up to 5 guests · 4 large bags", add: 2400 },
                    { name: "Private Van", cap: "Up to 9 guests · 8 large bags", add: 4800 },
                  ].map((v) => (
                    <div key={v.name} className="rounded-2xl border border-border bg-surface p-5">
                      <h3 className="font-serif text-xl font-semibold text-primary-dark">{v.name}</h3>
                      <p className="mt-1 text-xs text-text-muted">{v.cap}</p>
                      <p className="rw-price mt-3 text-lg text-primary">{formatINR(item.priceFrom + v.add)}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="space-y-3">
              <h2 className="rw-h2 text-primary-dark">Ask for a tailored quote</h2>
              <EnquiryForm subject={item.title} />
            </section>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-[96px] rounded-[24px] border border-border bg-surface p-6 shadow-[var(--shadow-raised)] space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold-text uppercase">Sample starting price</p>
                <p className="rw-price mt-1 text-3xl text-primary-dark">{formatINR(item.priceFrom)}</p>
                <p className="mt-0.5 text-xs text-text-muted tabular-nums">
                  + {formatINR(gst)} GST ({item.gstPercent}%)
                </p>
              </div>
              <p className="flex items-center gap-2 text-xs text-text-muted">
                <ShieldCheck className="h-4 w-4 shrink-0 text-success" strokeWidth={1.6} />
                Final availability & rates confirmed prior to live charge.
              </p>
              <Link
                href={`/book?service=${serviceKey}&slug=${encodeURIComponent(item.slug)}`}
                className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full"
              >
                Book / preview checkout
              </Link>
            </div>
          </aside>
        </div>

        {/* Mobile bottom booking bar */}
        <div
          className="fixed inset-x-0 bottom-[68px] z-[95] flex items-center justify-between border-t border-border bg-surface/96 px-4 py-3 shadow-[0_-8px_24px_rgb(61_11_24_/_0.08)] backdrop-blur-md lg:hidden"
          style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}
        >
          <div>
            <p className="text-[11px] text-text-muted">From (sample)</p>
            <p className="rw-price text-xl text-primary-dark">{formatINR(item.priceFrom)}</p>
          </div>
          <Link
            href={`/book?service=${serviceKey}&slug=${encodeURIComponent(item.slug)}`}
            className="rw-btn rw-btn-primary rw-shine"
          >
            Book now
          </Link>
        </div>
      </div>
    </div>
  );
}

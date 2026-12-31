"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Download,
  FileCheck2,
  Headset,
  ReceiptText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import HotelCard from "@/components/ui/HotelCard";
import MotionReveal from "@/components/ui/MotionReveal";
import {
  allCities,
  cruisesCatalog,
  experiencesCatalog,
  hotelsCatalog,
} from "@/lib/catalog";
import {
  destinationMosaic,
  holidayThemes,
  journalGuides,
  sampleOffers,
  serviceShowcase,
} from "@/lib/content";
import { formatINR } from "@/lib/format";
import { usePreferences } from "@/lib/preferences";

export default function HomeSections() {
  const { homeSections, recent, toast } = usePreferences();
  const [offerTab, setOfferTab] = useState<string>("All");
  const [cityTab, setCityTab] = useState<string>("All");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const filteredOffers =
    offerTab === "All"
      ? sampleOffers
      : sampleOffers.filter((o) => o.service === offerTab);

  const filteredHotels =
    cityTab === "All"
      ? hotelsCatalog
      : hotelsCatalog.filter((h) => h.place === cityTab);

  const featuredHotel = filteredHotels[0] || hotelsCatalog[0];
  const secondaryHotels = (filteredHotels.length > 1 ? filteredHotels.slice(1, 5) : hotelsCatalog.slice(1, 5));

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard restriction
    }
    setCopiedCode(code);
    toast(`Copied sample code ${code}`, "success");
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

  const renderSection = (id: string) => {
    switch (id) {
      case "offers":
        return (
          <section key={id} className="rw-section bg-canvas">
            <div className="rw-container">
              <MotionReveal>
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="rw-overline mb-2">Sample Privileges</p>
                    <h2 className="rw-h2 text-primary-dark">Offers & demo codes</h2>
                  </div>
                  <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                    {["All", "Hotels", "Packages", "Transfers", "Cruises", "Visa"].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setOfferTab(tab)}
                        className={`h-10 shrink-0 rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition ${
                          offerTab === tab
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-surface text-text hover:bg-rose/60"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
              </MotionReveal>

              <div className="rw-snap-rail mt-8 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
                {filteredOffers.map((offer) => (
                  <article
                    key={offer.id}
                    className="rw-card flex w-[86vw] flex-col overflow-hidden sm:w-[360px] md:w-auto"
                  >
                    <div className="grid grid-cols-[110px_1fr] gap-4 p-4">
                      <div className="relative h-full min-h-[116px] overflow-hidden rounded-xl bg-sand">
                        <Image
                          src={offer.image}
                          alt={offer.title}
                          fill
                          sizes="120px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[11px] font-semibold tracking-wide text-gold-text uppercase">
                          {offer.service} · Sample
                        </span>
                        <h3 className="mt-1 font-sans text-sm font-semibold leading-snug text-primary-dark">
                          {offer.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-text-muted">
                          {offer.description}
                        </p>
                        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => copyCode(offer.code)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-dashed border-primary/50 bg-rose/45 px-2.5 text-[11px] font-semibold tracking-wider text-primary-dark transition hover:bg-rose"
                          >
                            {copiedCode === offer.code ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-success" strokeWidth={2} />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" strokeWidth={1.6} />
                                {offer.code}
                              </>
                            )}
                          </button>
                          <Link href="/offers" className="text-xs font-semibold text-primary hover:underline">
                            Terms
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );

      case "hotels":
        return (
          <section key={id} className="rw-section bg-surface border-y border-border/70">
            <div className="rw-container">
              <MotionReveal>
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div>
                    <p className="rw-overline mb-2">Signature Collection</p>
                    <h2 className="rw-h2 text-primary-dark">Featured hotels & resorts</h2>
                    <p className="mt-2 max-w-xl text-sm text-text-muted">
                      Handpicked stays with transparent taxes, cancellation terms and flexible room comparisons. Sample INR rates shown.
                    </p>
                  </div>
                  <Link href="/hotels" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    Browse all {hotelsCatalog.length} hotels
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </div>

                {/* City tabs */}
                <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
                  {["All", ...allCities].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setCityTab(city)}
                      className={`h-10 shrink-0 rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition ${
                        cityTab === city
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-canvas text-text hover:bg-rose/60"
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </MotionReveal>

              {/* Editorial asymmetric layout on laptop, swipe rail on mobile */}
              <div className="mt-8 hidden gap-6 lg:grid lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <HotelCard hotel={featuredHotel} layout="featured" priority />
                </div>
                <div className="grid grid-cols-2 gap-6 lg:col-span-6">
                  {secondaryHotels.map((hotel) => (
                    <HotelCard key={hotel.slug} hotel={hotel} />
                  ))}
                </div>
              </div>

              <div className="rw-snap-rail mt-8 lg:hidden">
                {filteredHotels.map((hotel, idx) => (
                  <div key={hotel.slug} className="w-[82vw] sm:w-[340px]">
                    <HotelCard hotel={hotel} priority={idx === 0} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case "destinations":
        return (
          <section key={id} className="rw-section bg-sand">
            <div className="rw-container">
              <MotionReveal>
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="rw-overline mb-2">Where to Go</p>
                    <h2 className="rw-h2 text-primary-dark">Popular destinations</h2>
                  </div>
                  <Link href="/hotels" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    Explore all places
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </div>
              </MotionReveal>

              <MotionReveal staggerSelector=".dest-arch-card">
                <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
                  {destinationMosaic.map((dest, idx) => (
                    <Link
                      key={dest.name}
                      href={dest.href}
                      className={`dest-arch-card group block ${idx % 2 === 1 ? "lg:mt-8" : ""}`}
                    >
                      <div className="rw-arch relative aspect-[3/4] w-full overflow-hidden bg-surface shadow-[var(--shadow-resting)]">
                        <Image
                          src={dest.image}
                          alt={dest.name}
                          fill
                          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 18vw"
                          className="object-cover transition duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/10 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                          <h3 className="font-serif text-2xl font-semibold text-white">{dest.name}</h3>
                          <p className="text-xs text-[#f3eee7]">{dest.subtitle}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </MotionReveal>
            </div>
          </section>
        );

      case "services":
        return (
          <section key={id} className="rw-section bg-canvas">
            <div className="rw-container space-y-16 lg:space-y-24">
              <div className="max-w-xl">
                <p className="rw-overline mb-2">Every Part of the Journey</p>
                <h2 className="rw-h2 text-primary-dark">One desk, seamlessly coordinated</h2>
              </div>
              {serviceShowcase.map((srv, idx) => {
                const reverse = idx % 2 === 1;
                return (
                  <MotionReveal key={srv.key}>
                    <div className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12`}>
                      <div className={`relative aspect-[16/11] w-full overflow-hidden rounded-[24px] bg-sand shadow-[var(--shadow-raised)] lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
                        <Image
                          src={srv.image}
                          alt={srv.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 56vw"
                          className="object-cover transition duration-700 hover:scale-[1.03]"
                        />
                      </div>
                      <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
                        <p className="rw-overline mb-2">{srv.overline}</p>
                        <h3 className="rw-h2 text-primary-dark">{srv.title}</h3>
                        <p className="rw-prose mt-4 text-base leading-relaxed text-text-muted">
                          {srv.description}
                        </p>
                        <Link href={srv.href} className="rw-btn rw-btn-secondary mt-7">
                          {srv.cta}
                          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                        </Link>
                      </div>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </section>
        );

      case "themes":
        return (
          <section key={id} className="rw-section bg-surface border-t border-border/70">
            <div className="rw-container">
              <MotionReveal>
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="rw-overline mb-2">Holiday Packages by Mood</p>
                    <h2 className="rw-h2 text-primary-dark">Travel by theme</h2>
                  </div>
                  <Link href="/holiday-packages" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    View all packages
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </div>
              </MotionReveal>

              <div className="rw-snap-rail mt-8 lg:grid lg:grid-cols-5 lg:overflow-visible">
                {holidayThemes.map((theme) => (
                  <Link
                    key={theme.label}
                    href={theme.href}
                    className="group relative block aspect-[3/4] w-[72vw] overflow-hidden rounded-[20px] bg-primary-dark sm:w-[260px] lg:w-auto"
                  >
                    <Image
                      src={theme.image}
                      alt={theme.label}
                      fill
                      sizes="(max-width: 1024px) 70vw, 20vw"
                      className="object-cover transition duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <h3 className="font-serif text-[28px] font-semibold text-white">{theme.label}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#f3eee7]">{theme.caption}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );

      case "experiences":
        return (
          <section key={id} className="rw-section bg-primary-dark text-white">
            <div className="rw-container">
              <div className="rw-gold-rule mb-10" aria-hidden="true" />
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="rw-overline rw-overline-light mb-2">Private Access & Events</p>
                  <h2 className="rw-h2 text-white">Experiences worth remembering</h2>
                </div>
                <Link href="/services/experiences" className="rw-btn rw-btn-gold shrink-0">
                  See all experiences
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </div>

              <div className="rw-snap-rail mt-8 md:grid md:grid-cols-3 md:overflow-visible">
                {experiencesCatalog.slice(0, 3).map((exp) => (
                  <Link
                    key={exp.slug}
                    href={`/services/experiences/${exp.slug}`}
                    className="group flex w-[82vw] flex-col overflow-hidden rounded-[20px] border border-gold/25 bg-white/[0.04] transition hover:border-gold/60 sm:w-[340px] md:w-auto"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={exp.image}
                        alt={exp.title}
                        fill
                        sizes="(max-width: 768px) 82vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-primary-dark/80 px-3 py-1 text-[11px] font-semibold text-[#e4cb93] backdrop-blur-sm">
                        {exp.length} · {exp.place}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-serif text-2xl font-semibold text-white">{exp.title}</h3>
                      <p className="mt-2 mb-4 line-clamp-2 text-sm text-[#e6e0d8]">{exp.summary}</p>
                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="rw-price text-base text-[#e4cb93] whitespace-nowrap">From {formatINR(exp.priceFrom)}</span>
                        <span className="text-xs font-medium text-white whitespace-nowrap group-hover:underline">View details →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );

      case "cruises":
        return (
          <section key={id} className="rw-section bg-canvas">
            <div className="rw-container">
              <div className="relative overflow-hidden rounded-[28px] bg-primary-dark">
                <Image
                  src="https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=2000&q=82"
                  alt="Cruise ship sailing open turquoise waters"
                  fill
                  sizes="100vw"
                  className="object-cover opacity-55"
                />
                <div className="relative z-10 grid gap-8 p-7 md:p-12 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5 text-white">
                    <p className="rw-overline rw-overline-light mb-2">Ocean & River Sailings</p>
                    <h2 className="rw-h2 text-white">Cruises with every port briefed</h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#f3eee7]">
                      Compare cabins, decks, port charges and shore excursions with clear pre-boarding checklists.
                    </p>
                    <Link href="/cruises" className="rw-btn rw-btn-gold mt-6">
                      Explore cruises
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </Link>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                    {cruisesCatalog.slice(0, 4).map((cruise) => (
                      <Link
                        key={cruise.slug}
                        href={`/cruises/${cruise.slug}`}
                        className="rounded-2xl border border-white/20 bg-primary-dark/65 p-4 text-white backdrop-blur-md transition hover:border-gold/70 hover:bg-primary-dark/80"
                      >
                        <p className="text-[11px] font-semibold tracking-wide text-[#e4cb93] uppercase">
                          {cruise.place} · {cruise.length}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                          {cruise.title}
                        </h3>
                        <p className="mt-2 rw-price text-sm text-[#f3eee7]">
                          From {formatINR(cruise.priceFrom)} <span className="text-[11px] opacity-80">(sample)</span>
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case "trust":
        return (
          <section key={id} className="rw-section bg-sand">
            <div className="rw-container">
              <div className="max-w-xl">
                <p className="rw-overline mb-2">Why Book With RoseWood</p>
                <h2 className="rw-h2 text-primary-dark">Calm, transparent travel planning</h2>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    icon: ReceiptText,
                    title: "Upfront taxes & terms",
                    body: "Every sample rate breaks out GST, cancellation cutoff and meal inclusions before checkout.",
                  },
                  {
                    icon: Headset,
                    title: "Single travel desk",
                    body: "One reference (#RWH-XXXX) brings your stay, transfer, tours and visa guidance together.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Hosted payments only",
                    body: "We never ask for or store card numbers in our own forms. Live checkout uses a verified gateway.",
                  },
                  {
                    icon: FileCheck2,
                    title: "Honest visa prep",
                    body: "Structured checklists and six-month validity checks without ever making false approval promises.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-2xl border border-border bg-surface p-6">
                      <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-rose text-primary">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <h3 className="font-sans text-base font-semibold text-primary-dark">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case "recent":
        if (!recent.length) return null;
        return (
          <section key={id} className="rw-section bg-surface border-t border-border/70">
            <div className="rw-container">
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <p className="rw-overline mb-1.5">Pick Up Where You Left Off</p>
                  <h2 className="rw-h2 text-primary-dark">Recently viewed</h2>
                </div>
              </div>
              <div className="rw-snap-rail">
                {recent.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rw-card flex w-[260px] items-center gap-3.5 p-3"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                      <Image src={item.image} alt={item.title} fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-gold-text uppercase">{item.kind}</p>
                      <p className="truncate text-sm font-semibold text-primary-dark">{item.title}</p>
                      <p className="truncate text-xs text-text-muted">{item.place}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );

      case "journal":
        return (
          <section key={id} className="rw-section bg-canvas">
            <div className="rw-container">
              <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="rw-overline mb-2">Travel Journal</p>
                  <h2 className="rw-h2 text-primary-dark">Practical notes before you go</h2>
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {journalGuides.map((guide) => (
                  <Link
                    key={guide.id}
                    href={guide.href}
                    className="rw-card group overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                      <Image
                        src={guide.image}
                        alt={guide.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="rw-card-img object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-gold-text uppercase">
                        <span>{guide.tag}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 text-text-muted font-medium normal-case">
                          <Clock className="h-3 w-3" strokeWidth={1.6} />
                          {guide.readTime}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-primary-dark group-hover:text-primary">
                        {guide.title}
                      </h3>
                      <p className="mt-2 text-sm text-text-muted">{guide.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );

      case "newsletter":
        return (
          <section key={id} className="rw-section bg-surface border-t border-border/70">
            <div className="rw-container grid gap-6 lg:grid-cols-12">
              <div className="rounded-[24px] border border-border bg-sand p-7 md:p-10 lg:col-span-7">
                <p className="rw-overline mb-2">Dispatches from RoseWood</p>
                <h2 className="rw-h2 text-primary-dark">Seasonal notes, never clutter.</h2>
                <p className="mt-2 max-w-md text-sm text-text-muted">
                  Occasional guides on new stays, visa updates and pacing ideas for your next trip.
                </p>
                {newsletterDone ? (
                  <p className="mt-5 inline-flex items-center gap-2 rounded-xl bg-success/10 px-4 py-3 text-sm font-semibold text-success">
                    <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                    Subscribed in preview mode — thank you!
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newsletterEmail.trim()) return;
                      setNewsletterDone(true);
                      toast("Newsletter sign-up saved (preview mode)", "success");
                    }}
                    className="mt-6 flex flex-col gap-3 sm:flex-row"
                  >
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-[52px] flex-1 rounded-[10px] border border-border-input bg-surface px-4 text-base text-text md:text-sm focus:border-primary focus:outline-2 focus:outline-gold-text"
                    />
                    <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg rw-shine shrink-0">
                      Subscribe
                    </button>
                  </form>
                )}
              </div>

              <div className="flex flex-col justify-between rounded-[24px] bg-primary-dark p-7 text-white md:p-10 lg:col-span-5">
                <div>
                  <p className="rw-overline rw-overline-light mb-2">Install Like an App</p>
                  <h3 className="font-serif text-3xl font-semibold text-white">
                    Keep RoseWood on your home screen.
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#e6e0d8]">
                    Configured as a Progressive Web App. On iPhone Safari, tap Share → Add to Home Screen. On Android Chrome, tap Menu → Install app.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 text-xs text-[#e4cb93]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Download className="h-4.5 w-4.5" strokeWidth={1.6} />
                  </span>
                  <span>Fast full-screen browsing · Bottom tab navigation</span>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return <>{homeSections.filter((s) => s.enabled).map((s) => renderSection(s.id))}</>;
}

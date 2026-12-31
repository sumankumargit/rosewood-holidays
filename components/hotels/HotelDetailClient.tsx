"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Maximize2,
  ShieldCheck,
  Star,
  Users,
  X,
} from "lucide-react";
import HotelCard from "@/components/ui/HotelCard";
import type { HotelDetail } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { usePreferences } from "@/lib/preferences";

const SECTION_TABS = [
  { id: "overview", label: "Overview" },
  { id: "rooms", label: "Rooms" },
  { id: "amenities", label: "Amenities" },
  { id: "location", label: "Location" },
  { id: "reviews", label: "Reviews" },
  { id: "policies", label: "Policies" },
];

export default function HotelDetailClient({
  hotel,
  similar,
}: {
  hotel: HotelDetail;
  similar: HotelDetail[];
}) {
  const { isWishlisted, toggleWishlist, trackRecent } = usePreferences();
  const [galleryCat, setGalleryCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("overview");

  const href = `/hotels/${hotel.slug}`;
  const saved = isWishlisted(href);
  const categories = ["All", ...Array.from(new Set(hotel.gallery.map((g) => g.category)))];
  const visibleGallery =
    galleryCat === "All"
      ? hotel.gallery
      : hotel.gallery.filter((g) => g.category === galleryCat);

  const lowestRoom = hotel.rooms[0];
  const baseTax = Math.round((lowestRoom.rate * hotel.gstPercent) / 100);

  useEffect(() => {
    trackRecent({
      slug: hotel.slug,
      href,
      title: hotel.title,
      place: hotel.place,
      image: hotel.image,
      kind: "Hotel",
      price: hotel.pricePerNight,
    });
  }, [hotel.slug, hotel.title, hotel.place, hotel.image, hotel.pricePerNight, href, trackRecent]);

  const jumpTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-canvas pt-[88px] pb-24 lg:pb-16">
      <div className="rw-container">
        {/* Top bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/hotels"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            Back to all hotels
          </Link>
          <button
            type="button"
            onClick={() => toggleWishlist(href, hotel.title)}
            aria-pressed={saved}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 text-xs font-semibold text-primary-dark transition hover:bg-rose"
          >
            <Heart className="h-4 w-4 text-primary" strokeWidth={1.6} fill={saved ? "currentColor" : "none"} />
            {saved ? "Saved to wishlist" : "Save stay"}
          </button>
        </div>

        {/* Title & stars */}
        <header className="mb-6">
          <div className="mb-2 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-0.5" aria-label={`${hotel.stars} stars`}>
              {Array.from({ length: hotel.stars }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" strokeWidth={1.5} />
              ))}
            </span>
            <span className="rounded-full bg-rose px-3 py-0.5 text-xs font-semibold text-primary-dark">
              {hotel.propertyType}
            </span>
            {hotel.badge && (
              <span className="rw-gold-badge rounded-full px-3 py-0.5 text-xs font-semibold">
                {hotel.badge}
              </span>
            )}
            <span className="text-xs font-medium text-text-muted">Sample preview data</span>
          </div>
          <h1 className="rw-h1 text-primary-dark">{hotel.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-text-muted">
            <MapPin className="h-4 w-4 text-gold-text" strokeWidth={1.6} />
            {hotel.locality} · {hotel.place}
          </p>
        </header>

        {/* Category filter + Mosaic Gallery */}
        <div className="mb-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setGalleryCat(cat)}
              className={`h-9 shrink-0 rounded-full border px-3.5 text-xs font-semibold transition ${
                galleryCat === cat
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-surface text-text hover:bg-rose/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-3 overflow-hidden rounded-[24px] md:grid-cols-4 md:grid-rows-2 md:h-[460px]">
          {visibleGallery.slice(0, 5).map((img, i) => (
            <button
              key={`${img.url}-${i}`}
              type="button"
              onClick={() => setLightboxIdx(i)}
              className={`group relative overflow-hidden bg-sand text-left ${
                i === 0 ? "aspect-[16/10] md:col-span-2 md:row-span-2 md:aspect-auto" : "hidden aspect-[16/10] md:block md:aspect-auto"
              }`}
            >
              <Image
                src={img.url}
                alt={img.caption}
                fill
                priority={i === 0}
                sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "25vw"}
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-primary-dark/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                <Maximize2 className="h-3 w-3" strokeWidth={1.6} />
                {img.category}
              </span>
            </button>
          ))}
        </div>

        {/* Sticky Section Tabs */}
        <nav
          aria-label="Property sections"
          className="no-scrollbar sticky top-[64px] z-[60] mt-6 flex gap-1 overflow-x-auto border-b border-border bg-canvas/95 py-2 backdrop-blur-md"
        >
          {SECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => jumpTo(tab.id)}
              className={`h-10 shrink-0 rounded-full px-4 text-xs font-semibold whitespace-nowrap transition ${
                activeTab === tab.id
                  ? "bg-primary text-white"
                  : "text-text-muted hover:bg-sand hover:text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Body + Sticky Price Sidebar */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0 space-y-12">
            {/* Overview */}
            <section id="overview" className="scroll-mt-32 space-y-4">
              <h2 className="rw-h2 text-primary-dark">Overview</h2>
              <p className="rw-prose text-base leading-relaxed text-text-muted">{hotel.summary}</p>
              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-gold-text uppercase">Check-in</p>
                  <p className="mt-1 text-base font-semibold text-primary-dark">{hotel.checkIn}</p>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-gold-text uppercase">Check-out</p>
                  <p className="mt-1 text-base font-semibold text-primary-dark">{hotel.checkOut}</p>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-gold-text uppercase">Cancellation</p>
                  <p className="mt-1 text-sm font-semibold text-success">{hotel.cancellation}</p>
                </div>
              </div>
            </section>

            {/* Rooms */}
            <section id="rooms" className="scroll-mt-32 space-y-4">
              <h2 className="rw-h2 text-primary-dark">Choose your room</h2>
              <div className="space-y-4">
                {hotel.rooms.map((room) => {
                  const roomTax = Math.round((room.rate * hotel.gstPercent) / 100);
                  return (
                    <article
                      key={room.id}
                      className="grid overflow-hidden rounded-[20px] border border-border bg-surface shadow-[var(--shadow-resting)] md:grid-cols-[240px_1fr_200px]"
                    >
                      <div className="relative aspect-[16/10] bg-sand md:aspect-auto">
                        <Image src={room.image} alt={room.name} fill sizes="240px" className="object-cover" />
                      </div>
                      <div className="p-5 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-serif text-2xl font-semibold text-primary-dark">{room.name}</h3>
                          <span className="rounded-full bg-warning/10 px-2.5 py-0.5 text-[11px] font-semibold text-warning">
                            {room.inventory} sample {room.inventory === 1 ? "room" : "rooms"} left
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs text-text-muted">
                          <span className="inline-flex items-center gap-1"><BedDouble className="h-3.5 w-3.5 text-gold-text" strokeWidth={1.6} />{room.bed} bed</span>
                          <span>{room.sizeSqFt} sq ft</span>
                          <span>{room.view}</span>
                          <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5 text-gold-text" strokeWidth={1.6} />Up to {room.maxAdults}A, {room.maxChildren}C</span>
                        </div>
                        <p className="text-xs font-medium text-text">Meal plan: <span className="text-primary-dark">{room.mealPlan}</span></p>
                        <p className="flex items-center gap-1 text-xs font-medium text-success">
                          <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                          {room.cancellation}
                        </p>
                      </div>
                      <div className="flex flex-row items-end justify-between border-t border-border bg-canvas/55 p-5 md:flex-col md:items-end md:justify-between md:border-t-0 md:border-l">
                        <div className="md:text-right">
                          <p className="text-[11px] text-text-muted">Per night (sample)</p>
                          <p className="rw-price text-2xl text-primary-dark">{formatINR(room.rate)}</p>
                          <p className="text-xs text-text-muted tabular-nums">+ {formatINR(roomTax)} GST</p>
                        </div>
                        <Link
                          href={`/book?service=hotels&slug=${encodeURIComponent(hotel.slug)}&room=${encodeURIComponent(room.id)}`}
                          className="rw-btn rw-btn-primary rw-shine mt-3"
                        >
                          Select room
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Amenities */}
            <section id="amenities" className="scroll-mt-32 space-y-5">
              <h2 className="rw-h2 text-primary-dark">Amenities</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <h3 className="mb-3 font-sans text-sm font-semibold text-primary-dark uppercase tracking-wider">In your suite</h3>
                  <ul className="grid grid-cols-2 gap-2.5 text-sm text-text">
                    {hotel.inRoomAmenities.map((a) => (
                      <li key={a} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-text" strokeWidth={1.5} />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <h3 className="mb-3 font-sans text-sm font-semibold text-primary-dark uppercase tracking-wider">On the property</h3>
                  <ul className="grid grid-cols-2 gap-2.5 text-sm text-text">
                    {hotel.onPropertyAmenities.map((a) => (
                      <li key={a} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-text" strokeWidth={1.5} />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Location */}
            <section id="location" className="scroll-mt-32 space-y-4">
              <h2 className="rw-h2 text-primary-dark">Location & nearby distances</h2>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="mb-4 flex items-center gap-1.5 text-sm font-medium text-primary-dark">
                  <MapPin className="h-4 w-4 text-primary" strokeWidth={1.6} />
                  {hotel.locality}, {hotel.place}
                </p>
                <div className="divide-y divide-border">
                  {hotel.distances.map((d) => (
                    <div key={d.label} className="flex items-center justify-between py-3 text-sm">
                      <span className="text-text-muted">{d.label}</span>
                      <span className="font-semibold text-text tabular-nums">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Reviews (Honest empty state — never invent fake reviews!) */}
            <section id="reviews" className="scroll-mt-32 space-y-4">
              <h2 className="rw-h2 text-primary-dark">Guest reviews</h2>
              <div className="rounded-2xl border border-border bg-sand p-6">
                <p className="text-sm font-semibold text-primary-dark">No verified guest reviews published yet.</p>
                <p className="mt-1.5 max-w-xl text-sm text-text-muted">
                  RoseWood Holidays never invents reviews or star ratings. Verified traveller feedback and property replies will appear here automatically after completed bookings.
                </p>
              </div>
            </section>

            {/* Policies */}
            <section id="policies" className="scroll-mt-32 space-y-4">
              <h2 className="rw-h2 text-primary-dark">Property policies</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {hotel.policies.map((pol) => (
                  <div key={pol.title} className="rounded-2xl border border-border bg-surface p-5">
                    <h3 className="font-sans text-sm font-semibold text-primary-dark">{pol.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{pol.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Desktop sticky price box */}
          <aside className="hidden lg:block">
            <div className="sticky top-[132px] rounded-[24px] border border-border bg-surface p-6 shadow-[var(--shadow-raised)] space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold-text uppercase">Sample starting rate</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="rw-price text-3xl text-primary-dark">{formatINR(lowestRoom.rate)}</span>
                  <span className="text-xs text-text-muted">/ night</span>
                </div>
                <p className="mt-0.5 text-xs text-text-muted tabular-nums">
                  + {formatINR(baseTax)} GST ({hotel.gstPercent}%) · Total {formatINR(lowestRoom.rate + baseTax)}
                </p>
              </div>

              <div className="space-y-2 rounded-2xl bg-canvas p-4 text-xs text-text">
                <p className="flex items-center gap-2 font-medium text-success">
                  <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  {hotel.cancellation}
                </p>
                <p className="flex items-center gap-2 text-text-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold-text" strokeWidth={1.6} />
                  Hosted gateway checkout (no card stored)
                </p>
              </div>

              <div className="space-y-2.5">
                <Link
                  href={`/book?service=hotels&slug=${encodeURIComponent(hotel.slug)}&room=${encodeURIComponent(lowestRoom.id)}`}
                  className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full"
                >
                  Continue to booking
                </Link>
                <button
                  type="button"
                  onClick={() => jumpTo("rooms")}
                  className="rw-btn rw-btn-secondary w-full"
                >
                  Compare all rooms
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar hotels */}
        <section className="mt-16 border-t border-border pt-12">
          <p className="rw-overline mb-2">You May Also Like</p>
          <h2 className="rw-h2 mb-6 text-primary-dark">Similar stays</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {similar.slice(0, 3).map((s) => (
              <HotelCard key={s.slug} hotel={s} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile sticky action bar */}
      <div
        className="fixed inset-x-0 bottom-[68px] z-[95] flex items-center justify-between border-t border-border bg-surface/96 px-4 py-3 shadow-[0_-8px_24px_rgb(61_11_24_/_0.08)] backdrop-blur-md lg:hidden"
        style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}
      >
        <div>
          <p className="text-[11px] text-text-muted">From / night (sample)</p>
          <p className="rw-price text-xl text-primary-dark">{formatINR(lowestRoom.rate)}</p>
        </div>
        <button type="button" onClick={() => jumpTo("rooms")} className="rw-btn rw-btn-primary rw-shine">
          Select room
        </button>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[180] flex items-center justify-center bg-primary-dark/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery preview"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery"
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => setLightboxIdx((lightboxIdx + visibleGallery.length - 1) % visibleGallery.length)}
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <div className="relative h-[70svh] w-full max-w-4xl">
            <Image
              src={visibleGallery[lightboxIdx].url}
              alt={visibleGallery[lightboxIdx].caption}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <p className="absolute inset-x-0 -bottom-8 text-center text-sm text-[#e6e0d8]">
              {visibleGallery[lightboxIdx].caption}
            </p>
          </div>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % visibleGallery.length)}
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
      )}
    </div>
  );
}

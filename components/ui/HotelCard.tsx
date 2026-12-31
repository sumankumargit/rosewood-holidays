"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Heart, MapPin, Star } from "lucide-react";
import type { HotelDetail } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { usePreferences } from "@/lib/preferences";

type HotelCardProps = {
  hotel: HotelDetail;
  layout?: "vertical" | "horizontal" | "featured";
  priority?: boolean;
};

export default function HotelCard({ hotel, layout = "vertical", priority = false }: HotelCardProps) {
  const { isWishlisted, toggleWishlist } = usePreferences();
  const [photoIdx, setPhotoIdx] = useState(0);
  const [pop, setPop] = useState(false);

  const href = `/hotels/${hotel.slug}`;
  const saved = isWishlisted(href);
  const photos = hotel.gallery.slice(0, 4);
  const activePhoto = photos[photoIdx]?.url || hotel.image;
  const taxes = Math.round((hotel.pricePerNight * hotel.gstPercent) / 100);
  const amenities = hotel.onPropertyAmenities.slice(0, 3);

  const cycle = (dir: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIdx((p) => (p + dir + photos.length) % photos.length);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPop(true);
    toggleWishlist(href, hotel.title);
    window.setTimeout(() => setPop(false), 350);
  };

  if (layout === "horizontal") {
    return (
      <article className="rw-card group overflow-hidden p-0">
        <div className="grid md:grid-cols-[300px_1fr_210px]">
          <div className="relative aspect-[16/10] overflow-hidden bg-sand md:aspect-auto md:min-h-[220px]">
            <Link href={href} className="block h-full w-full">
              <Image
                src={activePhoto}
                alt={hotel.title}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="rw-card-img object-cover"
                priority={priority}
              />
            </Link>
            {hotel.badge && (
              <span className="rw-gold-badge absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase">
                {hotel.badge}
              </span>
            )}
            <button
              type="button"
              onClick={handleWish}
              aria-label={saved ? `Remove ${hotel.title} from wishlist` : `Save ${hotel.title} to wishlist`}
              aria-pressed={saved}
              className={`absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface/92 text-primary shadow-sm backdrop-blur-sm transition hover:bg-surface ${pop ? "rw-heart-pop" : ""}`}
            >
              <Heart className="h-4.5 w-4.5" strokeWidth={1.6} fill={saved ? "currentColor" : "none"} />
            </button>
            {photos.length > 1 && (
              <div className="absolute inset-x-2 bottom-2 flex items-center justify-between opacity-100 md:opacity-0 md:transition-opacity md:group-hover:opacity-100">
                <button
                  type="button"
                  onClick={(e) => cycle(-1, e)}
                  aria-label="Previous photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-dark/65 text-white backdrop-blur-sm hover:bg-primary-dark"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <div className="flex gap-1">
                  {photos.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${idx === photoIdx ? "w-4 bg-white" : "w-1.5 bg-white/55"}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={(e) => cycle(1, e)}
                  aria-label="Next photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-dark/65 text-white backdrop-blur-sm hover:bg-primary-dark"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-5">
            <div>
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-0.5 text-gold-text" aria-label={`${hotel.stars} star hotel`}>
                  {Array.from({ length: hotel.stars }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={1.5} />
                  ))}
                </span>
                <span className="rounded-full bg-rose px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
                  {hotel.propertyType}
                </span>
                <span className="text-[11px] font-medium text-text-muted">Sample rate</span>
              </div>
              <Link href={href}>
                <h3 className="font-serif text-[26px] leading-tight font-semibold text-primary-dark transition group-hover:text-primary">
                  {hotel.title}
                </h3>
              </Link>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-text-muted">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-text" strokeWidth={1.5} />
                {hotel.locality} · {hotel.distances[0]?.value} from airport
              </p>
              <p className="mt-3 line-clamp-2 text-sm text-text-muted">{hotel.summary}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {amenities.map((a) => (
                <span key={a} className="rounded-full border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-text">
                  {a}
                </span>
              ))}
              <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                {hotel.cancellation}
              </span>
            </div>
          </div>

          <div className="flex flex-row items-end justify-between border-t border-border bg-canvas/55 p-5 md:flex-col md:items-end md:justify-between md:border-t-0 md:border-l">
            <div className="md:text-right">
              <p className="text-[11px] font-medium text-text-muted">Per night (sample)</p>
              <p className="rw-price mt-0.5 text-2xl text-primary-dark">{formatINR(hotel.pricePerNight)}</p>
              <p className="text-xs text-text-muted tabular-nums">
                + {formatINR(taxes)} taxes ({hotel.gstPercent}% GST)
              </p>
            </div>
            <Link href={href} className="rw-btn rw-btn-primary rw-shine mt-3">
              View rooms
            </Link>
          </div>
        </div>
      </article>
    );
  }

  const isFeatured = layout === "featured";

  return (
    <article className="rw-card group flex h-full flex-col overflow-hidden">
      <div className={`relative w-full overflow-hidden bg-sand ${isFeatured ? "aspect-[16/11] lg:aspect-auto lg:flex-1 lg:min-h-[540px]" : "aspect-[4/3]"}`}>
        <Link href={href} className="block h-full w-full">
          <Image
            src={activePhoto}
            alt={hotel.title}
            fill
            sizes={isFeatured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 84vw, 28vw"}
            className="rw-card-img object-cover"
            priority={priority}
          />
        </Link>
        {hotel.badge && (
          <span className="rw-gold-badge absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase">
            {hotel.badge}
          </span>
        )}
        <button
          type="button"
          onClick={handleWish}
          aria-label={saved ? `Remove ${hotel.title} from wishlist` : `Save ${hotel.title} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface/92 text-primary shadow-sm backdrop-blur-sm transition hover:bg-surface ${pop ? "rw-heart-pop" : ""}`}
        >
          <Heart className="h-4.5 w-4.5" strokeWidth={1.6} fill={saved ? "currentColor" : "none"} />
        </button>
        {photos.length > 1 && (
          <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between opacity-95 md:opacity-0 md:transition-opacity md:group-hover:opacity-100">
            <button
              type="button"
              onClick={(e) => cycle(-1, e)}
              aria-label="Previous photo"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-dark/65 text-white backdrop-blur-sm hover:bg-primary-dark"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <div className="flex gap-1">
              {photos.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${idx === photoIdx ? "w-4 bg-white" : "w-1.5 bg-white/60"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={(e) => cycle(1, e)}
              aria-label="Next photo"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-dark/65 text-white backdrop-blur-sm hover:bg-primary-dark"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>

      <div className={`flex flex-col p-5 ${isFeatured ? "flex-none" : "flex-1"}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-0.5" aria-label={`${hotel.stars} star hotel`}>
            {Array.from({ length: hotel.stars }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={1.5} />
            ))}
          </span>
          <span className="text-[11px] font-medium text-text-muted">{hotel.propertyType}</span>
        </div>

        <Link href={href} className="mt-2 block">
          <h3 className={`font-serif font-semibold leading-snug text-primary-dark transition group-hover:text-primary ${isFeatured ? "text-[30px]" : "text-[24px]"}`}>
            {hotel.title}
          </h3>
        </Link>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-text" strokeWidth={1.5} />
          <span className="truncate">{hotel.locality}</span>
        </p>

        {isFeatured && (
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-text-muted">
            {hotel.summary} Handpicked for calm luxury pacing, spacious suites, and clear cancellation terms.
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {amenities.map((a) => (
            <span key={a} className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-text">
              {a}
            </span>
          ))}
        </div>

        <p className="mt-3 mb-4 flex items-center gap-1 text-xs font-medium text-success">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
          <span className="truncate">{hotel.cancellation}</span>
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="rw-price text-xl text-primary-dark">{formatINR(hotel.pricePerNight)}</p>
            <p className="text-[11px] text-text-muted tabular-nums">
              + {formatINR(taxes)} taxes · sample rate
            </p>
          </div>
          <Link href={href} className="rw-btn rw-btn-secondary !min-h-[42px] !px-4 text-xs">
            Select stay
          </Link>
        </div>
      </div>
    </article>
  );
}

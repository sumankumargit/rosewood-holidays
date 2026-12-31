"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { heroSlides } from "@/lib/content";

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const slide = heroSlides[active];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % heroSlides.length);
      setProgressKey((k) => k + 1);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, active]);

  const goTo = (index: number) => {
    const next = (index + heroSlides.length) % heroSlides.length;
    setActive(next);
    setProgressKey((k) => k + 1);
  };

  return (
    <section
      aria-label="Featured journeys"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (delta > 50) goTo(active - 1);
        else if (delta < -50) goTo(active + 1);
        touchStartX.current = null;
      }}
      className="relative isolate flex min-h-[60svh] w-full items-end overflow-hidden bg-primary-dark md:min-h-[76svh]"
    >
      {/* Crossfading slides */}
      {heroSlides.map((item, idx) => {
        const isCurrent = idx === active;
        return (
          <div
            key={item.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 -z-20 transition-opacity duration-700 ease-[var(--ease-luxury)] ${
              isCurrent ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={item.image}
              alt={item.headline}
              fill
              priority={idx === 0}
              sizes="100vw"
              className={`object-cover object-center ${isCurrent && !paused ? "rw-hero-zoom" : ""}`}
            />
          </div>
        );
      })}

      {/* Rich burgundy gradient overlay for crisp legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(61_11_24_/_0.32)_0%,rgb(61_11_24_/_0.18)_38%,rgb(61_11_24_/_0.82)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(61_11_24_/_0.65)_0%,transparent_65%)]"
      />

      <div className="rw-container pt-28 pb-28 md:pb-36 lg:pb-40">
        <div className="max-w-2xl text-white">
          <p className="rw-overline rw-overline-light mb-3">{slide.overline}</p>
          <h1
            key={`title-${active}`}
            className="rw-hero-title rw-fade-enter text-white drop-shadow-[0_2px_18px_rgb(0_0_0_/_0.25)]"
          >
            {slide.headline}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#f3eee7] md:text-lg">
            {slide.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href={slide.ctaHref} className="rw-btn rw-btn-gold rw-btn-lg">
              {slide.ctaLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          </div>
        </div>

        {/* Progress indicators & controls */}
        <div className="mt-10 flex items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous banner"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-primary-dark/35 text-white backdrop-blur-sm transition hover:bg-primary-dark/65"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
            {heroSlides.map((item, idx) => {
              const current = idx === active;
              return (
                <button
                  key={`${item.id}-${current ? progressKey : "idle"}`}
                  type="button"
                  role="tab"
                  aria-selected={current}
                  aria-label={`Go to slide ${idx + 1}: ${item.overline}`}
                  onClick={() => goTo(idx)}
                  className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/35 transition-all md:w-14"
                >
                  {current && (
                    <span
                      className="block h-full origin-left bg-[#e4cb93] transition-transform"
                      style={{ width: "100%" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Next banner"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-primary-dark/35 text-white backdrop-blur-sm transition hover:bg-primary-dark/65"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play banner slideshow" : "Pause banner slideshow"}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-primary-dark/35 text-white backdrop-blur-sm transition hover:bg-primary-dark/65"
          >
            {paused ? <Play className="h-3.5 w-3.5" strokeWidth={1.7} /> : <Pause className="h-3.5 w-3.5" strokeWidth={1.7} />}
          </button>
        </div>
      </div>
    </section>
  );
}

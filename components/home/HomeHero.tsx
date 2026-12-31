"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/lib/content";
import SearchPanel from "@/components/home/SearchPanel";

const DESTINATION_NAMES = ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"];

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const slide = heroSlides[active];
  const headlineParts = slide.headline.split(new RegExp(`(${slide.highlightWord})`, "i"));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % heroSlides.length);
      setProgressKey((k) => k + 1);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [active]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const el = sectionRef.current;
        const img = imageWrapRef.current;
        if (!el || !img) return;
        const y = window.scrollY;
        if (y > window.innerHeight * 1.4) return;
        img.style.transform = `translate3d(0, ${Math.min(y * 0.22, 220)}px, 0) scale(${1 + Math.min(y * 0.00012, 0.08)})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    setActive((index + heroSlides.length) % heroSlides.length);
    setProgressKey((k) => k + 1);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Featured destinations"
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
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-primary-dark"
    >
      {/* Parallax photography layer */}
      <div ref={imageWrapRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 will-change-transform">
        {heroSlides.map((item, idx) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-[var(--ease-luxury)] ${
              idx === active ? "opacity-100" : "opacity-0"
            }`}
          >
            <picture className="absolute inset-0 block">
              <source media="(max-width: 767px)" srcSet={item.mobileImage} />
              <Image
                src={item.image}
                alt=""
                fill
                sizes="100vw"
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "auto"}
                className={`object-cover object-center ${idx === active ? "rw-hero-zoom" : ""}`}
              />
            </picture>
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(26_6_14_/_0.9)_0%,rgb(38_8_20_/_0.62)_34%,rgb(38_8_20_/_0.12)_66%,rgb(38_8_20_/_0.32)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_6_14_/_0.55)_0%,transparent_22%,rgb(26_6_14_/_0.35)_72%,rgb(26_6_14_/_0.92)_100%)]" />
      </div>

      {/* Fine inner frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 z-10 border border-white/12 md:inset-5" />

      <div className="relative z-20 flex flex-1 flex-col">
        <div className="rw-container flex flex-1 flex-col pt-[108px] pb-10 md:pt-[128px] md:pb-14">
          {/* Top meta row */}
          <div className="flex items-center justify-between gap-4 text-[11px] font-semibold tracking-[0.24em] text-white/70 uppercase">
            <span className="animate-[rw-fade-in_800ms_var(--ease-luxury)_both]">Private Travel Atelier · Est. 2014</span>
            <span className="tabular-nums">
              {String(active + 1).padStart(2, "0")} <span className="text-white/35">/ {String(heroSlides.length).padStart(2, "0")}</span>
            </span>
          </div>

          {/* Headline block */}
          <div className="mt-auto max-w-[980px] pt-16 md:pt-24">
            <p key={`o-${active}`} className="rw-rise rw-overline rw-overline-light mb-5">
              {slide.overline}
            </p>
            <h1 key={`h-${active}`} className="rw-hero-title text-balance text-white">
              {headlineParts
                .filter((part) => part.trim().length > 0)
                .map((part, i, arr) => (
                  <span key={i}>
                    {part.trim().toLowerCase() === slide.highlightWord.toLowerCase() ? (
                      <span
                        className="rw-rise rw-italic inline-block text-[#e6c98d]"
                        style={{ animationDelay: `${120 + i * 60}ms` }}
                      >
                        {part.trim()}
                      </span>
                    ) : (
                      <span className="rw-rise inline-block" style={{ animationDelay: `${60 + i * 60}ms` }}>
                        {part.trim()}
                      </span>
                    )}
                    {i < arr.length - 1 ? " " : null}
                  </span>
                ))}
            </h1>

            <div className="mt-7 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-10">
              <p key={`s-${active}`} className="rw-rise max-w-lg text-[15px] leading-relaxed text-[#f3e9de] md:text-base" style={{ animationDelay: "260ms" }}>
                {slide.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3" style={{ animationDelay: "340ms" }}>
                <Link href={slide.ctaHref} className="rw-btn rw-btn-gold rw-btn-lg rw-shine">
                  {slide.ctaLabel}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                </Link>
                <Link href="/contact" className="rw-btn rw-btn-ghost-light rw-btn-lg">
                  Concierge
                </Link>
              </div>
            </div>
          </div>

          {/* Destination index + controls */}
          <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-6 md:flex-row md:items-center md:justify-between">
            <div className="no-scrollbar flex items-center gap-5 overflow-x-auto md:gap-8" role="tablist" aria-label="Destinations">
              {DESTINATION_NAMES.map((name, idx) => {
                const current = idx === active;
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={current}
                    onClick={() => goTo(idx)}
                    className={`group relative flex shrink-0 items-baseline gap-2 pb-2 font-serif text-xl transition-colors md:text-2xl ${
                      current ? "text-white" : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    <span className="font-sans text-[10px] font-bold tracking-widest text-[#e6c98d]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {name}
                    {current && (
                      <span key={progressKey} className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#e6c98d] [animation:rw-line-grow_8s_linear_both]" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Previous destination"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-[#e6c98d] hover:text-[#e6c98d]"
              >
                <ChevronLeft className="h-4.5 w-4.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Next destination"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-[#e6c98d] hover:text-[#e6c98d]"
              >
                <ChevronRight className="h-4.5 w-4.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Overlapping search bar */}
        <div className="rw-container rw-rise" style={{ animationDelay: "480ms" }}>
          <SearchPanel embedded />
        </div>
      </div>
    </section>
  );
}

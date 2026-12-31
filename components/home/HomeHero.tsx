"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { heroSlides } from "@/lib/content";
import SearchPanel from "@/components/home/SearchPanel";

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [design, setDesign] = useState<"cinematic" | "editorial">("cinematic");
  const touchStartX = useRef<number | null>(null);

  const slide = heroSlides[active];
  const headlineWords = slide.headline.split(" ");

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
      data-design={design}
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
      className="rw-home-hero relative isolate flex min-h-[100svh] w-full flex-col overflow-visible bg-primary-dark"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {heroSlides.map((item, idx) => {
          const isCurrent = idx === active;
          return (
            <div
              key={item.id}
              aria-hidden={!isCurrent}
              className={`rw-hero-slide absolute inset-0 transition-opacity duration-700 ease-[var(--ease-luxury)] ${
                isCurrent ? "opacity-100" : "opacity-0"
              }`}
            >
              <picture className="absolute inset-0">
                <source media="(max-width: 767px)" srcSet={item.mobileImage} />
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="100vw"
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  className={`object-cover object-center ${isCurrent && !paused ? "rw-hero-zoom" : ""}`}
                />
              </picture>
              {isCurrent && (
                <div key={progressKey} className="rw-hero-wipe absolute inset-0 bg-primary-dark/35" />
              )}
            </div>
          );
        })}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(34_8_17_/_0.38)_0%,rgb(42_9_19_/_0.06)_28%,rgb(42_9_19_/_0.68)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(42_9_19_/_0.58)_0%,rgb(42_9_19_/_0.1)_78%)]" />
        <div className="rw-hero-glow absolute inset-0 bg-[radial-gradient(ellipse_at_78%_32%,rgb(243_223_166_/_0.2),transparent_38%)]" />
      </div>

      <div className="rw-home-hero-shell relative z-20 flex min-h-[100svh] flex-1 flex-col pt-[72px] md:pt-20">
        <div className="rw-container flex w-full justify-end pt-3 md:pt-4">
          <div
            role="group"
            aria-label="Choose a homepage hero design"
            className="rw-home-hero-selector flex items-center gap-1 rounded-full border border-white/25 bg-primary-dark/40 p-1 text-white shadow-lg backdrop-blur-md"
          >
            <span className="hidden px-2 text-[10px] font-semibold tracking-[0.14em] text-white/75 uppercase sm:inline">
              Compare
            </span>
            <button
              type="button"
              aria-pressed={design === "cinematic"}
              onClick={() => setDesign("cinematic")}
              className={`min-h-9 rounded-full px-3 text-[11px] font-semibold transition-colors ${
                design === "cinematic" ? "bg-white text-primary-dark" : "text-white hover:bg-white/15"
              }`}
            >
              A · Cinematic
            </button>
            <button
              type="button"
              aria-pressed={design === "editorial"}
              onClick={() => setDesign("editorial")}
              className={`min-h-9 rounded-full px-3 text-[11px] font-semibold transition-colors ${
                design === "editorial" ? "bg-white text-primary-dark" : "text-white hover:bg-white/15"
              }`}
            >
              B · Editorial
            </button>
          </div>
        </div>

        <div
          className={`rw-home-hero-content rw-container flex w-full flex-1 flex-col justify-end pt-4 ${
            design === "cinematic" ? "pb-[72px]" : "pb-14"
          } md:py-5`}
        >
          <div
            key={`${design}-${active}`}
            className={`${
              design === "editorial"
                ? "ml-auto w-full max-w-[620px] rounded-[24px] border border-white/70 bg-[#fffaf2]/95 p-4 text-primary-dark shadow-[0_24px_80px_rgb(36_9_19_/_0.3)] backdrop-blur-xl sm:p-6 md:rounded-[30px] md:p-8"
                : "w-full max-w-2xl text-white"
            }`}
          >
            <p className={`rw-overline mb-2.5 ${design === "cinematic" ? "rw-overline-light" : ""}`}>
              {slide.overline}
            </p>
            <h1
              className={`rw-home-hero-heading rw-hero-title ${design === "cinematic" ? "text-white drop-shadow-[0_2px_18px_rgb(0_0_0_/_0.25)]" : "text-primary-dark"}`}
            >
              {headlineWords.map((word, index) => (
                <Fragment key={`${active}-${word}-${index}`}>
                  {index > 0 ? " " : null}
                  <span
                    className={`rw-hero-word ${
                      word.replace(/[.,!?;:]/g, "") === slide.highlightWord
                        ? `rw-hero-highlight ${design === "editorial" ? "rw-hero-highlight-editorial" : ""}`
                        : ""
                    }`}
                    style={{ animationDelay: `${index * 75}ms` }}
                  >
                    {word}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p
              className={`rw-home-hero-subtitle rw-hero-copy-follow mt-2 max-w-xl text-sm leading-relaxed sm:mt-3 sm:text-base md:text-lg ${
                design === "cinematic" ? "text-[#f3eee7]" : "text-[#51434a]"
              }`}
            >
              {slide.subtitle}
            </p>

            <div className="rw-home-hero-cta-row rw-hero-copy-follow mt-4 flex flex-wrap items-center gap-4 sm:mt-5">
              <Link href={slide.ctaHref} className="rw-home-hero-cta rw-btn rw-btn-gold rw-btn-lg rw-shine min-h-11 !px-5 sm:min-h-[52px] sm:!px-7">
                {slide.ctaLabel}
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Link>
            </div>

            <div className="rw-home-hero-controls mt-4 flex items-center gap-2 sm:mt-5">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Previous destination"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                  design === "cinematic"
                    ? "border-white/35 bg-primary-dark/35 text-white hover:bg-primary-dark/65"
                    : "border-primary/20 bg-white/60 text-primary hover:bg-white"
                }`}
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto" role="tablist" aria-label="Choose destination slide">
                {heroSlides.map((item, idx) => {
                  const current = idx === active;
                  return (
                    <button
                      key={`${item.id}-${current ? progressKey : "idle"}`}
                      type="button"
                      role="tab"
                      aria-selected={current}
                      aria-label={`Go to destination ${idx + 1}: ${item.overline}`}
                      onClick={() => goTo(idx)}
                      className={`relative h-8 w-9 shrink-0 overflow-hidden rounded-md border transition-[width,border-color] sm:h-10 sm:w-12 ${
                        current ? "border-[#f3dfa6] sm:w-16" : "border-white/35"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                      <span className="absolute inset-0 bg-primary-dark/25" />
                      <span className="absolute top-0.5 left-1 text-[8px] font-bold text-white drop-shadow">
                        0{idx + 1}
                      </span>
                      <span className="absolute right-1 bottom-1 left-1 h-0.5 overflow-hidden rounded-full bg-white/60">
                        {current && <span className="rw-hero-progress block h-full w-full bg-[#f3dfa6]" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Next destination"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                  design === "cinematic"
                    ? "border-white/35 bg-primary-dark/35 text-white hover:bg-primary-dark/65"
                    : "border-primary/20 bg-white/60 text-primary hover:bg-white"
                }`}
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play destination slideshow" : "Pause destination slideshow"}
                className={`ml-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition sm:ml-1 sm:h-10 sm:w-10 ${
                  design === "cinematic"
                    ? "border-white/35 bg-primary-dark/35 text-white hover:bg-primary-dark/65"
                    : "border-primary/20 bg-white/60 text-primary hover:bg-white"
                }`}
              >
                {paused ? <Play className="h-3.5 w-3.5" strokeWidth={1.7} /> : <Pause className="h-3.5 w-3.5" strokeWidth={1.7} />}
              </button>
            </div>
          </div>
        </div>

        <SearchPanel embedded />
      </div>
    </section>
  );
}

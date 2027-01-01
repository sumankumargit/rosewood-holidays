"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Plane } from "lucide-react";
import { heroSlides } from "@/lib/content";
import SearchPanel from "@/components/home/SearchPanel";

const SHORT_NAMES = ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"];
const SLIDE_MS = 4500;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [tick, setTick] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const activeRef = useRef(0);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const slide = heroSlides[active];
  const words = slide.headline.split(" ");

  const goTo = useCallback((index: number) => {
    const total = heroSlides.length;
    const next = ((index % total) + total) % total;
    if (next === activeRef.current) return;
    setPrev(activeRef.current);
    setActive(next);
    setTick((t) => t + 1);
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setPrev(null), 820);
  }, []);

  // Fast auto-advance, resets whenever the slide changes
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.hidden || prefersReducedMotion()) return;
      goTo(activeRef.current + 1);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [active, goTo]);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  // Layered scroll parallax: photography drifts down, text rises, rail counters it
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const section = sectionRef.current;
        const bg = imageWrapRef.current;
        const content = contentRef.current;
        const rail = railRef.current;
        if (!section || !bg || prefersReducedMotion()) return;
        const y = window.scrollY;
        const span = window.innerHeight * 1.15;
        if (y > span) return;
        const p = y / span;
        bg.style.transform = `translate3d(0, ${p * 130}px, 0) scale(${1 + p * 0.06})`;
        if (content) {
          content.style.transform = `translate3d(0, ${-p * 46}px, 0)`;
          content.style.opacity = `${1 - Math.min(p * 0.9, 0.5)}`;
        }
        if (rail) rail.style.transform = `translate3d(0, ${-p * 96}px, 0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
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
      {/* Photography layer with directional clip-wipe between slides */}
      <div ref={imageWrapRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 will-change-transform">
        {heroSlides.map((item, idx) => (
          <div
            key={item.id}
            className={`rw-hero-slide ${idx === active ? "is-active" : ""} ${idx === prev ? "is-leaving" : ""}`}
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="100vw"
              quality={88}
              priority={idx === 0}
              fetchPriority={idx === 0 ? "high" : "auto"}
              className="object-cover object-center"
            />
          </div>
        ))}
        {/* Neutral ink legibility gradients — photography keeps its true colour */}
        <div className="absolute inset-0 z-20 bg-[linear-gradient(90deg,rgb(4_17_25_/_0.92)_0%,rgb(4_17_25_/_0.7)_30%,rgb(4_17_25_/_0.32)_56%,rgb(4_17_25_/_0.02)_76%)]" />
        <div className="absolute inset-0 z-20 bg-[linear-gradient(180deg,rgb(4_17_25_/_0.62)_0%,transparent_20%,rgb(4_17_25_/_0.34)_52%,rgb(4_17_25_/_0.97)_100%)]" />
        <div className="absolute inset-0 z-20 bg-[linear-gradient(180deg,rgb(4_17_25_/_0.5)_0%,rgb(4_17_25_/_0.3)_35%,rgb(4_17_25_/_0.5)_60%,rgb(4_17_25_/_0.96)_100%)] md:hidden" />
        {tick > 0 && <span key={tick} className="rw-hero-sweep !z-30" />}
      </div>

      {/* Hairline frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 z-20 border border-white/10 md:inset-5" />

      <div className="relative z-30 flex flex-1 flex-col">
        <div ref={contentRef} className="flex flex-1 flex-col will-change-transform">
        <div className="rw-container flex flex-1 flex-col pt-[96px] pb-8 md:pt-[120px] md:pb-10">
          {/* Top meta strip */}
          <div className="flex items-center justify-between gap-4 text-[10.5px] font-semibold tracking-[0.28em] text-white/65 uppercase">
            <span className="inline-flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-glacier" />
              Private travel atelier · Est. 2014
            </span>
            <span className="hidden items-center gap-2 sm:inline-flex">
              Dubai · Maldives · Thailand · Mauritius · Bali
            </span>
          </div>

          {/* Headline + vertical thumbnail rail */}
          <div className="mt-auto grid items-end gap-8 pt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:pt-24">
            <div className="max-w-[900px]">
              <p key={`o-${active}`} className="rw-fade-up rw-overline rw-overline-light mb-6">
                {slide.overline}
              </p>

              <h1 className="rw-hero-title text-balance text-white">
                {words.map((word, i) => {
                  const clean = word.replace(/[^a-zA-Z]/g, "").toLowerCase();
                  const highlight = clean === slide.highlightWord.toLowerCase();
                  return (
                    <span key={`${active}-${i}`} className="rw-mask">
                      <span
                        className={highlight ? "rw-italic text-glacier" : undefined}
                        style={{ animationDelay: `${90 + i * 60}ms` }}
                      >
                        {word}
                      </span>
                      {i < words.length - 1 ? <span className="inline-block w-[0.26em]" aria-hidden="true" /> : null}
                    </span>
                  );
                })}
              </h1>

              <div className="mt-8 grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-10">
                <p
                  key={`s-${active}`}
                  className="rw-fade-up max-w-xl text-[15px] leading-relaxed text-white/85 md:text-[17px]"
                  style={{ animationDelay: "380ms" }}
                >
                  {slide.subtitle}
                </p>
                <div className="rw-fade-up flex flex-wrap items-center gap-3" style={{ animationDelay: "460ms" }}>
                  <Link href={slide.ctaHref} className="rw-btn rw-btn-gold rw-btn-lg rw-shine">
                    {slide.ctaLabel}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                  </Link>
                  <Link href="/contact" className="rw-btn rw-btn-ghost-light rw-btn-lg">
                    Talk to a designer
                  </Link>
                </div>
              </div>
            </div>

            {/* Destination thumbnail rail */}
            <div ref={railRef} className="hidden will-change-transform xl:block">
              <div className="flex flex-col gap-2.5">
                {heroSlides.map((item, idx) => {
                  const current = idx === active;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Show ${SHORT_NAMES[idx]}`}
                      aria-current={current ? "true" : undefined}
                      className={`group relative h-[62px] overflow-hidden rounded-[14px] border transition-all duration-500 ease-[var(--ease-luxury)] ${
                        current
                          ? "w-[196px] border-glacier/80 shadow-[0_18px_40px_-18px_rgb(0_0_0_/_0.65)]"
                          : "w-[128px] border-white/20 opacity-70 hover:w-[168px] hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="200px"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span
                        className={`absolute inset-0 transition ${
                          current
                            ? "bg-[linear-gradient(90deg,rgb(4_17_25_/_0.86),rgb(4_17_25_/_0.3))]"
                            : "bg-[rgb(4_17_25_/_0.55)]"
                        }`}
                      />
                      <span className="absolute inset-y-0 left-0 flex items-center gap-2.5 px-3.5">
                        <span className="font-sans text-[10px] font-semibold tracking-[0.18em] text-glacier">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-[17px] leading-none text-white">{SHORT_NAMES[idx]}</span>
                      </span>
                      {current && (
                        <span key={`r-${tick}`} className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-glacier [animation:rw-line-grow_4.5s_linear_both]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Flight-path timeline */}
          <div className="mt-10 md:mt-12">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold tracking-[0.22em] text-white/55 tabular-nums">
                {String(active + 1).padStart(2, "0")}
              </span>
              <div className="relative h-px flex-1 bg-white/20">
                <span
                  className="absolute inset-y-0 left-0 bg-glacier transition-[width] duration-700 ease-[var(--ease-luxury)]"
                  style={{ width: `${((active + 1) / heroSlides.length) * 100}%` }}
                />
                <span
                  className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-glacier/60 bg-[rgb(4_17_25_/_0.55)] text-glacier backdrop-blur-md transition-[left] duration-700 ease-[var(--ease-luxury)]"
                  style={{ left: `${((active + 1) / heroSlides.length) * 100}%` }}
                  aria-hidden="true"
                >
                  <Plane className="h-4 w-4 rotate-45" strokeWidth={1.5} />
                </span>
              </div>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-white/55 tabular-nums">
                {String(heroSlides.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <div className="no-scrollbar -mx-1 flex items-center gap-6 overflow-x-auto px-1 md:gap-9" role="tablist" aria-label="Destinations">
                {SHORT_NAMES.map((name, idx) => {
                  const current = idx === active;
                  return (
                    <button
                      key={name}
                      type="button"
                      role="tab"
                      aria-selected={current}
                      onClick={() => goTo(idx)}
                      className={`shrink-0 pb-1.5 text-left font-serif text-xl leading-none transition-colors md:text-[26px] ${
                        current ? "text-white" : "text-white/40 hover:text-white/75"
                      }`}
                    >
                      {name}
                      {current && (
                        <span key={`b-${tick}`} className="mt-1.5 block h-[2px] w-full origin-left bg-glacier [animation:rw-line-grow_4.5s_linear_both]" />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="hidden shrink-0 items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => goTo(active - 1)}
                  aria-label="Previous destination"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-glacier hover:text-glacier"
                >
                  <ChevronLeft className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(active + 1)}
                  aria-label="Next destination"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-glacier hover:text-glacier"
                >
                  <ChevronRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Overlapping search dock */}
        <div className="rw-container">
          <SearchPanel embedded />
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Plane } from "lucide-react";
import { heroSlides } from "@/lib/content";
import SearchPanel from "@/components/home/SearchPanel";
import { addScrollEffect, clamp, prefersReducedMotion } from "@/lib/scroll";

const SHORT_NAMES = ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"];
const WORD_POSITIONS = ["50% 74%", "50% 58%", "50% 48%", "50% 68%", "50% 56%"];
const SLIDE_MS = 5600;

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [tick, setTick] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const ghostRef = useRef<HTMLSpanElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const activeRef = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const slide = heroSlides[active];

  const goTo = useCallback((index: number) => {
    const total = heroSlides.length;
    const next = ((index % total) + total) % total;
    if (next === activeRef.current) return;
    setPrev(activeRef.current);
    setActive(next);
    setTick((t) => t + 1);
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setPrev(null), 1200);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.hidden || prefersReducedMotion()) return;
      goTo(activeRef.current + 1);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [goTo]);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  // One shared scroll loop for hero parallax + a rAF-throttled pointer tilt.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    let scrollProgress = 0;
    let pointerFrame = 0;

    const paint = () => {
      const photo = photoRef.current;
      const content = contentRef.current;
      const ghost = ghostRef.current;
      const { x, y } = pointer.current;
      if (photo) {
        const px = x * 14;
        const py = scrollProgress * 140 + y * 10;
        photo.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) scale(${(1 + scrollProgress * 0.07).toFixed(4)})`;
      }
      if (content) {
        content.style.transform = `translate3d(0, ${(-scrollProgress * 44).toFixed(2)}px, 0)`;
        content.style.opacity = `${(1 - Math.min(scrollProgress * 1.1, 0.6)).toFixed(3)}`;
      }
      if (ghost) {
        ghost.style.transform = `translate3d(${(-x * 24).toFixed(2)}px, ${(-y * 18 + scrollProgress * -50).toFixed(2)}px, 0)`;
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      const span = window.innerHeight * 1.1;
      scrollProgress = clamp(y / span, 0, 1);
      paint();
    };

    const removeScroll = addScrollEffect(onScroll);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      const nx = clamp((event.clientX - rect.left) / rect.width, 0, 1) * 2 - 1;
      const ny = clamp((event.clientY - rect.top) / rect.height, 0, 1) * 2 - 1;
      pointer.current = { x: nx, y: ny };
      if (pointerFrame) return;
      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        paint();
      });
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      removeScroll();
      section.removeEventListener("pointermove", onPointerMove);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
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
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-primary-dark text-white"
    >
      {/* Layer 1 — photography, wine-graded to sit inside the palette */}
      <div ref={photoRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 will-change-transform">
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
              quality={85}
              priority={idx === 0}
              fetchPriority={idx === 0 ? "high" : "auto"}
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Obsidian colour grade + legibility gradients */}
        <div className="absolute inset-0 z-20 bg-[linear-gradient(100deg,#141416_0%,rgb(20_20_22/0.9)_22%,rgb(20_20_22/0.6)_44%,rgb(20_20_22/0.18)_68%,rgb(28_25_23/0.4)_100%)]" />
        <div className="absolute inset-0 z-20 bg-[linear-gradient(180deg,rgb(20_20_22/0.68)_0%,transparent_22%,transparent_55%,rgb(20_20_22/0.94)_100%)]" />
        <div className="absolute inset-0 z-20 hidden bg-[radial-gradient(70%_60%_at_82%_38%,rgb(223_194_134/0.14),transparent_62%)] md:block" />
        <div className="absolute inset-0 z-20 bg-[linear-gradient(180deg,rgb(20_20_22/0.6)_0%,rgb(20_20_22/0.36)_38%,rgb(20_20_22/0.7)_66%,rgb(20_20_22/0.97)_100%)] md:hidden" />
        {tick > 0 && <span key={tick} className="rw-hero-sweep !z-30" />}
      </div>

      {/* Hairline gold frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 z-20 border border-gold-light/15 md:inset-5" />

      {/* Giant ghost index numeral */}
      <span
        ref={ghostRef}
        aria-hidden="true"
        className="rw-outline-text pointer-events-none absolute top-[13%] right-[3%] z-20 hidden font-serif text-[clamp(180px,22vw,340px)] leading-none font-medium select-none will-change-transform xl:block"
      >
        0{active + 1}
      </span>

      <div className="relative z-30 flex flex-1 flex-col">
        <div ref={contentRef} className="flex flex-1 flex-col will-change-transform">
          <div className="rw-container flex flex-1 flex-col pt-[92px] pb-5 md:pt-[100px] md:pb-6">
            {/* Top meta strip */}
            <div className="flex items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.3em] text-white/60 uppercase">
              <span className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-light shadow-[0_0_12px_rgb(236_208_147/0.9)]" />
                Private travel atelier · Est. 2014
              </span>
              <span className="hidden items-center gap-2 sm:inline-flex">
                Dubai · Maldives · Thailand · Mauritius · Bali
              </span>
            </div>

            {/* Headline + destination rail */}
            <div className="mt-auto grid items-end gap-10 pt-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 lg:pt-8">
              <div className="max-w-[980px]">
                <p key={`o-${active}`} className="rw-fade-up rw-overline rw-overline-light mb-5 md:mb-7">
                  {slide.overline}
                </p>

                <h1 className="rw-hero-title text-balance text-white">
                  {slide.lines.map((line, lineIndex) => (
                    <span key={`${active}-${lineIndex}`} className="block overflow-hidden pb-[0.09em] -mb-[0.05em]">
                      <span
                        className="block will-change-transform"
                        style={{ animation: "rw-mask-up 950ms var(--ease-luxury) both", animationDelay: `${120 + lineIndex * 95}ms` }}
                      >
                        {line.split(" ").map((word, wordIndex) => {
                          const clean = word.replace(/[^a-zA-Z]/g, "").toLowerCase();
                          const highlight = clean === slide.highlightWord.toLowerCase();
                          return (
                            <span key={wordIndex}>
                              {highlight ? (
                                <span
                                  className="rw-italic rw-photo-word"
                                  style={
                                    {
                                      "--word-image": `url(${slide.image})`,
                                      "--word-pos": WORD_POSITIONS[active] ?? "50% 50%",
                                    } as React.CSSProperties
                                  }
                                >
                                  {word}
                                </span>
                              ) : (
                                word
                              )}
                              {wordIndex < line.split(" ").length - 1 ? " " : ""}
                            </span>
                          );
                        })}
                      </span>
                    </span>
                  ))}
                </h1>

                <div className="mt-6 grid gap-7 md:mt-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-10">
                  <p
                    key={`s-${active}`}
                    className="rw-fade-up max-w-xl text-[15px] leading-relaxed text-white/80 md:text-[16.5px]"
                    style={{ animationDelay: "420ms" }}
                  >
                    {slide.subtitle}
                  </p>
                  <div className="rw-fade-up flex flex-wrap items-center gap-3" style={{ animationDelay: "500ms" }}>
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

              {/* Thumbnail rail */}
              <div className="hidden xl:block">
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
                        className={`group relative h-[62px] overflow-hidden rounded-[14px] border transition-all duration-500 ease-[var(--ease-luxury)] active:scale-95 ${
                          current
                            ? "w-[196px] border-gold-light/80 shadow-[0_18px_40px_-16px_rgb(0_0_0/0.7)]"
                            : "w-[128px] border-white/20 opacity-65 hover:w-[168px] hover:border-gold-light/50 hover:opacity-100"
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
                              ? "bg-[linear-gradient(90deg,rgb(20_20_22/0.85),rgb(20_20_22/0.25))]"
                              : "bg-[rgb(20_20_22/0.5)]"
                          }`}
                        />
                        <span className="absolute inset-y-0 left-0 flex items-center gap-2.5 px-3.5">
                          <span className="font-sans text-[10px] font-bold tracking-[0.18em] text-gold-light">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="font-serif text-[17px] leading-none text-white">{SHORT_NAMES[idx]}</span>
                        </span>
                        {current && (
                          <span
                            key={`r-${tick}`}
                            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gold-light"
                            style={{ animation: `rw-line-grow ${SLIDE_MS}ms linear both` }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Destination tabs + controls */}
            <div className="mt-7 md:mt-8">
              <div className="flex items-end justify-between gap-4">
                {/* frosted concierge strip */}
                <div
                  className="no-scrollbar -mx-1 flex items-center gap-5 overflow-x-auto px-1 md:gap-9"
                  role="tablist"
                  aria-label="Destinations"
                >
                  {SHORT_NAMES.map((name, idx) => {
                    const current = idx === active;
                    return (
                      <button
                        key={name}
                        type="button"
                        role="tab"
                        aria-selected={current}
                        onClick={() => goTo(idx)}
                        className={`group relative shrink-0 rounded-2xl px-3 pb-2 pt-1.5 text-left font-serif text-xl leading-none backdrop-blur-xl transition-colors duration-300 active:scale-95 md:text-[27px] ${
                          current
                            ? "border border-white/25 bg-white/15 text-white"
                            : "border border-transparent text-white/60 hover:border-white/15 hover:bg-white/10 hover:text-white/90"
                        }`}
                      >
                        <span className="mr-2 align-super font-sans text-[9px] font-bold tracking-[0.18em] text-gold-light/70">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {name}
                        <span
                          className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gold-light transition-transform duration-500 ${
                            current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <div className="hidden shrink-0 items-center gap-2 sm:flex">
                  <span className="mr-2 font-serif text-[15px] text-white/60 tabular-nums">
                    {String(active + 1).padStart(2, "0")}
                    <span className="mx-1 text-white/30">/</span>
                    {String(heroSlides.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => goTo(active - 1)}
                    aria-label="Previous destination"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition duration-300 hover:border-gold-light hover:bg-gold-light hover:text-primary-dark active:scale-90"
                  >
                    <ChevronLeft className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(active + 1)}
                    aria-label="Next destination"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition duration-300 hover:border-gold-light hover:bg-gold-light hover:text-primary-dark active:scale-90"
                  >
                    <ChevronRight className="h-[18px] w-[18px]" strokeWidth={1.6} />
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

      {/* Rotating gold seal */}
      <div aria-hidden="true" className="pointer-events-none absolute top-[15%] right-[5%] z-40 hidden xl:block">
        <div className="relative h-[126px] w-[126px]">
          <svg viewBox="0 0 120 120" className="rw-seal h-full w-full">
            <defs>
              <path id="rw-seal-path" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
            </defs>
            <text className="fill-gold-light font-sans text-[7.6px] font-semibold uppercase" style={{ letterSpacing: "0.12em" }}>
              <textPath href="#rw-seal-path" startOffset="0" textLength="282" lengthAdjust="spacing">
                Rosewood Holidays · Private travel atelier · Est 2014 ·
              </textPath>
            </text>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-light/40 bg-primary-dark/40 text-gold-light backdrop-blur-sm">
              <Plane className="h-4 w-4 rotate-45" strokeWidth={1.5} />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

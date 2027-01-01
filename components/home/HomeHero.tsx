"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { heroSlides } from "@/lib/content";
import SearchPanel from "@/components/home/SearchPanel";
import { addScrollEffect, clamp, prefersReducedMotion } from "@/lib/scroll";
import { usePreferences } from "@/lib/preferences";

const SHORT_NAMES = ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"];
const PLACES = ["Dubai", "Malé Atoll", "Phuket", "Le Morne", "Ubud"];
const ZONES = ["Asia/Dubai", "Indian/Maldives", "Asia/Bangkok", "Indian/Mauritius", "Asia/Makassar"];
const SLIDE_MS = 5000;
const LEAVE_MS = 620;

function localTime(zone: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(new Date());
  } catch {
    return "";
  }
}

export default function HomeHero() {
  const { t } = usePreferences();
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const [clock, setClock] = useState("");

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const signatureRef = useRef<HTMLSpanElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const activeRef = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const update = () => setClock(localTime(ZONES[active]));
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, [active]);

  const goTo = useCallback((index: number) => {
    const total = heroSlides.length;
    const next = ((index % total) + total) % total;
    if (next === activeRef.current) return;
    setPrev(activeRef.current);
    setActive(next);
    setTick((value) => value + 1);
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setPrev(null), LEAVE_MS);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      if (document.hidden || prefersReducedMotion()) return;
      goTo(activeRef.current + 1);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [goTo, paused]);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  // Light scroll parallax: the print drifts, the signature word drifts the other way.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    let progress = 0;
    let tiltFrame = 0;

    const paintTilt = () => {
      const tilt = tiltRef.current;
      if (tilt) {
        const { x, y } = pointer.current;
        tilt.style.transform = `perspective(1400px) rotateY(${(x * 2.2).toFixed(2)}deg) rotateX(${(-y * 1.6).toFixed(2)}deg)`;
      }
    };

    const paint = () => {
      const stage = stageRef.current;
      const signature = signatureRef.current;
      if (stage) stage.style.transform = `translate3d(0, ${(-progress * 60).toFixed(2)}px, 0)`;
      if (signature) signature.style.transform = `translate3d(0, ${(progress * 38).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      progress = clamp(window.scrollY / (window.innerHeight * 0.9), 0, 1);
      paint();
    };

    const removeScroll = addScrollEffect(onScroll);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      pointer.current = {
        x: clamp((event.clientX - rect.left) / rect.width, 0, 1) * 2 - 1,
        y: clamp((event.clientY - rect.top) / rect.height, 0, 1) * 2 - 1,
      };
      if (tiltFrame) return;
      tiltFrame = window.requestAnimationFrame(() => {
        tiltFrame = 0;
        paintTilt();
      });
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      removeScroll();
      section.removeEventListener("pointermove", onPointerMove);
      if (tiltFrame) window.cancelAnimationFrame(tiltFrame);
    };
  }, []);

  const slide = heroSlides[active];

  const stage = (
    <div
      ref={tiltRef}
      className="relative aspect-[4/5] w-full max-h-[56svh] sm:aspect-[5/4] sm:max-h-none lg:aspect-auto lg:h-[min(61vh,570px)] lg:max-h-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Offset blush sheet behind the print */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-5 rotate-[2.2deg] rounded-[30px] bg-rose shadow-[0_30px_70px_-50px_rgb(43_10_21/0.5)] transition-transform duration-700 ease-[var(--ease-luxury)] sm:translate-x-6 sm:translate-y-6"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-2 -translate-y-2 -rotate-[1.4deg] rounded-[30px] border border-gold/45"
      />

      <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-sand shadow-[0_50px_110px_-52px_rgb(43_10_21/0.62)]">
        {heroSlides.map((item, idx) => {
          if (idx !== active && idx !== prev) return null;
          const isActive = idx === active;
          return (
            <div
              key={`${item.id}-${isActive ? tick : "out"}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 overflow-hidden ${isActive ? "rw-print-in" : "rw-print-out"}`}
            >
              <Image
                src={item.image}
                alt={
                  isActive
                    ? `${SHORT_NAMES[idx]} — ${item.headline}`
                    : ""
                }
                fill
                sizes="(max-width: 1023px) 92vw, 54vw"
                quality={88}
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "auto"}
                className="object-cover object-center"
              />
            </div>
          );
        })}

        {/* A wipe of ivory crosses the print on every change */}
        {tick > 0 && <span key={tick} aria-hidden="true" className="rw-wipe" />}

        {/* Destination caption chip — sits on the photo, no colour wash */}
        <div className="absolute top-4 left-4 z-30 sm:top-5 sm:left-5">
          <span className="rw-glass-light inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-primary-dark uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-ruby" />
            {PLACES[active]}
            {clock && (
              <>
                <span className="text-gold-text">·</span>
                <span className="inline-flex items-center gap-1 tracking-[0.08em] text-gold-text">
                  <Clock className="h-3 w-3" strokeWidth={1.8} />
                  {clock}
                </span>
              </>
            )}
          </span>
        </div>

        {/* Prev / next sit on the print edge */}
        <div className="absolute right-4 bottom-4 z-30 flex items-center gap-2 sm:right-5 sm:bottom-5">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label={t("hero.prev")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/15 bg-canvas/90 text-primary backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-primary hover:text-canvas active:scale-95"
          >
            <ChevronLeft className="h-[18px] w-[18px] rtl:-scale-x-100" strokeWidth={1.7} />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label={t("hero.next")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/15 bg-canvas/90 text-primary backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-primary hover:text-canvas active:scale-95"
          >
            <ChevronRight className="h-[18px] w-[18px] rtl:-scale-x-100" strokeWidth={1.7} />
          </button>
        </div>
      </div>

      {/* Signature italic destination name, breaking the frame */}
      <span
        ref={signatureRef}
        aria-hidden="true"
        className="rw-signature pointer-events-none absolute -bottom-[0.34em] left-[4%] lg:-bottom-[0.42em] z-40 block text-[clamp(56px,7.6vw,112px)] select-none"
      >
        <span key={active} className="rw-fade-up inline-block">
          {SHORT_NAMES[active]}
        </span>
      </span>
    </div>
  );

  const destinationRail = (
    <div
      className="no-scrollbar -mx-1 flex items-end gap-6 overflow-x-auto px-1 lg:flex-col lg:items-stretch lg:gap-0 lg:overflow-visible"
      role="tablist"
      aria-label={t("hero.label")}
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
            className={`group relative shrink-0 pb-3 text-left transition-colors duration-300 active:scale-[0.97] lg:flex lg:items-center lg:gap-4 lg:py-[7px] ${
              current ? "text-primary" : "text-text-muted hover:text-primary"
            }`}
          >
            <span
              className={`font-sans text-[10px] font-semibold tracking-[0.2em] tabular-nums transition-colors ${
                current ? "text-gold-text" : "text-text-muted/70"
              }`}
            >
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span
              dir="ltr"
              className={`mr-3 font-serif text-[22px] leading-none transition-all duration-500 ease-[var(--ease-luxury)] sm:text-[26px] lg:text-[27px] ${
                current ? "lg:translate-x-1.5" : "lg:group-hover:translate-x-1"
              } ${current ? "italic" : ""}`}
            >
              {name}
            </span>
            <span
              aria-hidden="true"
              className={`relative hidden h-[2px] w-12 overflow-hidden rounded-full bg-border transition-opacity duration-500 lg:block ${
                current ? "opacity-100" : "opacity-0 group-hover:opacity-60"
              }`}
            >
              {current && (
                <span
                  key={`p-${tick}`}
                  className="absolute inset-0 origin-left bg-ruby"
                  style={{ animation: `rw-line-grow ${SLIDE_MS}ms linear both` }}
                />
              )}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Featured destinations"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        const rtl = document.documentElement.dir === "rtl";
        const step = event.key === "ArrowRight" ? (rtl ? -1 : 1) : rtl ? 1 : -1;
        event.preventDefault();
        goTo(active + step);
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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
      className="relative isolate overflow-hidden bg-canvas pt-[78px] md:pt-[86px]"
    >
      {/* Warm blush bloom, kept well away from the photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_8%_8%,rgb(247_234_233/1),transparent_70%),radial-gradient(45%_45%_at_96%_88%,rgb(243_231_229/0.9),transparent_72%)]"
      />

      <div className="rw-container">
        <div className="grid grid-cols-1 items-center gap-8 pb-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:pb-12">
          {/* Copy column */}
          <div className="order-2 flex flex-col lg:order-1">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <span className="inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.24em] text-text-muted uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-ruby" />
                {t("hero.eyebrow")}
              </span>
              <span dir="ltr" className="font-serif text-[15px] leading-none text-primary tabular-nums">
                <span key={`n-${tick}`} className="rw-digit-in inline-block">
                  {String(active + 1).padStart(2, "0")}
                </span>
                <span className="mx-1.5 text-gold/80">/</span>
                <span className="text-text-muted">{String(heroSlides.length).padStart(2, "0")}</span>
              </span>
            </div>

            <p key={`o-${active}`} dir="ltr" className="rw-fade-up rw-overline mt-7">
              {slide.overline}
            </p>

            <h1 dir="ltr" className="rw-hero-title mt-2.5 max-w-[13ch] text-balance text-primary-dark">
              {slide.lines.map((line, lineIndex) => (
                <span key={`${active}-${lineIndex}`} className="block overflow-hidden pb-[0.08em] -mb-[0.04em]">
                  <span
                    className="block will-change-transform"
                    style={{ animation: "rw-mask-up 680ms var(--ease-luxury) both", animationDelay: `${60 + lineIndex * 70}ms` }}
                  >
                    {line.split(" ").map((word, wordIndex) => {
                      const clean = word.replace(/[^a-zA-Z]/g, "").toLowerCase();
                      const highlight = clean === slide.highlightWord.toLowerCase();
                      return (
                        <span key={wordIndex}>
                          {highlight ? <span className="rw-italic rw-rose-text">{word}</span> : word}
                          {wordIndex < line.split(" ").length - 1 ? " " : ""}
                        </span>
                      );
                    })}
                  </span>
                </span>
              ))}
            </h1>

            <p
              key={`s-${active}`}
              dir="ltr"
              className="rw-fade-up mt-5 max-w-xl text-[15px] leading-relaxed text-text-muted md:text-[15.5px]"
              style={{ animationDelay: "220ms" }}
            >
              {slide.subtitle}
            </p>

            <div
              key={`c-${active}`}
              dir="ltr" className="rw-fade-up mt-6 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "300ms" }}
            >
              <Link href={slide.ctaHref} className="rw-btn rw-btn-primary rw-btn-lg rw-shine">
                {slide.ctaLabel}
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.8} />
              </Link>
              <Link href="/contact" className="rw-btn rw-btn-secondary rw-btn-lg">
                {t("cta.designer")}
              </Link>
            </div>

            <div className="mt-14 hidden lg:block">{destinationRail}</div>
          </div>

          {/* Stage */}
          <div className="relative order-1 lg:order-2 lg:pl-6">
            <div ref={stageRef} className="will-change-transform">
              {stage}
            </div>
          </div>

          {/* Mobile rail sits under both columns */}
          <div className="order-3 -mt-1 lg:hidden">{destinationRail}</div>
        </div>
      </div>

      <div className="rw-container relative z-20 pt-1 pb-0">
        <SearchPanel embedded />
      </div>
    </section>
  );
}

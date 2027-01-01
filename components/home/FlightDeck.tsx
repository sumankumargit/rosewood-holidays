"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { addScrollEffect, clamp, lerp, prefersReducedMotion } from "@/lib/scroll";

type FlyingCard = {
  src: string;
  label: string;
  left: string;
  top: string;
  width: string;
  dx: number;
  dy: number;
  rot: number;
};

const CARDS: FlyingCard[] = [
  { src: "/images/hero/hero-uae.webp", label: "Dubai", left: "2%", top: "12%", width: "clamp(140px, 17vw, 250px)", dx: 660, dy: -130, rot: -10 },
  { src: "/images/hero/hero-maldives.webp", label: "Maldives", left: "78%", top: "8%", width: "clamp(150px, 19vw, 280px)", dx: -720, dy: 160, rot: 8 },
  { src: "/images/hero/hero-thailand.webp", label: "Phang Nga Bay", left: "66%", top: "64%", width: "clamp(170px, 22vw, 320px)", dx: -680, dy: -180, rot: -6 },
  { src: "/images/hero/hero-mauritius.webp", label: "Mauritius", left: "0%", top: "60%", width: "clamp(150px, 19vw, 270px)", dx: 680, dy: 160, rot: 9 },
  { src: "/images/hero/hero-indonesia.webp", label: "Bali", left: "84%", top: "40%", width: "clamp(120px, 13vw, 200px)", dx: -820, dy: -50, rot: 10 },
  { src: "/images/hero/cruise-yacht.webp", label: "Superyacht", left: "-4%", top: "36%", width: "clamp(130px, 15vw, 230px)", dx: 840, dy: 60, rot: -9 },
];

export default function FlightDeck() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    let visible = true;

    const apply = () => {
      if (!visible) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const travel = rect.height - vh;
      if (travel <= 0) return;
      const progress = clamp(-rect.top / travel, 0, 1);

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const spec = CARDS[index];
        const tx = lerp(-spec.dx, spec.dx, progress);
        const ty = lerp(-spec.dy, spec.dy, progress);
        const rot = lerp(-spec.rot, spec.rot, progress);
        const sc = lerp(0.94, 1.06, progress);
        card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      });

      if (textRef.current) {
        const ty = lerp(70, -40, progress);
        const sc = lerp(0.94, 1.02, clamp(progress * 1.6, 0, 1));
        const fade = clamp(progress * 2.4 + 0.35, 0, 1);
        textRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        textRef.current.style.opacity = fade.toFixed(2);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) apply();
      },
      { rootMargin: "25% 0px" }
    );
    observer.observe(section);

    const remove = addScrollEffect(apply);
    return () => {
      remove();
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} aria-label="Destinations in motion" className="relative h-[210vh] bg-primary-dark max-md:h-[170vh]">
      <div className="rw-ink-section relative sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Flying photography */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {CARDS.map((card, index) => (
            <div
              key={card.src}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className="absolute overflow-hidden rounded-[22px] border border-gold-light/25 shadow-[0_40px_90px_-40px_rgb(0_0_0_/_0.8)] will-change-transform"
              style={{ left: card.left, top: card.top, width: card.width }}
            >
              <div className="relative aspect-[4/3] w-full">
                <Image src={card.src} alt="" fill sizes="(max-width: 768px) 40vw, 22vw" className="object-cover" />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-canvas/95 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-primary uppercase backdrop-blur">
                  {card.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Soft focus veil behind the statement */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_42%_at_50%_50%,rgb(43_10_21_/_0.96)_0%,rgb(43_10_21_/_0.86)_44%,rgb(43_10_21_/_0.4)_68%,transparent_88%)]"
        />

        <div ref={textRef} dir="ltr" className="rw-container relative z-10 text-center will-change-transform">
          <p className="rw-overline rw-overline-light mb-6 justify-center">In constant motion</p>
          <h2 className="rw-hero-title mx-auto max-w-[15ch] text-balance text-white">
            Say yes to <span className="rw-italic rw-gold-text">somewhere new.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-lg text-[15px] leading-relaxed text-white/80 md:text-base">
            Five destinations, one desk. Stays, flights on request, transfers and experiences arranged around the way you
            actually like to travel.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/holiday-packages" className="rw-btn rw-btn-gold rw-btn-lg rw-shine">
              Browse holidays
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
            <Link href="/services" className="rw-btn rw-btn-ghost-light rw-btn-lg">
              Explore all services
            </Link>
          </div>
        </div>

        <span className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[10px] font-semibold tracking-[0.3em] text-gold-light/60 uppercase md:block">
          Keep scrolling
        </span>
      </div>
    </section>
  );
}

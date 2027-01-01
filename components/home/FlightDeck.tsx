"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

type FlyingCard = {
  src: string;
  label: string;
  left: string;
  top: string;
  width: string;
  dx: number;
  dy: number;
  rot: number;
  depth: number;
};

const CARDS: FlyingCard[] = [
  { src: "/images/hero/hero-uae.webp", label: "Dubai", left: "2%", top: "12%", width: "clamp(140px, 17vw, 250px)", dx: 660, dy: -130, rot: -10, depth: 0 },
  { src: "/images/hero/hero-maldives.webp", label: "Maldives", left: "78%", top: "8%", width: "clamp(150px, 19vw, 280px)", dx: -720, dy: 160, rot: 8, depth: 0 },
  { src: "/images/hero/hero-thailand.webp", label: "Phang Nga Bay", left: "66%", top: "64%", width: "clamp(170px, 22vw, 320px)", dx: -680, dy: -180, rot: -6, depth: 0 },
  { src: "/images/hero/hero-mauritius.webp", label: "Mauritius", left: "0%", top: "60%", width: "clamp(150px, 19vw, 270px)", dx: 680, dy: 160, rot: 9, depth: 0 },
  { src: "/images/hero/hero-indonesia.webp", label: "Bali", left: "84%", top: "40%", width: "clamp(120px, 13vw, 200px)", dx: -820, dy: -50, rot: 10, depth: 0 },
  { src: "/images/hero/cruise-yacht.webp", label: "Superyacht", left: "-4%", top: "36%", width: "clamp(130px, 15vw, 230px)", dx: 840, dy: 60, rot: -9, depth: 0 },
];

export default function FlightDeck() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".rw-fd-card");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card) => {
        const dx = Number(card.dataset.dx ?? 0);
        const dy = Number(card.dataset.dy ?? 0);
        const rot = Number(card.dataset.rot ?? 0);
        tl.fromTo(
          card,
          { x: -dx, y: -dy, rotate: -rot, scale: 0.94 },
          { x: dx, y: dy, rotate: rot, scale: 1.06, duration: 1 },
          0
        );
      });

      if (textRef.current) {
        tl.fromTo(
          textRef.current,
          { y: 70, scale: 0.94, opacity: 0.35 },
          { y: -40, scale: 1.02, opacity: 1, duration: 0.6 },
          0.05
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-label="Destinations in motion" className="relative h-[210vh] bg-primary-dark max-md:h-[170vh]">
      <div className="rw-ink-section relative sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Flying photography */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {CARDS.map((card) => (
            <div
              key={card.src}
              className="rw-fd-card absolute overflow-hidden rounded-[22px] border border-white/15 shadow-[0_40px_90px_-40px_rgb(0_0_0_/_0.8)] will-change-transform"
              data-dx={card.dx}
              data-dy={card.dy}
              data-rot={card.rot}
              style={{ left: card.left, top: card.top, width: card.width }}
            >
              <div className="relative aspect-[4/3] w-full">
                <Image src={card.src} alt="" fill sizes="(max-width: 768px) 40vw, 22vw" className="object-cover" />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_17_25_/_0.05),rgb(4_17_25_/_0.55))]" />
                <span className="absolute bottom-2.5 left-3 font-serif text-[15px] text-white/90">{card.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Soft focus veil behind the statement */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_44%_at_50%_50%,rgb(4_17_25_/_0.96)_0%,rgb(4_17_25_/_0.86)_42%,rgb(4_17_25_/_0.4)_66%,transparent_88%)]"
        />

        <div ref={textRef} className="rw-container relative z-10 text-center will-change-transform">
          <p className="rw-overline rw-overline-light mb-6 justify-center">In constant motion</p>
          <h2 className="rw-hero-title mx-auto max-w-[15ch] text-balance text-white">
            Say yes to <span className="rw-italic text-glacier">somewhere new.</span>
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

        <span className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[10px] font-semibold tracking-[0.3em] text-white/45 uppercase md:block">
          Keep scrolling
        </span>
      </div>
    </section>
  );
}

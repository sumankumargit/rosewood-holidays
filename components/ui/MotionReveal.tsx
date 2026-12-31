"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type MotionRevealProps = {
  children: React.ReactNode;
  className?: string;
  staggerSelector?: string;
  delay?: number;
  variant?: "rise" | "stagger-left" | "image-up" | "parallax" | "line";
};

export default function MotionReveal({
  children,
  className = "",
  staggerSelector,
  delay = 0,
  variant = "rise",
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const targets = staggerSelector
        ? Array.from(el.querySelectorAll<HTMLElement>(staggerSelector))
        : [el];

      if (variant === "line") {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            delay,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        );
        return;
      }

      if (variant === "parallax" && staggerSelector && window.matchMedia("(min-width: 1024px)").matches) {
        targets.forEach((target, index) => {
          const distance = Number(target.dataset.parallaxSpeed ?? (index % 2 === 0 ? -14 : 18));
          gsap.to(target, {
            y: distance,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          });
        });
        return;
      }

      const from = variant === "image-up"
        ? { yPercent: 14 }
        : variant === "stagger-left"
          ? { x: 28, y: 10, opacity: 0.01 }
          : { y: 24, opacity: 0.01 };

      if (targets.length) {
        gsap.fromTo(
          targets,
          from,
          {
            x: 0,
            y: 0,
            yPercent: 0,
            opacity: 1,
            duration: variant === "image-up" ? 0.85 : 0.6,
            stagger: staggerSelector ? 0.075 : 0,
            delay,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [staggerSelector, delay, variant]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

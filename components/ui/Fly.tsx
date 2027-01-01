"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type FlyProps = {
  children: React.ReactNode;
  className?: string;
  /** Total horizontal travel in px as the element crosses the viewport. */
  x?: number;
  /** Total vertical travel in px as the element crosses the viewport. */
  y?: number;
  rotate?: number;
  scale?: number;
  scrub?: number;
};

export default function Fly({ children, className, x = 0, y = 0, rotate = 0, scale = 0, scrub = 0.6 }: FlyProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 767px)").matches && Math.abs(x) > 0) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { x: -x / 2, y: y / 2, rotate: -rotate / 2, scale: 1 + scale / 2 },
        {
          x: x / 2,
          y: -y / 2,
          rotate: rotate / 2,
          scale: 1 - scale / 2,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [x, y, rotate, scale, scrub]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

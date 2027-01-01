"use client";

import { useEffect, useRef } from "react";
import { addScrollEffect, clamp, lerp, prefersReducedMotion } from "@/lib/scroll";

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

export default function Fly({ children, className, x = 0, y = 0, rotate = 0, scale = 0 }: FlyProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(max-width: 767px)").matches && Math.abs(x) > 0) return;

    let visible = true;
    let appliedY = 0;

    const apply = () => {
      if (!visible) return;
      const rect = el.getBoundingClientRect();
      // Subtract our own vertical offset to measure the untransformed layout position.
      const top = rect.top - appliedY;
      const viewport = window.innerHeight;
      const progress = clamp((viewport - top) / (viewport + rect.height), 0, 1);
      const tx = lerp(-x / 2, x / 2, progress);
      const ty = lerp(y / 2, -y / 2, progress);
      const tr = lerp(-rotate / 2, rotate / 2, progress);
      const ts = lerp(1 + scale / 2, 1 - scale / 2, progress);
      appliedY = ty;
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${tr.toFixed(2)}deg) scale(${ts.toFixed(3)})`;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) apply();
      },
      { rootMargin: "15% 0px" }
    );
    observer.observe(el);

    const remove = addScrollEffect(apply);
    return () => {
      remove();
      observer.disconnect();
      el.style.transform = "";
    };
  }, [x, y, rotate, scale]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

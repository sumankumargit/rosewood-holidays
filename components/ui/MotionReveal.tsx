"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

type MotionRevealProps = {
  children: React.ReactNode;
  className?: string;
  staggerSelector?: string;
  delay?: number;
  variant?: "rise" | "stagger-left" | "image-up" | "parallax" | "line" | "fade";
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
    const root = ref.current;
    if (!root) return;

    const targets = staggerSelector
      ? Array.from(root.querySelectorAll<HTMLElement>(staggerSelector))
      : [root];
    if (!targets.length) return;

    if (staggerSelector) {
      targets.forEach((target, index) => {
        target.classList.add("rw-reveal");
        target.style.setProperty("--reveal-delay", `${Math.round(delay * 1000 + index * 90)}ms`);
      });
    } else {
      root.style.setProperty("--reveal-delay", `${Math.round(delay * 1000)}ms`);
    }

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        targets.forEach((target) => target.classList.add("is-in"));
        observer.disconnect();
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [staggerSelector, delay]);

  const variantAttr = variant === "rise" || variant === "parallax" ? undefined : variant;

  return (
    <div
      ref={ref}
      className={`${staggerSelector ? "" : "rw-reveal"} ${className}`}
      data-variant={variantAttr}
    >
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type MotionRevealProps = {
  children: React.ReactNode;
  className?: string;
  staggerSelector?: string;
  delay?: number;
};

export default function MotionReveal({
  children,
  className = "",
  staggerSelector,
  delay = 0,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (staggerSelector) {
        const targets = el.querySelectorAll(staggerSelector);
        if (targets.length) {
          gsap.fromTo(
            targets,
            { y: 20, opacity: 0.01 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.07,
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
          return;
        }
      }

      gsap.fromTo(
        el,
        { y: 24, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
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
    }, ref);

    return () => ctx.revert();
  }, [staggerSelector, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

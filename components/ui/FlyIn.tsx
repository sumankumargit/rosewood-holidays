"use client";

import { motion, type Variants } from "framer-motion";
import { useRef } from "react";

export const LUX_EASE = [0.22, 1, 0.36, 1] as const;

type Direction = "left" | "right" | "up" | "down" | "scale" | "fade";

const offsets: Record<Direction, { x?: number; y?: number; scale?: number }> = {
  left: { x: -40, y: 50 },
  right: { x: 40, y: 50 },
  up: { y: 50 },
  down: { y: -40 },
  scale: { y: 24, scale: 0.94 },
  fade: {},
};

type FlyInProps = {
  children: React.ReactNode;
  className?: string;
  /** Direction the element flies in from. */
  from?: Direction;
  delay?: number;
  duration?: number;
  /** When provided, children fly in as a staggered group. */
  stagger?: number;
  as?: "div" | "section" | "li" | "span";
};

export default function FlyIn({
  children,
  className,
  from = "up",
  delay = 0,
  duration = 0.9,
  stagger,
}: FlyInProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const offset = offsets[from];

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger ?? 0.09, delayChildren: delay } },
  };

  const item: Variants = {
    hidden: { opacity: 0, x: offset.x ?? 0, y: offset.y ?? 0, scale: offset.scale ?? 1 },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration, ease: LUX_EASE, delay },
    },
  };

  if (stagger) {
    return (
      <motion.div
        ref={ref}
        className={className}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      >
        {Array.isArray(children)
          ? children.map((child, i) => (
              <motion.div key={i} variants={item}>
                {child}
              </motion.div>
            ))
          : children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={item}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </motion.div>
  );
}

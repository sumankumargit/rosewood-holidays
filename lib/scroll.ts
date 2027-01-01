type ScrollEffect = () => void;

const effects = new Set<ScrollEffect>();
let frame = 0;

function flush() {
  frame = 0;
  effects.forEach((effect) => effect());
}

function schedule() {
  if (frame) return;
  frame = window.requestAnimationFrame(flush);
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function lerp(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Registers a scroll/resize effect on a single shared requestAnimationFrame loop. */
export function addScrollEffect(effect: ScrollEffect) {
  effects.add(effect);
  if (effects.size === 1) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  effect();
  return () => {
    effects.delete(effect);
    if (effects.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    }
  };
}

import DesignSystemShowcase from "@/components/DesignSystemShowcase";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Design System",
  "RoseWood Holidays visual language, colour tokens, typography scale and interactive UI components.",
  "/design-system"
);

export default function DesignSystemPage() {
  return (
    <div className="bg-canvas pt-[104px] pb-20">
      <div className="rw-container">
        <div className="mb-12 max-w-2xl">
          <p className="rw-overline mb-2">Living Style Guide</p>
          <h1 className="rw-h1 text-primary-dark">RoseWood Design System</h1>
          <p className="mt-3 text-base text-text-muted">
            Editorial warmth built on rose burgundy, antique gold and ivory. Every token meets WCAG AA contrast and respects reduced-motion preferences.
          </p>
        </div>
        <DesignSystemShowcase />
      </div>
    </div>
  );
}

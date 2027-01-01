import FaqAccordion from "@/components/FaqAccordion";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { faqItems } from "@/lib/content";
import { crumbs, faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Frequently Asked Questions",
  "Answers on sample preview pricing, hosted payments, cancellations, visa guidance and multi-service trip planning.",
  "/faq"
);

export default function FaqPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["FAQ", "/faq"]])} />
      <JsonLd data={faqSchema(faqItems)} />
      <Hero
        compact
        overline="Support & Clarity"
        title="Frequently asked questions"
        text="Straight answers about booking previews, payment safety, cancellations and visa support."
        image="/images/hero/hero-thailand.webp"
      />
      <div className="rw-container max-w-3xl pt-12 md:pt-16">
        <FaqAccordion items={faqItems} />
      </div>
    </div>
  );
}

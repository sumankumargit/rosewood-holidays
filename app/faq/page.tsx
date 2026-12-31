import FaqAccordion from "@/components/FaqAccordion";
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
    <div className="bg-canvas pt-[104px] pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["FAQ", "/faq"]])} />
      <JsonLd data={faqSchema(faqItems)} />
      <div className="rw-container max-w-3xl">
        <p className="rw-overline mb-2">Support & Clarity</p>
        <h1 className="rw-h1 mb-3 text-primary-dark">Frequently asked questions</h1>
        <p className="mb-8 text-base text-text-muted">
          Straight answers about booking previews, payment safety, cancellations and visa support.
        </p>
        <FaqAccordion items={faqItems} />
      </div>
    </div>
  );
}

import OffersClient from "@/components/OffersClient";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/offers";
export const metadata = pageMeta(
  "Offers & Privileges",
  "Preview sample coupon codes and travel privileges across hotels, holiday packages, transfers, cruises and visa support.",
  path,
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=80"
);

export default function OffersPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["Offers", path]])} />
      <Hero
        overline="Sample Privileges"
        title="Offers & demo codes"
        text="All codes shown below are clearly marked preview samples for testing the booking summary and coupon workflow."
        image="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="rw-container py-14">
        <OffersClient />
      </section>
    </div>
  );
}

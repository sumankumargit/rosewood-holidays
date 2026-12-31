import { Clock, Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Contact Concierge",
  "Reach the RoseWood Holidays travel desk to plan stays, curated packages, private transfers, cruises or visa document preparation.",
  "/contact",
  "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=80"
);

export default function ContactPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["Contact", "/contact"]])} />
      <Hero
        overline="Private Travel Desk"
        title="Tell us what you have in mind"
        text="Share your dates, destinations and preferences. Our travel team responds with a structured, transparent plan."
        image="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="rw-container grid gap-10 py-14 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-6">
          <div>
            <p className="rw-overline mb-2">Direct Details</p>
            <h2 className="rw-h2 text-primary-dark">Concierge contact</h2>
          </div>
          <div className="space-y-4 rounded-[24px] border border-border bg-surface p-6 shadow-[var(--shadow-resting)]">
            <p className="flex items-start gap-3 text-sm">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.6} />
              <span><strong className="block text-primary-dark">Email</strong>{site.email}</span>
            </p>
            <p className="flex items-start gap-3 text-sm">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.6} />
              <span><strong className="block text-primary-dark">Phone</strong>{site.phone}</span>
            </p>
            <p className="flex items-start gap-3 text-sm">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.6} />
              <span><strong className="block text-primary-dark">Desk hours</strong>{site.hours}</span>
            </p>
            <p className="flex items-start gap-3 text-sm">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.6} />
              <span><strong className="block text-primary-dark">Office</strong>{site.address}</span>
            </p>
          </div>
        </div>
        <EnquiryForm subject="Custom itinerary" />
      </section>
    </div>
  );
}

import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Contact Concierge",
  "Reach the RoseWood Holidays travel desk to plan stays, curated packages, private transfers, cruises, event tickets or visa document preparation.",
  "/contact",
  "/images/travel/photo-1516483638261-f4dbaf036963.jpg"
);

const contactCards = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone },
  { icon: MessageCircle, label: "WhatsApp", value: "Reply within business hours" },
  { icon: Clock, label: "Hours", value: site.hours },
  { icon: MapPin, label: "Desk", value: site.address },
];

export default function ContactPage() {
  return (
    <div className="bg-canvas">
      <JsonLd data={crumbs([["Home", "/"], ["Contact", "/contact"]])} />
      <Hero
        overline="Private Travel Desk"
        title="Tell us what you have in mind"
        text="Share your dates, destinations and preferences. Our travel team responds with a structured, transparent plan — usually within one working day."
        image="/images/travel/photo-1516483638261-f4dbaf036963.jpg"
      />

      <section className="rw-section bg-canvas">
        <div className="rw-container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="rw-overline mb-3">Concierge contact</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              One desk for <span className="rw-italic text-ruby">every detail.</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-text-muted">
              Whether it is a single airport transfer or a multi-country itinerary, you will have one named travel designer and one reference from first message to homecoming.
            </p>
            <ul className="mt-8 space-y-3">
              {contactCards.map((item) => (
                <li key={item.label} className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-text">
                    <item.icon className="h-5 w-5" strokeWidth={1.4} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-gold-text uppercase">{item.label}</p>
                    <p className="mt-0.5 truncate text-sm font-medium text-primary-dark">
                      {item.href ? <a href={item.href} className="hover:underline">{item.value}</a> : item.value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ServiceInquiryForm
              service="Contact inquiry"
              serviceKey="contact"
              title="Send a message"
              description="Pick the service you are curious about and tell us a little about the trip."
              fields={[
                { name: "subject", label: "What is this about?", type: "select", options: ["General inquiry", "Hotel stay", "Holiday package", "Football match tickets", "Formula 1 Grand Prix", "Tours & activities", "Private transfer", "Cruise", "Visa support", "Existing booking"], required: true },
                { name: "destination", label: "Destination", type: "select", options: ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia", "Other / not sure"], required: true },
                { name: "travelDate", label: "Approximate travel date", type: "date" },
                { name: "contactMethod", label: "Preferred reply", type: "select", options: ["Email", "WhatsApp", "Phone call"], required: true },
              ]}
              submitLabel="Send message"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

import { AlertCircle, FileCheck2, ShieldCheck } from "lucide-react";
import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";
import { visaCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/services/visa";
const title = "Visa Services";
const description = "Structured document checklists, six-month passport validity checks and application guidance. Approval rests solely with the authorities.";
const image = "/images/travel/photo-1516483638261-f4dbaf036963.jpg";

export const metadata = pageMeta(title, description, path, image);

export default function VisaPage() {
  return (
    <div className="bg-canvas">
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"], [title, path]])} />
      <Hero overline="Documentation Support" title="Visas, explained clearly" text={description} image={image} />

      <section className="border-b border-border bg-surface py-8">
        <div className="rw-container flex items-start gap-4 rounded-[22px] border border-warning/30 bg-warning/8 p-5 text-sm">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" strokeWidth={1.7} />
          <p className="max-w-4xl text-text">
            <strong className="text-primary-dark">Honest guidance:</strong> RoseWood Holidays prepares checklists, reviews forms and books appointments. Visa approval is never guaranteed and rests solely with the embassy, consulate or immigration authority of the destination.
          </p>
        </div>
      </section>

      <section className="rw-section bg-canvas">
        <div className="rw-container">
          <div className="max-w-2xl">
            <p className="rw-overline mb-3">Countries we support</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              Paperwork, <span className="rw-italic text-ruby">organised.</span>
            </h2>
          </div>
          <div className="mt-10">
            <Cards items={visaCatalog} base={path} />
          </div>
        </div>
      </section>

      <section id="visa-request" className="rw-section border-t border-border bg-surface">
        <div className="rw-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="rw-overline mb-3">Visa request</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              Start with your <span className="rw-italic text-ruby">passport dates.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
              Share your nationality, destination and passport expiry. Our documentation desk will confirm eligibility requirements, send a tailored checklist and book your appointment window.
            </p>
            <div className="mt-7 space-y-4">
              {[
                { icon: FileCheck2, title: "Checklist & form review", text: "Country-specific document list checked by a visa coordinator." },
                { icon: ShieldCheck, title: "Validity check", text: "Six-month passport rule check before you book flights." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-text">
                    <item.icon className="h-5 w-5" strokeWidth={1.4} />
                  </span>
                  <div>
                    <p className="font-semibold text-primary-dark">{item.title}</p>
                    <p className="text-sm text-text-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <ServiceInquiryForm
              service="Visa support"
              serviceKey="visa"
              title="Request visa support"
              fields={[
                { name: "nationality", label: "Nationality", type: "select", options: ["Indian", "UAE", "United Kingdom", "United States", "Other"], required: true },
                { name: "country", label: "Destination country", type: "select", options: ["UAE", "Thailand", "Indonesia", "Mauritius", "Maldives", "Japan", "Schengen / Europe"], required: true },
                { name: "visaType", label: "Visa type", type: "select", options: ["Tourist visa", "Business visa", "Family / group", "Document review only"], required: true },
                { name: "travelDate", label: "Intended travel date", type: "date", required: true },
                { name: "passportExpiry", label: "Passport expiry date", type: "date", required: true },
                { name: "applicants", label: "Number of applicants", type: "select", options: ["1", "2", "3", "4", "Family (4+)"], required: true },
                { name: "previousVisa", label: "Previous visa refusals", type: "select", options: ["None", "Yes — will share details"], required: true },
                { name: "occupation", label: "Occupation", type: "text", placeholder: "e.g. Engineer, Business owner, Student" },
              ]}
              submitLabel="Request visa support"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

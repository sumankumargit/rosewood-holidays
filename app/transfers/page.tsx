import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";
import { transfersCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/transfers";
const title = "Private Transfers";
const description = "Airport pickups, point-to-point rides and full-day chauffeurs with flight tracking and luggage help.";
const image = "/images/travel/photo-1449965408869-eaa3f722e40d.jpg";

export const metadata = pageMeta(title, description, path, image);

export default function TransfersPage() {
  return (
    <div className="bg-canvas">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <Hero
        overline="Seamless Arrivals"
        title="Private transfers & chauffeurs"
        text={description}
        image={image}
      >
        <div className="flex flex-wrap gap-2">
          {["Live flight tracking", "Meet & greet", "Fixed fares", "Child seats on request"].map((tag) => (
            <span key={tag} className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              {tag}
            </span>
          ))}
        </div>
      </Hero>

      <section className="rw-section bg-canvas">
        <div className="rw-container">
          <div className="max-w-2xl">
            <p className="rw-overline mb-3">Routes &amp; chauffeur hire</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              A car that is <span className="rw-italic text-ruby">already waiting.</span>
            </h2>
          </div>
          <div className="mt-10">
            <Cards items={transfersCatalog} base={path} />
          </div>
        </div>
      </section>

      <section id="transfer-request" className="rw-section border-t border-border bg-surface">
        <div className="rw-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="rw-overline mb-3">Transfer request</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              Tell us the flight. <span className="rw-italic text-ruby">We’ll handle the rest.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
              Share your flight number and pickup point. We track the arrival, wait if it is delayed and send the driver’s details on WhatsApp before landing.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-text">
              {[
                { label: "Pickup", value: "Arrival, departure or point-to-point" },
                { label: "Fleet", value: "Sedan · SUV · Luxury · Van" },
                { label: "Extras", value: "Child seats, SIM cards, grocery stop" },
              ].map((item) => (
                <li key={item.label} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-text" />
                  <span><strong className="font-semibold text-primary-dark">{item.label}:</strong> <span className="text-text-muted">{item.value}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ServiceInquiryForm
              service="Private transfer"
              serviceKey="transfers"
              title="Book a transfer"
              fields={[
                { name: "transferType", label: "Transfer type", type: "select", options: ["Airport arrival", "Airport departure", "Point-to-point", "Full-day chauffeur"], required: true },
                { name: "city", label: "City", type: "select", options: ["Dubai", "Abu Dhabi", "Maldives", "Phuket", "Mauritius", "Bali", "Other"], required: true },
                { name: "pickup", label: "Pickup location / airport", type: "text", required: true, placeholder: "e.g. DXB Terminal 3" },
                { name: "dropoff", label: "Drop-off location", type: "text", required: true, placeholder: "Hotel name or address" },
                { name: "travelDate", label: "Pickup date", type: "date", required: true },
                { name: "pickupTime", label: "Pickup time", type: "text", required: true, placeholder: "e.g. 21:40" },
                { name: "flightNumber", label: "Flight / train number", type: "text", placeholder: "e.g. EK 507" },
                { name: "passengers", label: "Passengers", type: "select", options: ["1", "2", "3", "4", "5", "6+"], required: true },
                { name: "luggage", label: "Large bags", type: "select", options: ["0", "1", "2", "3", "4+"], required: true },
                { name: "vehicle", label: "Preferred vehicle", type: "select", options: ["Executive Sedan", "Luxury SUV", "Private Van", "No preference"], required: true },
                { name: "childSeat", label: "Child seats / extras", type: "text", placeholder: "Optional — ages, grocery stop, etc." },
              ]}
              submitLabel="Request transfer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

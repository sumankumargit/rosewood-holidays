"use client";

import { useState } from "react";
import { ArrowRight, Check, Layers, Minus, Plus, Sparkles } from "lucide-react";

type BundleKey = "hotel" | "transfer" | "tours" | "tickets" | "cruise" | "visa";

type BundleConfig = {
  key: BundleKey;
  label: string;
  description: string;
  fields: { name: string; label: string; type: "select" | "date" | "text"; options?: string[] }[];
};

const BUNDLES: BundleConfig[] = [
  {
    key: "hotel",
    label: "Hotel stay",
    description: "Suites, resorts and overwater villas",
    fields: [
      { name: "destination", label: "Destination", type: "select", options: ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"] },
      { name: "nights", label: "Nights", type: "select", options: ["3", "4", "5", "7", "10+"] },
      { name: "guests", label: "Guests", type: "select", options: ["2 adults", "2 adults + children", "Family", "Group"] },
    ],
  },
  {
    key: "transfer",
    label: "Private transfers",
    description: "Airport pickups and chauffeurs",
    fields: [
      { name: "city", label: "City", type: "select", options: ["Dubai", "Abu Dhabi", "Maldives", "Phuket", "Mauritius", "Bali"] },
      { name: "flight", label: "Flight number", type: "text" },
      { name: "passengers", label: "Passengers", type: "select", options: ["1–2", "3–4", "5+"] },
    ],
  },
  {
    key: "tours",
    label: "Tours & activities",
    description: "Landmarks, skydiving, dune bashing",
    fields: [
      { name: "activity", label: "Experience", type: "select", options: ["Burj Khalifa sky view", "Palm Jumeirah private island", "Maldives sandbank day", "Skydiving over the Palm", "Bungee gorge jump", "Dune bashing at sunset"] },
      { name: "date", label: "Preferred date", type: "date" },
      { name: "participants", label: "Participants", type: "select", options: ["1", "2", "3", "4", "5+"] },
    ],
  },
  {
    key: "tickets",
    label: "Event tickets",
    description: "Football matches & F1 Grand Prix",
    fields: [
      { name: "event", label: "Event", type: "select", options: ["Football match tickets", "Formula 1 Grand Prix", "Luxury cruise party", "VIP gala"] },
      { name: "date", label: "Event date", type: "date" },
      { name: "tickets", label: "Tickets", type: "select", options: ["1", "2", "4", "6+"] },
    ],
  },
  {
    key: "cruise",
    label: "Cruise",
    description: "Dinner sails and superyacht charters",
    fields: [
      { name: "sailing", label: "Sailing", type: "select", options: ["Dubai superyacht party", "Maldives superyacht charter", "Marina dinner cruise", "Maldives private yacht"] },
      { name: "cabin", label: "Cabin / deck", type: "select", options: ["Sunset Deck", "Reserved Table", "Owner's Suite", "Grandstand"] },
      { name: "guests", label: "Guests", type: "select", options: ["2", "4", "6+"] },
    ],
  },
  {
    key: "visa",
    label: "Visa support",
    description: "Checklists, review and appointments",
    fields: [
      { name: "country", label: "Destination country", type: "select", options: ["UAE", "Thailand", "Indonesia", "Mauritius", "Maldives"] },
      { name: "applicants", label: "Applicants", type: "select", options: ["1", "2", "Family (4+)"] },
      { name: "nationality", label: "Nationality", type: "text" },
    ],
  },
];

export default function TripBundler() {
  const [selected, setSelected] = useState<BundleKey[]>(["hotel"]);
  const [formState, setFormState] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const toggle = (key: BundleKey) => {
    setSelected((prev) => {
      if (prev.includes(key)) return prev.filter((k) => k !== key);
      if (prev.length >= 3) return [...prev.slice(1), key];
      return [...prev, key];
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("sending");
    const details: Record<string, string> = {};
    selected.forEach((key) => {
      const config = BUNDLES.find((b) => b.key === key)!;
      config.fields.forEach((f) => {
        const value = formState[`${key}.${f.name}`];
        if (value) details[`${config.label} · ${f.label}`] = value;
      });
    });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          serviceKey: "bundler",
          service: `Trip bundle · ${selected.map((k) => BUNDLES.find((b) => b.key === k)!.label).join(" + ")}`,
          destination: details["Hotel stay · Destination"] || details["Private transfers · City"] || "",
          details,
          message: `Bundle requested: ${selected.map((k) => BUNDLES.find((b) => b.key === k)!.label).join(", ")}\nRequested: combined quote, single checkout / payment link and WhatsApp follow-up.`,
          source: "Multi-service trip bundler",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not submit your bundle.");
      setReference(json.reference || "");
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError((err as Error).message);
    }
  };

  const field = "h-12 w-full rounded-[12px] border border-white/25 bg-white/[0.07] px-4 text-sm text-canvas placeholder:text-canvas/45 focus:border-[#e6c98d] focus:outline-2 focus:outline-[#e6c98d]";
  const label = "mb-1.5 block text-[10px] font-bold tracking-[0.18em] text-[#e6c98d] uppercase";

  if (status === "done") {
    return (
      <div className="rounded-[30px] border border-[#e6c98d]/40 bg-white/[0.05] p-10 text-center text-canvas">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e6c98d] text-primary-dark">
          <Check className="h-6 w-6" strokeWidth={2} />
        </span>
        <p className="rw-overline rw-overline-light mt-5 justify-center">Bundle request received</p>
        <h3 className="mt-2 font-serif text-4xl text-white">Reference {reference || "RWH-PENDING"}</h3>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#d9c9bb]">
          We will combine your selected services into one itinerary, one combined quote and a single payment link. A designer will reply within 24 hours.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`Hello RoseWood Holidays, I'd like to continue my trip bundle ${reference} on WhatsApp.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rw-btn rw-btn-gold"
          >
            Request WhatsApp payment link
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="rw-btn rw-btn-ghost-light">
            Build another bundle
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className={label}>Step 1 · Pick 2–3 services to combine</p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {BUNDLES.map((b) => {
            const active = selected.includes(b.key);
            return (
              <button
                key={b.key}
                type="button"
                onClick={() => toggle(b.key)}
                aria-pressed={active}
                className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                  active ? "border-[#e6c98d] bg-[#e6c98d]/12" : "border-white/15 bg-white/[0.04] hover:border-white/35"
                }`}
              >
                <div>
                  <p className="text-[14px] font-bold text-white">{b.label}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#c9b8a9]">{b.description}</p>
                </div>
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${active ? "border-[#e6c98d] bg-[#e6c98d] text-primary-dark" : "border-white/30 text-transparent"}`}>
                  {active ? <Minus className="h-3.5 w-3.5" strokeWidth={2.2} /> : <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />}
                </span>
              </button>
            );
          })}
        </div>

        <p className={`mt-7 ${label}`}>Step 2 · Quick preferences</p>
        <div className="space-y-3">
          {selected.map((key) => {
            const config = BUNDLES.find((b) => b.key === key)!;
            return (
              <fieldset key={key} className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                <legend className="px-1 text-[11px] font-bold tracking-[0.14em] text-[#e6c98d] uppercase">{config.label}</legend>
                <div className="mt-1 grid gap-3 sm:grid-cols-3">
                  {config.fields.map((f) => (
                    <div key={f.name}>
                      <label htmlFor={`bundle-${key}-${f.name}`} className="mb-1 block text-[10px] font-bold tracking-[0.14em] text-[#c9b8a9] uppercase">
                        {f.label}
                      </label>
                      {f.type === "select" ? (
                        <select
                          id={`bundle-${key}-${f.name}`}
                          value={formState[`${key}.${f.name}`] || ""}
                          onChange={(e) => setFormState((prev) => ({ ...prev, [`${key}.${f.name}`]: e.target.value }))}
                          className={`${field} !h-11 appearance-none text-[13px]`}
                        >
                          <option value="" className="text-primary-dark">Any</option>
                          {f.options?.map((o) => (
                            <option key={o} value={o} className="text-primary-dark">{o}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={`bundle-${key}-${f.name}`}
                          type={f.type}
                          value={formState[`${key}.${f.name}`] || ""}
                          onChange={(e) => setFormState((prev) => ({ ...prev, [`${key}.${f.name}`]: e.target.value }))}
                          className={`${field} !h-11 text-[13px] ${f.type === "date" ? "[color-scheme:dark]" : ""}`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </fieldset>
            );
          })}
        </div>
      </div>

      <div className="rounded-[26px] border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md lg:col-span-5">
        <p className="rw-overline rw-overline-light mb-3">Step 3 · Your details</p>
        <h3 className="font-serif text-[30px] leading-tight text-white">One combined checkout</h3>
        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="bundle-name" className={label}>Full name</label>
            <input id="bundle-name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="As per passport" />
          </div>
          <div>
            <label htmlFor="bundle-email" className={label}>Email</label>
            <input id="bundle-email" type="email" required maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} className={field} placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="bundle-phone" className={label}>Phone / WhatsApp</label>
            <input id="bundle-phone" type="tel" required maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} className={field} placeholder="+91 98xxx xxxxx" />
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-white/[0.06] p-4">
          <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#e6c98d] uppercase">
            <Layers className="h-3.5 w-3.5" strokeWidth={1.7} />
            Your bundle ({selected.length}/3)
          </p>
          <ul className="mt-2 space-y-1.5 text-[13px] text-[#e9ddd2]">
            {selected.map((k) => (
              <li key={k} className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#e6c98d]" strokeWidth={1.6} />
                {BUNDLES.find((b) => b.key === k)!.label}
              </li>
            ))}
          </ul>
        </div>

        {error && <p role="alert" className="mt-4 rounded-xl bg-white/10 px-4 py-3 text-sm text-[#ffd9d9]">{error}</p>}

        <button type="submit" disabled={status === "sending" || selected.length === 0} className="rw-btn rw-btn-gold rw-btn-lg rw-shine mt-6 w-full disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Request combined quote"}
          <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
        </button>
        <p className="mt-3 text-center text-[11px] text-[#c9b8a9]">
          One reference · one combined payment link · no payment now
        </p>
      </div>
    </form>
  );
}

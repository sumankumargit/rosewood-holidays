"use client";

import Image from "@/components/ui/TravelImage";
import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Check, Minus, Plus, Ticket, Users } from "lucide-react";
import { eventTypes } from "@/lib/events";

type TicketBookingFlowProps = {
  initialEvent?: string;
};

function resolveInitial(initial?: string) {
  const match = eventTypes.find((e) => e.key === initial || e.label.toLowerCase().includes((initial || "").toLowerCase()));
  return match?.key ?? eventTypes[0].key;
}

export default function TicketBookingFlow({ initialEvent }: TicketBookingFlowProps) {
  const [typeKey, setTypeKey] = useState(resolveInitial(initialEvent));
  const type = useMemo(() => eventTypes.find((e) => e.key === typeKey) || eventTypes[0], [typeKey]);
  const [optionIndex, setOptionIndex] = useState(0);
  const [tier, setTier] = useState(type.tiers[0].name);
  const [tickets, setTickets] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const option = type.options[Math.min(optionIndex, type.options.length - 1)];

  const chooseType = (key: typeof typeKey) => {
    setTypeKey(key);
    setOptionIndex(0);
    const next = eventTypes.find((e) => e.key === key);
    if (next) setTier(next.tiers[0].name);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: type.headline,
          serviceKey: "experiences",
          details: {
            eventType: type.label,
            event: option.name,
            venue: option.venue,
            city: option.city,
            eventDate: option.date,
            tier,
            tickets: String(tickets),
            whatsapp: whatsapp ? "Opted in" : "No",
            notes,
          },
          destination: `${option.city} — ${option.venue}`,
          travelDate: option.date,
          message: [
            `Event: ${option.name}`,
            `City: ${option.city}`,
            `Venue: ${option.venue}`,
            `Event date: ${option.date}`,
            `Seating / hospitality tier: ${tier}`,
            `Tickets: ${tickets}`,
            whatsapp ? "WhatsApp updates: opted in" : "WhatsApp updates: no",
            notes ? `Notes: ${notes}` : "",
            "Requested: ticket confirmation, payment link and WhatsApp follow-up.",
          ]
            .filter(Boolean)
            .join("\n"),
          source: "VIP Event Tickets booking flow",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not submit ticket request.");
      setReference(json.reference || "");
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError((err as Error).message);
    }
  };

  if (status === "done") {
    const waText = encodeURIComponent(
      `Hello RoseWood Holidays, I'd like to confirm my ticket request ${reference}: ${option.name} (${option.date}), ${tier}, ${tickets} ticket(s).`
    );
    return (
      <div className="rounded-[28px] border border-gold/40 bg-surface p-8 text-center shadow-[var(--shadow-raised)] md:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full [background-image:var(--grad-burgundy)] text-canvas">
          <Check className="h-7 w-7" strokeWidth={2} />
        </span>
        <p className="rw-overline mt-6 justify-center">Ticket request received</p>
        <h3 className="mt-3 font-serif text-4xl text-primary-dark">Reference {reference || "RWH-PENDING"}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-text-muted">
          {option.name} · {option.date} · {tier} · {tickets} ticket{tickets > 1 ? "s" : ""}. Our events desk will confirm availability, share a payment link and follow up on WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={`https://wa.me/?text=${waText}`} target="_blank" rel="noopener noreferrer" className="rw-btn rw-btn-primary">
            Continue on WhatsApp
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="rw-btn rw-btn-secondary">
            Request more tickets
          </button>
        </div>
      </div>
    );
  }

  const field = "h-12 w-full rounded-[12px] border border-border-input/50 bg-canvas px-4 text-sm text-text focus:border-primary focus:outline-2 focus:outline-gold-text";
  const label = "mb-1.5 block text-[10px] font-bold tracking-[0.18em] text-text-muted uppercase";

  return (
    <div id="ticket-booking" className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
      <form onSubmit={submit} className="rounded-[28px] border border-border bg-surface p-6 shadow-[var(--shadow-resting)] md:p-9">
        <p className="rw-overline mb-2">Step 01 · Choose your event</p>
        <h2 className="font-serif text-[34px] leading-tight text-primary-dark">Reserve tickets</h2>
        <p className="mt-2 text-sm text-text-muted">Tickets are confirmed by our events desk before payment. No card details are collected here.</p>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-sand p-1.5">
          {eventTypes.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => chooseType(t.key)}
              className={`flex h-12 items-center justify-center gap-2 rounded-xl text-[12px] font-bold tracking-[0.06em] uppercase transition ${
                t.key === typeKey ? "bg-primary text-canvas shadow" : "text-text-muted hover:bg-surface hover:text-primary"
              }`}
            >
              <Ticket className="h-4 w-4" strokeWidth={1.6} />
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="ticket-event" className={label}>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.6} /> Event &amp; date
              </span>
            </label>
            <select id="ticket-event" value={optionIndex} onChange={(e) => setOptionIndex(Number(e.target.value))} className={`${field} appearance-none`}>
              {type.options.map((o, i) => (
                <option key={o.name} value={i}>
                  {o.name} — {o.date} · {o.city}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <span className={label}>Seating / hospitality tier</span>
            <div className="grid gap-2 sm:grid-cols-3">
              {type.tiers.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setTier(t.name)}
                  aria-pressed={tier === t.name}
                  className={`rounded-2xl border p-3.5 text-left transition ${
                    tier === t.name ? "border-primary bg-rose/60 shadow-[var(--shadow-resting)]" : "border-border bg-canvas hover:border-gold"
                  }`}
                >
                  <p className="text-[13px] font-bold text-primary-dark">{t.name}</p>
                  <p className="mt-1 text-[11px] leading-snug text-text-muted">{t.perks}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className={label}>Number of tickets</span>
            <div className="flex h-12 items-center justify-between rounded-[12px] border border-border-input/50 bg-canvas px-2">
              <button
                type="button"
                aria-label="Remove one ticket"
                onClick={() => setTickets((n) => Math.max(1, n - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-primary hover:bg-rose"
              >
                <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-dark tabular-nums">
                <Users className="h-4 w-4 text-gold-text" strokeWidth={1.6} />
                {tickets} ticket{tickets > 1 ? "s" : ""}
              </span>
              <button
                type="button"
                aria-label="Add one ticket"
                onClick={() => setTickets((n) => Math.min(20, n + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-primary hover:bg-rose"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="ticket-name" className={label}>Full name</label>
            <input id="ticket-name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="As per ID" />
          </div>
          <div>
            <label htmlFor="ticket-email" className={label}>Email</label>
            <input id="ticket-email" type="email" required maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} className={field} placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="ticket-phone" className={label}>Phone / WhatsApp</label>
            <input id="ticket-phone" type="tel" required maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} className={field} placeholder="+91 98xxx xxxxx" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ticket-notes" className={label}>Special requests (optional)</label>
            <textarea
              id="ticket-notes"
              rows={3}
              maxLength={800}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-[12px] border border-border-input/50 bg-canvas p-4 text-sm text-text focus:border-primary focus:outline-2 focus:outline-gold-text"
              placeholder="Accessible seating, aisle seats, group booking, add-ons…"
            />
          </div>
          <label className="flex items-center gap-2.5 text-sm text-text sm:col-span-2">
            <input type="checkbox" checked={whatsapp} onChange={(e) => setWhatsapp(e.target.checked)} className="h-4 w-4 accent-primary" />
            Send confirmation and payment link on WhatsApp
          </label>
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
            {error}
          </p>
        )}

        <button type="submit" disabled={status === "sending"} className="rw-btn rw-btn-primary rw-btn-lg rw-shine mt-6 w-full disabled:opacity-60 md:w-auto">
          {status === "sending" ? "Sending request…" : "Request tickets"}
          <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </form>

      {/* Live summary */}
      <aside className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-primary-dark text-canvas shadow-[var(--shadow-raised)]">
        <div className="relative h-[220px] w-full overflow-hidden">
          <Image src={type.image} alt={type.headline} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgb(26_5_14_/_0.95)_100%)]" />
          <div className="absolute bottom-5 left-6 right-6">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#dfc286] uppercase">Your selection</p>
            <h3 className="mt-1 font-serif text-[30px] leading-tight text-white">{type.headline}</h3>
          </div>
        </div>
        <dl className="space-y-4 p-6 text-sm md:p-7">
          <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
            <dt className="text-[#b5ac9f]">Event</dt>
            <dd className="text-right font-semibold text-white">{option.name}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
            <dt className="text-[#b5ac9f]">Date &amp; venue</dt>
            <dd className="text-right font-semibold text-white">
              {option.date}
              <span className="block text-[12px] font-normal text-[#cfc6b8]">{option.venue}, {option.city}</span>
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
            <dt className="text-[#b5ac9f]">Tier</dt>
            <dd className="text-right font-semibold text-white">{tier}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#b5ac9f]">Tickets</dt>
            <dd className="text-right font-semibold text-[#dfc286]">{tickets}</dd>
          </div>
          <p className="rounded-xl bg-white/[0.06] p-3 text-[12px] leading-relaxed text-[#cfc6b8]">
            Pricing is confirmed by our events desk based on seat release and demand — you will receive a payment link and e-tickets after confirmation.
          </p>
        </dl>
      </aside>
    </div>
  );
}

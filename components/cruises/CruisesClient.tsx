"use client";

import Image from "@/components/ui/TravelImage";
import { useState } from "react";
import { Anchor, ArrowRight, Check, Moon, Ship, Sun, Waves } from "lucide-react";
import Cards from "@/components/Cards";
import { cruisesCatalog } from "@/lib/catalog";

const CABINS = [
  { name: "Interior Cabin", perks: "Full ship access, dining & entertainment", icon: Moon },
  { name: "Oceanview Window", perks: "Daylight window onto the route", icon: Sun },
  { name: "Private Balcony", perks: "Your own outdoor deck seat for horizons", icon: Waves },
  { name: "Owner's Suite", perks: "Separate lounge, butler service & priority dining", icon: Anchor },
];

const DECKS = ["Deck 5 · Midship", "Deck 8 · Aft", "Deck 10 · Forward", "Deck 12 · Upper"];
const DATES = ["2027-01-16", "2027-02-13", "2027-03-20", "2027-04-17"];

export default function CruisesClient() {
  const [cruiseSlug, setCruiseSlug] = useState(cruisesCatalog[0].slug);
  const cruise = cruisesCatalog.find((c) => c.slug === cruiseSlug) || cruisesCatalog[0];
  const [cabin, setCabin] = useState(CABINS[2].name);
  const [deck, setDeck] = useState(DECKS[0]);
  const [sailingDate, setSailingDate] = useState(DATES[0]);
  const [guests, setGuests] = useState("2 adults");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const overnight = cruise.length.toLowerCase().includes("overnight");

  const itinerary = [
    { label: "Embark", title: `Board in ${cruise.place}`, text: "Welcome aboard with a sail-away drink as the ship leaves port at golden hour." },
    { label: "At sea / shore", title: overnight ? "Anchor in a quiet lagoon" : cruise.title, text: overnight ? "A full day of swimming, dining and shoreline exploration curated by the crew." : "Curated shore time, dining and deck experiences through the day." },
    { label: "Return", title: "Sail back & disembark", text: "Breakfast on deck followed by a smooth, unhurried disembarkation." },
  ];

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
          service: "Cruise booking",
          serviceKey: "cruises",
          details: {
            sailing: cruise.title,
            sailingArea: cruise.place,
            duration: cruise.length,
            sailingDate,
            cabinSuite: cabin,
            deck,
            guests,
            whatsapp: "Opted in",
          },
          destination: cruise.title,
          travelDate: sailingDate,
          message: `Sailing: ${cruise.title} (${cruise.place}, ${cruise.length})\nSailing date: ${sailingDate}\nCabin / suite: ${cabin}\nDeck preference: ${deck}\nGuests: ${guests}\nRequested: itinerary confirmation, payment link and WhatsApp follow-up.`,
          source: "Cruises booking flow",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not submit your sailing request.");
      setReference(json.reference || "");
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError((err as Error).message);
    }
  };

  const field = "h-12 w-full rounded-[12px] border border-white/25 bg-white/[0.07] px-4 text-sm text-canvas placeholder:text-canvas/45 focus:border-[#a8e9ee] focus:outline-2 focus:outline-[#a8e9ee]";
  const label = "mb-1.5 block text-[10px] font-bold tracking-[0.18em] text-[#a8e9ee] uppercase";

  return (
    <div className="bg-canvas">
      {/* Hero */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-primary-dark text-canvas">
        <Image
          src="/images/travel/photo-1548574505-5e239809ee19.jpg"
          alt="Cruise ship sailing open turquoise waters"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_17_25_/_0.6)_0%,rgb(4_17_25_/_0.15)_35%,rgb(4_17_25_/_0.92)_100%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 z-10 border border-white/15 md:inset-5" />
        <div className="rw-container relative z-20 pb-14 pt-[112px] md:pb-20">
          <p className="rw-overline rw-overline-light rw-rise mb-5">Ocean &amp; river sailings</p>
          <h1 className="rw-hero-title max-w-4xl text-balance text-white">
            The sea, from a <span className="rw-italic text-[#a8e9ee]">better deck.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#e2eef2] md:text-base">
            Sunset dinners on the creek, superyacht charters into Indian Ocean lagoons and overnight heritage voyages. Pick your deck, your suite and your shore days — we brief every port.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#cruise-planner" className="rw-btn rw-btn-gold rw-btn-lg rw-shine">
              <Ship className="h-4 w-4" strokeWidth={1.7} />
              Plan your sailing
            </a>
            <a href="#sailings" className="rw-btn rw-btn-ghost-light rw-btn-lg">
              View sailings
            </a>
          </div>
        </div>
      </section>

      {/* Sailings */}
      <section id="sailings" className="rw-section bg-canvas">
        <div className="rw-container">
          <div className="max-w-2xl">
            <p className="rw-overline mb-3">Signature sailings</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              Choose your <span className="rw-italic text-ruby">waters.</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-text-muted">
              From two-hour marina dinners to overnight superyacht charters — each sailing carries the same attention to deck, dining and port detail.
            </p>
          </div>
          <div className="mt-10">
            <Cards items={cruisesCatalog} base="/cruises" />
          </div>
        </div>
      </section>

      {/* Planner */}
      <section id="cruise-planner" className="relative scroll-mt-24 overflow-hidden bg-primary-dark py-20 text-canvas md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_8%,rgb(140_220_228_/_0.16),transparent_42%)]" />
        <div className="rw-container relative">
          <div className="max-w-2xl">
            <p className="rw-overline rw-overline-light mb-3">Sailing planner</p>
            <h2 className="rw-h2 text-white text-balance">
              Deck. Suite. Shore days. <span className="rw-italic text-[#a8e9ee]">Considered.</span>
            </h2>
          </div>

          {status === "done" ? (
            <div className="mt-10 rounded-[28px] border border-[#a8e9ee]/40 bg-white/[0.05] p-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#a8e9ee] text-primary-dark">
                <Check className="h-6 w-6" strokeWidth={2} />
              </span>
              <p className="rw-overline rw-overline-light mt-5 justify-center">Sailing request received</p>
              <h3 className="mt-2 font-serif text-4xl text-white">Reference {reference || "RWH-PENDING"}</h3>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#b9cdd7]">
                {cruise.title} · {sailingDate} · {cabin} · {deck} · {guests}. Our cruise desk will confirm cabin availability and send a payment link.
              </p>
              <button type="button" onClick={() => setStatus("idle")} className="rw-btn rw-btn-gold mt-7">
                Plan another sailing
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <p className={label}>Choose a sailing</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {cruisesCatalog.slice(0, 6).map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => setCruiseSlug(c.slug)}
                        aria-pressed={c.slug === cruise.slug}
                        className={`rounded-2xl border p-4 text-left transition ${
                          c.slug === cruise.slug
                            ? "border-[#a8e9ee] bg-[#a8e9ee]/12"
                            : "border-white/15 bg-white/[0.04] hover:border-white/35"
                        }`}
                      >
                        <p className="text-[10px] font-bold tracking-[0.16em] text-[#a8e9ee] uppercase">{c.place} · {c.length}</p>
                        <p className="mt-1 font-serif text-[21px] leading-tight text-white">{c.title}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className={label}>Sailing itinerary</p>
                  <ol className="space-y-3 border-l border-[#a8e9ee]/40 pl-5">
                    {itinerary.map((stop, i) => (
                      <li key={stop.label} className="relative rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                        <span aria-hidden="true" className="absolute top-6 -left-[25px] h-2.5 w-2.5 rounded-full bg-[#a8e9ee]" />
                        <p className="text-[10px] font-bold tracking-[0.18em] text-[#a8e9ee] uppercase">Stop {i + 1} · {stop.label}</p>
                        <p className="mt-1 font-serif text-[22px] leading-tight text-white">{stop.title}</p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#b9cdd7]">{stop.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <p className={label}>Cabin &amp; suite selection</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {CABINS.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setCabin(c.name)}
                        aria-pressed={cabin === c.name}
                        className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                          cabin === c.name ? "border-[#a8e9ee] bg-[#a8e9ee]/12" : "border-white/15 bg-white/[0.04] hover:border-white/35"
                        }`}
                      >
                        <c.icon className="mt-0.5 h-5 w-5 shrink-0 text-[#a8e9ee]" strokeWidth={1.5} />
                        <div>
                          <p className="text-[13px] font-bold text-white">{c.name}</p>
                          <p className="mt-0.5 text-[11px] leading-snug text-[#9db5c1]">{c.perks}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <form onSubmit={submit} className="h-fit rounded-[28px] border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md md:p-8 lg:col-span-5">
                <p className="rw-overline rw-overline-light mb-3">Cruise request</p>
                <h3 className="font-serif text-[30px] leading-tight text-white">Confirm my sailing</h3>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="cruise-date" className={label}>Sailing date</label>
                    <select id="cruise-date" value={sailingDate} onChange={(e) => setSailingDate(e.target.value)} className={`${field} appearance-none`}>
                      {DATES.map((d) => (
                        <option key={d} value={d} className="text-primary-dark">{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cruise-deck" className={label}>Deck</label>
                    <select id="cruise-deck" value={deck} onChange={(e) => setDeck(e.target.value)} className={`${field} appearance-none`}>
                      {DECKS.map((d) => (
                        <option key={d} value={d} className="text-primary-dark">{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cruise-guests" className={label}>Guests</label>
                    <select id="cruise-guests" value={guests} onChange={(e) => setGuests(e.target.value)} className={`${field} appearance-none`}>
                      {["1 adult", "2 adults", "2 adults + 1 child", "Family of 4", "Group of 6+"].map((g) => (
                        <option key={g} value={g} className="text-primary-dark">{g}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cruise-name" className={label}>Full name</label>
                    <input id="cruise-name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="As per passport" />
                  </div>
                  <div>
                    <label htmlFor="cruise-email" className={label}>Email</label>
                    <input id="cruise-email" type="email" required maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} className={field} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label htmlFor="cruise-phone" className={label}>Phone / WhatsApp</label>
                    <input id="cruise-phone" type="tel" required maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} className={field} placeholder="+91 98xxx xxxxx" />
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-white/[0.06] p-4 text-[12px] leading-relaxed text-[#d5e6ec]">
                  <p className="font-bold text-[#a8e9ee]">{cruise.title}</p>
                  <p className="mt-1">{sailingDate} · {cabin} · {deck} · {guests}</p>
                </div>

                {error && <p role="alert" className="mt-4 rounded-xl bg-white/10 px-4 py-3 text-sm text-[#ffd9d9]">{error}</p>}

                <button type="submit" disabled={status === "sending"} className="rw-btn rw-btn-gold rw-btn-lg rw-shine mt-6 w-full disabled:opacity-60">
                  {status === "sending" ? "Sending…" : "Request sailing"}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                </button>
                <p className="mt-3 text-center text-[11px] text-[#9db5c1]">No payment now · Payment link sent after confirmation</p>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

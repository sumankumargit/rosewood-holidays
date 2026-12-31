"use client";

import Image from "@/components/ui/TravelImage";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { sampleOffers } from "@/lib/content";
import { usePreferences } from "@/lib/preferences";

export default function OffersClient() {
  const { toast } = usePreferences();
  const [tab, setTab] = useState("All");
  const [copied, setCopied] = useState<string | null>(null);
  const filtered = tab === "All" ? sampleOffers : sampleOffers.filter((o) => o.service === tab);

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopied(code);
    toast(`Copied ${code} (sample offer)`, "success");
    window.setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {["All", "Hotels", "Packages", "Transfers", "Cruises", "Visa"].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`h-10 shrink-0 rounded-full border px-4 text-xs font-semibold transition ${
              tab === t ? "border-primary bg-primary text-white" : "border-border bg-surface text-text hover:bg-rose/50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid auto-rows-fr gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((offer) => (
          <article key={offer.id} className="rw-card overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] w-full bg-sand">
              <Image src={offer.image} alt={offer.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              <span className="absolute top-3 left-3 rounded-full bg-surface/92 px-3 py-1 text-[11px] font-semibold text-primary-dark">
                {offer.service} · Sample
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="min-h-[3.5rem] line-clamp-2 font-serif text-2xl font-semibold text-primary-dark">{offer.title}</h2>
              <p className="mt-2 min-h-[2.75rem] line-clamp-2 text-sm text-text-muted">{offer.description}</p>
              <p className="mt-3 text-xs text-text-muted">{offer.validity}</p>
              <p className="mt-1 text-[11px] text-text-muted/90">{offer.terms}</p>
              <div className="mt-auto pt-4">
                <button
                  type="button"
                  onClick={() => copy(offer.code)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-dashed border-primary/50 bg-rose/45 text-xs font-semibold tracking-wider text-primary-dark transition hover:bg-rose"
                >
                  {copied === offer.code ? <><Check className="h-4 w-4 text-success" />Copied {offer.code}</> : <><Copy className="h-4 w-4" />Copy code: {offer.code}</>}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

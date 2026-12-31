"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border rounded-[24px] border border-border bg-surface px-6 shadow-[var(--shadow-resting)]">
      {items.map((item, idx) => {
        const active = open === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(active ? null : idx)}
              aria-expanded={active}
              className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-primary-dark"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${active ? "rotate-180" : ""}`}
                strokeWidth={1.6}
              />
            </button>
            {active && (
              <p className="rw-prose pb-5 text-sm leading-relaxed text-text-muted">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

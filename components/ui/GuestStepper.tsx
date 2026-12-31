"use client";

import { Minus, Plus } from "lucide-react";

export type GuestValue = {
  rooms: number;
  adults: number;
  children: number;
  childAges: number[];
};

type GuestStepperProps = {
  value: GuestValue;
  onChange: (next: GuestValue) => void;
  showRooms?: boolean;
};

export default function GuestStepper({ value, onChange, showRooms = true }: GuestStepperProps) {
  const updateCount = (key: "rooms" | "adults" | "children", delta: number) => {
    if (key === "rooms") {
      onChange({ ...value, rooms: Math.max(1, Math.min(8, value.rooms + delta)) });
    } else if (key === "adults") {
      onChange({ ...value, adults: Math.max(1, Math.min(16, value.adults + delta)) });
    } else {
      const nextChildren = Math.max(0, Math.min(8, value.children + delta));
      const nextAges = Array.from({ length: nextChildren }, (_, i) => value.childAges[i] ?? 6);
      onChange({ ...value, children: nextChildren, childAges: nextAges });
    }
  };

  const updateAge = (index: number, age: number) => {
    const nextAges = [...value.childAges];
    nextAges[index] = age;
    onChange({ ...value, childAges: nextAges });
  };

  const rows: { key: "rooms" | "adults" | "children"; label: string; hint: string; min: number; max: number }[] = [
    ...(showRooms ? [{ key: "rooms" as const, label: "Rooms", hint: "Maximum 8 rooms online", min: 1, max: 8 }] : []),
    { key: "adults", label: "Adults", hint: "Age 18 or above", min: 1, max: 16 },
    { key: "children", label: "Children", hint: "Ages 0 to 17", min: 0, max: 8 },
  ];

  return (
    <div className="space-y-4">
      {rows.map((row) => {
        const count = value[row.key];
        return (
          <div key={row.key} className="flex items-center justify-between gap-4 border-b border-border pb-4 last:border-b-0 last:pb-0">
            <div>
              <p className="text-sm font-semibold text-text">{row.label}</p>
              <p className="text-xs text-text-muted">{row.hint}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={`Decrease ${row.label}`}
                disabled={count <= row.min}
                onClick={() => updateCount(row.key, -1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border-input bg-surface text-primary transition hover:bg-rose disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Minus className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="w-6 text-center text-sm font-semibold tabular-nums text-text">
                {count}
              </span>
              <button
                type="button"
                aria-label={`Increase ${row.label}`}
                disabled={count >= row.max}
                onClick={() => updateCount(row.key, 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border-input bg-surface text-primary transition hover:bg-rose disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Plus className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        );
      })}

      {value.children > 0 && (
        <div className="rounded-2xl bg-sand p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-gold-text">
            Age of each child at check-out
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {value.childAges.map((age, idx) => (
              <label key={idx} className="block">
                <span className="mb-1 block text-xs font-medium text-text-muted">
                  Child {idx + 1}
                </span>
                <select
                  value={age}
                  onChange={(e) => updateAge(idx, Number(e.target.value))}
                  aria-label={`Age of child ${idx + 1}`}
                  className="h-11 w-full rounded-[10px] border border-border-input bg-surface px-3 text-sm font-medium text-text"
                >
                  {Array.from({ length: 18 }, (_, n) => (
                    <option key={n} value={n}>
                      {n === 0 ? "Under 1 yr" : `${n} ${n === 1 ? "yr" : "yrs"}`}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

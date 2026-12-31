"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type DateRangePickerProps = {
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
};

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function toIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function monthLabel(year: number, month: number): string {
  return new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(
    new Date(year, month, 1)
  );
}

function buildMonthDays(year: number, month: number): (string | null)[] {
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = Array.from({ length: startDay }, () => null);
  for (let d = 1; d <= totalDays; d++) {
    cells.push(toIso(new Date(year, month, d)));
  }
  return cells;
}

export default function DateRangePicker({ checkIn, checkOut, onChange }: DateRangePickerProps) {
  const todayIso = useMemo(() => toIso(new Date()), []);
  const initialDate = useMemo(() => {
    if (checkIn) {
      const parsed = new Date(`${checkIn}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    return new Date();
  }, [checkIn]);

  const [offset, setOffset] = useState(0);

  const months = useMemo(() => {
    const baseYear = initialDate.getFullYear();
    const baseMonth = initialDate.getMonth() + offset;
    return [0, 1].map((delta) => {
      const dt = new Date(baseYear, baseMonth + delta, 1);
      return {
        year: dt.getFullYear(),
        month: dt.getMonth(),
        label: monthLabel(dt.getFullYear(), dt.getMonth()),
        days: buildMonthDays(dt.getFullYear(), dt.getMonth()),
      };
    });
  }, [initialDate, offset]);

  const handleSelect = (iso: string) => {
    if (iso < todayIso) return;
    if (!checkIn || (checkIn && checkOut)) {
      onChange(iso, "");
    } else if (iso <= checkIn) {
      onChange(iso, "");
    } else {
      onChange(checkIn, iso);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setOffset((o) => Math.max(0, o - 1))}
          disabled={offset === 0}
          aria-label="Previous month"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition hover:bg-rose disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <p className="text-xs font-semibold tracking-wide text-text-muted uppercase">
          {!checkIn
            ? "Select check-in date"
            : !checkOut
              ? "Select check-out date"
              : "Tap a date to change range"}
        </p>
        <button
          type="button"
          onClick={() => setOffset((o) => o + 1)}
          aria-label="Next month"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition hover:bg-rose"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {months.map((m) => (
          <div key={m.label}>
            <h3 className="mb-3 text-center font-sans text-sm font-semibold text-primary-dark">
              {m.label}
            </h3>
            <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-semibold text-text-muted">
              {WEEKDAYS.map((wd) => (
                <span key={wd} className="py-1">
                  {wd}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {m.days.map((iso, i) => {
                if (!iso) return <span key={`empty-${i}`} />;
                const disabled = iso < todayIso;
                const isStart = iso === checkIn;
                const isEnd = iso === checkOut;
                const inRange = Boolean(checkIn && checkOut && iso > checkIn && iso < checkOut);
                const dayNum = Number(iso.slice(-2));
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleSelect(iso)}
                    aria-label={iso}
                    aria-pressed={isStart || isEnd}
                    className={`flex h-10 w-full items-center justify-center text-sm font-medium transition tabular-nums ${
                      isStart || isEnd
                        ? "rounded-[10px] bg-primary font-semibold text-white"
                        : inRange
                          ? "bg-rose text-primary-dark"
                          : disabled
                            ? "cursor-not-allowed text-text-muted/35"
                            : "rounded-[10px] text-text hover:bg-sand"
                    }`}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

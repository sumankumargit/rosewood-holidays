"use client";

import { ArrowDown, ArrowUp, RotateCcw } from "lucide-react";
import { defaultHomeSections } from "@/lib/content";
import { usePreferences } from "@/lib/preferences";

export default function ConsoleContentPage() {
  const { homeSections, setHomeSections, toast } = usePreferences();

  const toggle = (id: string) => {
    setHomeSections(
      homeSections.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
    toast("Homepage section visibility updated", "success");
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= homeSections.length) return;
    const copy = [...homeSections];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    setHomeSections(copy);
    toast("Homepage section order saved", "success");
  };

  return (
    <>
      <div className="head">
        <div>
          <h1>Homepage Sections & Order</h1>
          <p className="text-xs text-[var(--adm-muted)]">
            Toggle sections on/off or reorder them — changes reflect live on the public homepage immediately.
          </p>
        </div>
        <button
          type="button"
          className="ab ghost"
          onClick={() => {
            setHomeSections(defaultHomeSections);
            toast("Reset homepage layout to default");
          }}
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.6} />
          Reset default
        </button>
      </div>

      <div className="panelbox divide-y divide-[var(--adm-border)] !p-2">
        {homeSections.map((section, idx) => (
          <div key={section.id} className="flex items-center justify-between gap-4 px-3 py-3">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
              <input
                type="checkbox"
                checked={section.enabled}
                onChange={() => toggle(section.id)}
              />
              <span className={section.enabled ? "" : "opacity-50 line-through"}>
                {idx + 1}. {section.label}
              </span>
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={`Move ${section.label} up`}
                disabled={idx === 0}
                onClick={() => move(idx, -1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--adm-border)] disabled:opacity-30"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={`Move ${section.label} down`}
                disabled={idx === homeSections.length - 1}
                onClick={() => move(idx, 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--adm-border)] disabled:opacity-30"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

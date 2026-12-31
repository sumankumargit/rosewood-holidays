"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "md" | "lg" | "full";
};

export default function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  size = "md",
}: BottomSheetProps) {
  const startY = useRef<number | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (startY.current === null) return;
    const delta = e.changedTouches[0].clientY - startY.current;
    if (delta > 90) onClose();
    startY.current = null;
  };

  const maxH = size === "full" ? "max-h-[94svh] h-[94svh]" : size === "lg" ? "max-h-[88svh]" : "max-h-[82svh]";

  return (
    <div
      className="fixed inset-0 z-[140] flex items-end justify-center md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="rw-fade-enter absolute inset-0 bg-primary-dark/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={sheetRef}
        className={`rw-sheet-enter relative z-10 flex w-full flex-col overflow-hidden rounded-t-[24px] border border-border bg-surface shadow-[var(--shadow-raised)] md:max-w-[640px] md:rounded-[24px] ${maxH}`}
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex flex-col items-center border-b border-border px-5 pt-2.5 pb-3.5"
        >
          <span
            aria-hidden="true"
            className="mb-3 h-1 w-10 rounded-full bg-border-input/50 md:hidden"
          />
          <div className="flex w-full items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-primary-dark">{title}</h2>
              {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-canvas text-text transition-colors hover:bg-rose hover:text-primary"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div className="border-t border-border bg-canvas/80 px-5 py-3.5 backdrop-blur-sm">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

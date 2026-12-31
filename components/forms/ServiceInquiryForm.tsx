"use client";

import { useState } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";

export type InquiryField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "month" | "number" | "select" | "textarea";
  options?: string[];
  placeholder?: string;
  required?: boolean;
  span?: 1 | 2;
  maxLength?: number;
};

type ServiceInquiryFormProps = {
  service: string;
  serviceKey?: string;
  title: string;
  description?: string;
  fields?: InquiryField[];
  tone?: "light" | "dark";
  submitLabel?: string;
  compact?: boolean;
};

const baseFieldClass = "h-12 w-full rounded-[12px] border px-4 text-sm transition focus:outline-2 focus:outline-gold-text";

export default function ServiceInquiryForm({
  service,
  serviceKey = "contact",
  title,
  description,
  fields = [],
  tone = "light",
  submitLabel = "Send request",
  compact = false,
}: ServiceInquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");

  const dark = tone === "dark";
  const fieldClass = `${baseFieldClass} ${
    dark
      ? "border-white/25 bg-white/[0.07] text-canvas placeholder:text-canvas/40 focus:border-[#e6c98d]"
      : "border-border-input/50 bg-canvas text-text focus:border-primary"
  }`;
  const labelClass = `mb-1.5 block text-[10px] font-bold tracking-[0.18em] uppercase ${dark ? "text-[#e6c98d]" : "text-text-muted"}`;
  const textareaClass = dark
    ? "w-full rounded-[12px] border border-white/25 bg-white/[0.07] p-4 text-sm text-canvas placeholder:text-canvas/40 focus:border-[#e6c98d] focus:outline-2 focus:outline-[#e6c98d]"
    : "w-full rounded-[12px] border border-border-input/50 bg-canvas p-4 text-sm text-text placeholder:text-text-muted/70 focus:border-primary focus:outline-2 focus:outline-gold-text";

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const entries = Object.fromEntries(new FormData(form).entries());
    setError("");
    setStatus("sending");
    const details: Record<string, string> = {};
    const detailLines: string[] = [];
    Object.entries(entries).forEach(([key, value]) => {
      if (["name", "email", "phone", "message"].includes(key)) return;
      const text = String(value || "").trim();
      if (!text) return;
      details[key] = text;
      detailLines.push(`${key}: ${text}`);
    });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(entries.name || ""),
          email: String(entries.email || ""),
          phone: String(entries.phone || ""),
          service,
          serviceKey,
          details,
          destination: String(entries.destination || entries.country || entries.city || ""),
          travelDate: String(entries.travelDate || entries.date || ""),
          message: [detailLines.join("\n"), String(entries.message || "")].filter(Boolean).join("\n\n"),
          source: `${service} page form`,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not send your request.");
      setReference(json.reference || "");
      setSummary(`${service}${entries.destination ? ` · ${entries.destination}` : ""}`);
      setStatus("done");
      form.reset();
    } catch (err) {
      setStatus("idle");
      setError((err as Error).message);
    }
  };

  if (status === "done") {
    const waText = encodeURIComponent(`Hello RoseWood Holidays, I've just sent a ${service} request (${reference}). I'd like to continue on WhatsApp.`);
    return (
      <div
        className={`rounded-[28px] border p-8 text-center ${
          dark ? "border-white/15 bg-white/[0.05] text-canvas" : "border-border bg-surface text-text"
        }`}
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full [background-image:var(--grad-burgundy)] text-canvas">
          <Check className="h-6 w-6" strokeWidth={2} />
        </span>
        <p className={`rw-overline mt-5 justify-center ${dark ? "rw-overline-light" : ""}`}>Request received</p>
        <h3 className={`mt-2 font-serif text-3xl ${dark ? "text-white" : "text-primary-dark"}`}>Reference {reference || "RWH-PENDING"}</h3>
        <p className={`mx-auto mt-2 max-w-md text-sm ${dark ? "text-[#d9c9bb]" : "text-text-muted"}`}>
          {summary}. A RoseWood travel designer will respond within 24 hours with a tailored plan and payment link options.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`https://wa.me/?text=${waText}`} target="_blank" rel="noopener noreferrer" className={`rw-btn ${dark ? "rw-btn-gold" : "rw-btn-primary"}`}>
            <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
            Continue on WhatsApp
          </a>
          <button type="button" onClick={() => setStatus("idle")} className={`rw-btn ${dark ? "rw-btn-ghost-light" : "rw-btn-secondary"}`}>
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={`rounded-[28px] border p-6 md:p-8 ${
        dark ? "border-white/15 bg-white/[0.04] backdrop-blur-md" : "border-border bg-surface shadow-[var(--shadow-resting)]"
      }`}
    >
      <p className={`rw-overline mb-3 ${dark ? "rw-overline-light" : ""}`}>Tailored request</p>
      <h3 className={`font-serif text-[32px] leading-tight ${dark ? "text-white" : "text-primary-dark"}`}>{title}</h3>
      {description && <p className={`mt-2 max-w-xl text-sm leading-relaxed ${dark ? "text-[#d9cbbd]" : "text-text-muted"}`}>{description}</p>}

      <div className={`mt-6 grid gap-4 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${service}-name`} className={labelClass}>Full name</label>
          <input id={`${service}-name`} name="name" required maxLength={80} className={fieldClass} placeholder="As per passport" />
        </div>
        <div>
          <label htmlFor={`${service}-email`} className={labelClass}>Email</label>
          <input id={`${service}-email`} name="email" type="email" required maxLength={120} className={fieldClass} placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor={`${service}-phone`} className={labelClass}>Phone / WhatsApp</label>
          <input id={`${service}-phone`} name="phone" type="tel" required maxLength={30} className={fieldClass} placeholder="+91 98xxx xxxxx" />
        </div>
        {fields.map((field) => {
          const id = `${service}-${field.name}`;
          return (
            <div key={field.name} className={field.span === 2 ? "sm:col-span-2" : undefined}>
              <label htmlFor={id} className={labelClass}>{field.label}</label>
              {field.type === "select" ? (
                <select id={id} name={field.name} required={field.required} className={`${fieldClass} appearance-none`}>
                  {(field.options || []).map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea id={id} name={field.name} rows={field.span === 2 ? 4 : 3} required={field.required} maxLength={field.maxLength || 1200} className={textareaClass} placeholder={field.placeholder} />
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type || "text"}
                  required={field.required}
                  maxLength={field.maxLength || 120}
                  placeholder={field.placeholder}
                  className={`${fieldClass} ${field.type === "month" || field.type === "date" ? (dark ? "[color-scheme:dark]" : "") : ""}`}
                />
              )}
            </div>
          );
        })}
        <div className="sm:col-span-2">
          <label htmlFor={`${service}-message`} className={labelClass}>Anything else we should know?</label>
          <textarea id={`${service}-message`} name="message" rows={3} maxLength={1200} className={textareaClass} placeholder="Occasions, preferences, pacing…" />
        </div>
      </div>

      {error && (
        <p role="alert" className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${dark ? "bg-white/10 text-[#ffd9d9]" : "bg-danger/10 text-danger"}`}>
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className={`text-[11px] leading-relaxed ${dark ? "text-[#c9b8a9]" : "text-text-muted"}`}>
          No payment now. We reply within 24 hours with availability and a payment link if you wish to proceed.
        </p>
        <button type="submit" disabled={status === "sending"} className={`rw-btn rw-btn-lg rw-shine shrink-0 disabled:opacity-60 ${dark ? "rw-btn-gold" : "rw-btn-primary"}`}>
          {status === "sending" ? "Sending…" : submitLabel}
          <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </div>
    </form>
  );
}

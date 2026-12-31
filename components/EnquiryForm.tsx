"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { FloatingInput, FloatingSelect, FloatingTextarea } from "@/components/ui/FloatingField";
import { usePreferences } from "@/lib/preferences";

export default function EnquiryForm({ subject = "Custom journey" }: { subject?: string }) {
  const { toast } = usePreferences();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("2 Adults");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-[20px] border border-success/25 bg-surface p-6 text-center shadow-[var(--shadow-resting)]">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-success" strokeWidth={1.6} />
        <h3 className="font-serif text-2xl font-semibold text-primary-dark">Enquiry received (preview)</h3>
        <p className="mt-1.5 text-sm text-text-muted">
          Thank you, {name}. Our concierge desk would follow up regarding <strong>{subject}</strong>.
        </p>
        <button type="button" onClick={() => setSent(false)} className="rw-btn rw-btn-secondary mt-5">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        try {
          const res = await fetch("/api/enquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name,
              email,
              phone,
              service: subject,
              destination: guests,
              message: notes,
              source: "Service detail enquiry",
            }),
          });
          if (!res.ok) throw new Error("send failed");
          setSent(true);
          toast("Enquiry received — our desk will respond shortly.", "success");
        } catch {
          toast("Could not send enquiry. Please try WhatsApp or email.", "error");
        }
      }}
      className="space-y-4 rounded-[20px] border border-border bg-surface p-6 shadow-[var(--shadow-resting)]"
    >
      <FloatingInput label="Full name" value={name} onChange={setName} required />
      <FloatingInput label="Email address" type="email" value={email} onChange={setEmail} required />
      <FloatingInput label="Phone / WhatsApp" type="tel" value={phone} onChange={setPhone} required />
      <FloatingSelect
        label="Travellers"
        value={guests}
        onChange={setGuests}
        options={[
          { value: "1 Adult", label: "1 Adult" },
          { value: "2 Adults", label: "2 Adults" },
          { value: "Family (2A + Children)", label: "Family (2A + Children)" },
          { value: "Group (5+)", label: "Group (5+)" },
        ]}
      />
      <FloatingTextarea label={`Dates & preferences for ${subject}`} value={notes} onChange={setNotes} />
      <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full">
        Request personalised quote
      </button>
      <p className="text-[11px] text-text-muted text-center">
        No payment required now · Preview enquiry mode
      </p>
    </form>
  );
}

"use client";
import { site } from "@/lib/site";

export default function EnquiryForm({ subject = "A holiday" }: { subject?: string }) {
  function send(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Enquiry: ${subject}\nName: ${f.get("name")}\nDates: ${f.get("dates")}\nDetails: ${f.get("details")}`;
    window.location.assign(site.whatsapp
      ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
      : `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`);
  }
  return (
    <form onSubmit={send}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Travel dates<input name="dates" /></label>
      <label>What would you like?<textarea name="details" rows={4} /></label>
      <button className="btn">{site.whatsapp ? "Send on WhatsApp" : "Send by email"}</button>
    </form>
  );
}

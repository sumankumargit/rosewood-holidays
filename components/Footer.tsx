"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { footerColumns, site } from "@/lib/site";

export default function Footer() {
  const [openCol, setOpenCol] = useState<string | null>(footerColumns[0].heading);

  return (
    <footer className="relative overflow-hidden bg-ink text-[#e9e4db]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_88%_0%,rgb(223_194_134/0.1),transparent_55%),radial-gradient(80%_80%_at_0%_100%,rgb(74_21_37/0.3),transparent_55%)]" />

      {/* Closing invitation */}
      <div className="relative border-b border-white/10">
        <div className="rw-container flex flex-col items-start justify-between gap-7 py-14 md:flex-row md:items-end md:py-20">
          <div className="max-w-2xl">
            <p className="rw-overline rw-overline-light mb-4">Private travel desk</p>
            <h2 className="font-serif text-[38px] leading-[1.04] text-white text-balance md:text-[56px]">
              Where would you like to <span className="rw-italic text-gold-light">wake up next?</span>
            </h2>
          </div>
          <Link href="/contact" className="rw-btn rw-btn-gold rw-btn-lg rw-shine shrink-0">
            Plan with our desk
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </Link>
        </div>
      </div>

      <div className="rw-container relative grid gap-10 py-12 lg:grid-cols-[1.5fr_repeat(4,1fr)] lg:py-16">
        <div className="space-y-4">
          <Link href="/" className="inline-flex rounded-[14px] bg-white px-3 py-2">
            <Image src="/logo_rosewood.png" alt={site.name} width={180} height={60} className="h-[40px] w-auto object-contain" />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            {site.tagline} Stays, curated holidays, cruises, private transfers, tickets and visa preparation handled by one desk.
          </p>
          <div className="space-y-2.5 pt-1 text-[13px] text-white/60">
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.5} />
              <a href={`mailto:${site.email}`} className="hover:text-white hover:underline"> {site.email}</a>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.5} />
              <span>{site.phone}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.5} />
              <span>{site.hours}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.5} />
              <span>{site.address}</span>
            </p>
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.heading} className="hidden lg:block">
            <h3 className="mb-4 font-sans text-[10px] font-bold tracking-[0.22em] text-gold-light uppercase">{col.heading}</h3>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] text-white/60 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="relative divide-y divide-white/10 border-y border-white/10 lg:hidden">
          {footerColumns.map((col) => {
            const open = openCol === col.heading;
            return (
              <div key={col.heading}>
                <button
                  type="button"
                  onClick={() => setOpenCol(open ? null : col.heading)}
                  aria-expanded={open}
                  className="flex min-h-[52px] w-full items-center justify-between py-3 text-left text-[11px] font-bold tracking-[0.2em] text-gold-light uppercase"
                >
                  {col.heading}
                  <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} strokeWidth={1.5} />
                </button>
                {open && (
                  <ul className="space-y-2 pb-4">
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="block py-1 text-sm text-white/60 hover:text-white">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="rw-container flex flex-col gap-3 py-6 text-[11px] tracking-wide text-white/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Preview rates and demo bookings are labelled throughout.
          </p>
          <p className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.5} />
            <span>Hosted gateway checkout planned — no card numbers are ever stored.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { footerColumns, site } from "@/lib/site";

export default function Footer() {
  const [openCol, setOpenCol] = useState<string | null>(footerColumns[0].heading);

  return (
    <footer className="bg-primary-dark text-[#f3eee7]">
      <div className="rw-gold-rule" aria-hidden="true" />

      {/* Top concierge band */}
      <div className="rw-container flex flex-col items-start justify-between gap-6 border-b border-white/12 py-12 md:flex-row md:items-center md:py-16">
        <div className="max-w-xl">
          <p className="rw-overline rw-overline-light mb-2">Private Travel Desk</p>
          <h2 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            Where would you like to wake up next?
          </h2>
        </div>
        <Link href="/contact" className="rw-btn rw-btn-gold rw-btn-lg shrink-0">
          Plan with our desk
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
        </Link>
      </div>

      {/* Main columns */}
      <div className="rw-container grid gap-10 py-12 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:py-16">
        <div className="space-y-4">
          <Link href="/" className="inline-flex rounded-[12px] bg-canvas px-3.5 py-2">
            <Image
              src="/logo_rosewood.png"
              alt={site.name}
              width={180}
              height={60}
              className="h-[40px] w-auto object-contain"
            />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-[#e6e0d8]">
            {site.tagline} Stays, curated holidays, cruises, private transfers and visa preparation handled by one desk.
          </p>
          <div className="space-y-2 pt-1 text-xs text-[#e6e0d8]">
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
              <a href={`mailto:${site.email}`} className="hover:text-white underline-offset-2 hover:underline">
                {site.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
              <span>{site.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
              <span>{site.hours}</span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
              <span>{site.address}</span>
            </p>
          </div>
        </div>

        {/* Desktop links */}
        {footerColumns.map((col) => (
          <div key={col.heading} className="hidden lg:block">
            <h3 className="mb-4 font-sans text-xs font-semibold tracking-[0.14em] text-[#e4cb93] uppercase">
              {col.heading}
            </h3>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#e6e0d8] transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Mobile/Tablet accordions */}
        <div className="divide-y divide-white/12 border-y border-white/12 lg:hidden">
          {footerColumns.map((col) => {
            const open = openCol === col.heading;
            return (
              <div key={col.heading}>
                <button
                  type="button"
                  onClick={() => setOpenCol(open ? null : col.heading)}
                  aria-expanded={open}
                  className="flex min-h-[52px] w-full items-center justify-between py-3 text-left text-xs font-semibold tracking-[0.14em] text-[#e4cb93] uppercase"
                >
                  {col.heading}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
                    strokeWidth={1.5}
                  />
                </button>
                {open && (
                  <ul className="space-y-2 pb-4">
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="block py-1 text-sm text-[#e6e0d8] hover:text-white"
                        >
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

      {/* Bottom legal & payments note */}
      <div className="border-t border-white/12">
        <div className="rw-container flex flex-col gap-3 py-6 text-xs text-[#e6e0d8]/90 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Sample preview rates and demo bookings are labeled throughout.</p>
          <p className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
            <span>Hosted gateway checkout planned (UPI, Cards & Netbanking — no card numbers stored)</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

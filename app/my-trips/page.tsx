"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { Briefcase, LogOut, Printer } from "lucide-react";
import { formatShortDate } from "@/lib/format";
import { usePreferences } from "@/lib/preferences";

export default function MyTripsPage() {
  const { user, logoutDemo, trips, formatPrice } = usePreferences();

  return (
    <div className="bg-canvas pt-[104px] pb-20">
      <div className="rw-container max-w-4xl space-y-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="rw-overline mb-2">Traveller Workspace</p>
            <h1 className="rw-h1 text-primary-dark">My Trips</h1>
            <p className="mt-1 text-sm text-text-muted">
              {user ? `Signed in as ${user.name} (${user.email}) · Demo session` : "Demo trips created during preview checkout appear below."}
            </p>
          </div>
          {user ? (
            <button type="button" onClick={logoutDemo} className="rw-btn rw-btn-secondary">
              <LogOut className="h-4 w-4" strokeWidth={1.6} />
              Sign out
            </button>
          ) : (
            <Link href="/login" className="rw-btn rw-btn-primary">Sign in (demo)</Link>
          )}
        </header>

        {trips.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-border-input bg-surface p-12 text-center">
            <Briefcase className="mx-auto mb-3 h-10 w-10 text-gold-text" strokeWidth={1.5} />
            <h2 className="font-serif text-2xl font-semibold text-primary-dark">No trips booked yet</h2>
            <p className="mt-2 text-sm text-text-muted">
              Explore stays or holiday packages and complete the preview checkout to see your voucher here.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/hotels" className="rw-btn rw-btn-primary">Browse hotels</Link>
              <Link href="/holiday-packages" className="rw-btn rw-btn-secondary">Explore packages</Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {trips.map((trip) => (
              <article key={trip.id} className="rw-card grid gap-4 overflow-hidden p-5 sm:grid-cols-[160px_1fr_auto] sm:items-center">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-sand">
                  <Image src={trip.image} alt={trip.title} fill sizes="160px" className="object-cover" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-primary">{trip.id}</span>
                    <span className="rounded-full bg-success/12 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                      {trip.status}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-primary-dark">{trip.title}</h2>
                  <p className="text-xs text-text-muted">
                    {trip.service} · {formatShortDate(trip.checkIn)}
                    {trip.checkOut ? ` – ${formatShortDate(trip.checkOut)}` : ""} · {trip.guests}
                  </p>
                </div>
                <div className="flex flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <p className="rw-price text-xl text-primary-dark">{formatPrice(trip.totalAmount)}</p>
                  <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                    <Printer className="h-3.5 w-3.5" strokeWidth={1.6} />
                    Print
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

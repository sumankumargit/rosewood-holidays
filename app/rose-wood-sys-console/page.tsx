"use client";

import Link from "next/link";
import { ArrowRight, Building2, CarFront, Compass, FileCheck2, Luggage, Mail, Plus, Ship, Ticket } from "lucide-react";
import { useData } from "@/components/admin/useData";

const DESK_LINKS = [
  { label: "Hotels", href: "/desk/hotels", icon: Building2 },
  { label: "Packages", href: "/desk/packages", icon: Luggage },
  { label: "Transfers", href: "/desk/transfers", icon: CarFront },
  { label: "Tours & activities", href: "/desk/tours", icon: Compass },
  { label: "Experiences & tickets", href: "/desk/experiences", icon: Ticket },
  { label: "Cruises", href: "/desk/cruises", icon: Ship },
  { label: "Visas", href: "/desk/visa", icon: FileCheck2 },
  { label: "Contact", href: "/desk/contact", icon: Mail },
];

const STATUS_COLORS: Record<string, string> = {
  New: "#7a5a1f",
  Contacted: "#9c6b12",
  Quoted: "#3c3577",
  Confirmed: "#2f6b46",
  Cancelled: "#a3262a",
};

export default function Dashboard() {
  const mine = useData("hotels").rows || [];
  const api = useData("api").rows || [];
  const records = useData("records").rows || [];
  const users = useData("users").rows || [];
  const team = useData("team").rows || [];

  const countStatus = (status: string) => records.filter((r) => r.status === status).length;
  const statusBars = ["New", "Contacted", "Quoted", "Confirmed", "Cancelled"].map((label) => ({
    label,
    count: countStatus(label),
    color: STATUS_COLORS[label],
  }));
  const maxBar = Math.max(1, ...statusBars.map((b) => b.count));

  return (
    <>
      <div className="head">
        <div>
          <h1>Operations dashboard</h1>
          <p className="text-xs text-[var(--adm-muted)]">
            Live figures from stored records. Sample records are labelled honestly.
          </p>
        </div>
        <Link className="ab" href="/rose-wood-sys-console/hotels/new">
          <Plus className="h-4 w-4" strokeWidth={1.8} />
          Add hotel
        </Link>
      </div>

      <div className="stats">
        {[
          ["Total requests", records.length],
          ["New this week", records.filter((r) => r.status === "New").length],
          ["Website users", users.length],
          ["Team members", team.length],
          ["Published hotels", mine.length + api.length],
        ].map(([label, val]) => (
          <div key={String(label)} className="panelbox !p-4">
            <b className="block text-[28px] font-semibold text-[#4e1024] tabular-nums">{val as number}</b>
            <span className="text-xs text-[var(--adm-muted)]">{label}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <section className="panelbox space-y-4 lg:col-span-5">
          <h2 className="!text-xl">Records by status</h2>
          <div className="space-y-3 pt-1">
            {statusBars.map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span>{bar.label}</span>
                  <span className="tabular-nums">{bar.count}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--adm-surface-alt)]">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(bar.count / maxBar) * 100}%`, backgroundColor: bar.color }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panelbox space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="!text-xl">Latest activity</h2>
            <Link href="/rose-wood-sys-console/bookings" className="inline-flex items-center gap-1 text-xs font-semibold text-[#4e1024] hover:underline">
              Manage all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="scroll !max-h-[300px] !overflow-auto">
            <table>
              <thead>
                <tr><th>Ref</th><th>Guest</th><th>Service</th><th>Status</th></tr>
              </thead>
              <tbody>
                {records.slice(0, 8).map((r) => (
                  <tr key={r.id}>
                    <td className="font-semibold">{r.id}</td>
                    <td>{r.name}</td>
                    <td>{r.service || r.hotel}</td>
                    <td><span className="tag">{r.status}</span></td>
                  </tr>
                ))}
                {records.length === 0 && (
                  <tr><td colSpan={4} className="text-center text-xs text-[var(--adm-muted)]">No records yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="panelbox space-y-4">
        <h2 className="!text-xl">Service desks</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DESK_LINKS.map((desk) => (
            <Link
              key={desk.href}
              href={`/rose-wood-sys-console${desk.href}`}
              className="flex items-center gap-3 rounded-2xl border border-[var(--adm-border)] bg-[var(--adm-bg)] px-4 py-3.5 text-sm font-medium transition hover:border-[#c6a15a] hover:text-[#4e1024]"
            >
              <desk.icon className="h-4.5 w-4.5 text-[#7a5a1f]" strokeWidth={1.6} />
              {desk.label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

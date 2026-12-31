"use client";

import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { useData } from "@/components/admin/useData";

export default function Dashboard() {
  const mine = useData("hotels").rows || [];
  const api = useData("api").rows || [];
  const records = useData("records").rows || [];

  const countKind = (kind: string) => records.filter((r) => r.kind === kind).length;
  const countStatus = (status: string) => records.filter((r) => r.status === status).length;

  const stats = [
    ["Manual Hotels", mine.length],
    ["API Hotels (Read-only)", api.length],
    ["Bookings", countKind("Booking")],
    ["Queries", countKind("Query")],
    ["Cancellations", countKind("Cancellation")],
  ];

  const statusBars = [
    { label: "New", count: countStatus("New"), color: "#7A5C22" },
    { label: "Quoted", count: countStatus("Quoted"), color: "#9C4E12" },
    { label: "Confirmed", count: countStatus("Confirmed"), color: "#2E6F40" },
    { label: "Cancelled", count: countStatus("Cancelled"), color: "#A62626" },
  ];
  const maxBar = Math.max(1, ...statusBars.map((b) => b.count));

  return (
    <>
      <div className="head">
        <div>
          <h1>Operations Dashboard</h1>
          <p className="text-xs text-[var(--adm-muted)]">
            Live figures from stored JSON repositories. Sample records labeled honestly.
          </p>
        </div>
        <Link className="ab" href="/rose-wood-sys-console/hotels/new">
          <Plus className="h-4 w-4" strokeWidth={1.8} />
          Add hotel
        </Link>
      </div>

      <div className="stats">
        {stats.map(([label, val]) => (
          <div key={String(label)}>
            <b>{val}</b>
            <span className="text-xs text-[var(--adm-muted)]">{label}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <section className="panelbox lg:col-span-5 space-y-4">
          <h2 className="!text-xl">Records by Status</h2>
          <div className="space-y-3 pt-1">
            {statusBars.map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span>{bar.label}</span>
                  <span className="tabular-nums">{bar.count}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--adm-surface-alt)]">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${(bar.count / maxBar) * 100}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panelbox lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="!text-xl">Latest Activity</h2>
            <Link href="/rose-wood-sys-console/bookings" className="inline-flex items-center gap-1 text-xs font-semibold text-[#5b1325] hover:underline">
              Manage all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Type</th>
                  <th>Property</th>
                  <th>Guest</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {records.slice(0, 6).map((r) => (
                  <tr key={r.id}>
                    <td className="font-semibold">{r.id}</td>
                    <td>{r.kind}</td>
                    <td>{r.hotel}</td>
                    <td>{r.name}</td>
                    <td><span className="tag">{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

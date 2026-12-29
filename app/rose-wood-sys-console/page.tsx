"use client";
import Link from "next/link";
import { useData } from "@/components/admin/useData";

export default function Dashboard() {
  const mine = useData("hotels").rows || [];
  const api = useData("api").rows || [];
  const records = useData("records").rows || [];
  const count = (kind: string) => records.filter((r) => r.kind === kind).length;
  const stats = [["My hotels", mine.length], ["API hotels", api.length], ["Bookings", count("Booking")], ["Queries", count("Query")], ["Cancellations", count("Cancellation")]];
  return (
    <>
      <div className="head"><h1>Dashboard</h1><Link className="ab" href="/rose-wood-sys-console/hotels/new">Add hotel</Link></div>
      <div className="stats">{stats.map(([n, v]) => <div key={n}><b>{v}</b>{n}</div>)}</div>
      <h2>Latest activity</h2>
      <div className="scroll"><table><tbody>
        {records.slice(0, 6).map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.kind}</td><td>{r.hotel}</td><td>{r.name}</td><td><span className="tag">{r.status}</span></td></tr>)}
      </tbody></table></div>
    </>
  );
}

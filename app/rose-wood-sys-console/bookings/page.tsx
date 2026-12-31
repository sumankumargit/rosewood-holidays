"use client";
import { useEffect, useState } from "react";
import { Row, useData } from "@/components/admin/useData";

const statuses = ["New", "Quoted", "Confirmed", "Cancelled"];

export default function Bookings() {
  const { rows, save, error } = useData("records");
  const [kind, setKind] = useState("All");
  const [hotel, setHotel] = useState("");
  const [open, setOpen] = useState<Row | null>(null);
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setHotel(new URLSearchParams(location.search).get("hotel") || "");
    });
    return () => window.cancelAnimationFrame(id);
  }, []);
  const list = (rows || []).filter((r) => (kind === "All" || r.kind === kind) && (!hotel || r.hotelId === hotel));
  const set = (k: string, v: string) => setOpen((o) => o && { ...o, [k]: v });

  async function update() {
    const old = rows!.find((r) => r.id === open!.id)!;
    const note = `${new Date().toLocaleString()}: ${old.status} to ${open!.status}, ${open!.executive || "unassigned"}`;
    if (await save(rows!.map((r) => (r.id === open!.id ? { ...open, history: [note, ...(open!.history || [])] } : r)))) setOpen(null);
  }

  return (
    <>
      <div className="head"><h1>Bookings and queries</h1>{hotel && <button className="ab ghost" onClick={() => setHotel("")}>Show all hotels</button>}</div>
      <div className="tabs">{["All", "Booking", "Query", "Cancellation"].map((k) => <button key={k} data-on={k === kind} onClick={() => setKind(k)}>{k}</button>)}</div>
      {error && <p className="err">{error}</p>}
      <div className="scroll"><table>
        <thead><tr><th>Reference</th><th>Type</th><th>Source</th><th>Hotel</th><th>Guest</th><th>Status</th><th /></tr></thead>
        <tbody>{list.map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.kind}</td><td>{r.source}</td><td>{r.hotel}</td><td>{r.name}</td><td><span className="tag">{r.status}</span></td><td><button className="link" onClick={() => setOpen(r)}>Manage</button></td></tr>)}</tbody>
      </table></div>
      {open && (
        <div className="drawer" role="dialog" aria-label={open.id}>
          <div className="head"><h2>{open.id}</h2><button className="link" onClick={() => setOpen(null)}>Close</button></div>
          <dl>{["name", "email", "phone", "nationality", "adults", "children", "childAges", "checkIn", "checkOut", "amount", "payment", "lead", "request"].map((k) => <div key={k}><dt>{k}</dt><dd>{open[k] || "None"}</dd></div>)}</dl>
          <label>Status<select value={open.status} onChange={(e) => set("status", e.target.value)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label>Operations executive<input value={open.executive || ""} onChange={(e) => set("executive", e.target.value)} /></label>
          <label>Internal remarks<textarea rows={3} value={open.remarks || ""} onChange={(e) => set("remarks", e.target.value)} /></label>
          <button className="ab" onClick={update}>Save changes</button>
          <ul>{(open.history || []).map((h: string) => <li key={h}>{h}</li>)}</ul>
        </div>
      )}
    </>
  );
}

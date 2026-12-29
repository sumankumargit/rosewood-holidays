"use client";
import Link from "next/link";
import { useState } from "react";
import { useData } from "@/components/admin/useData";

const base = "/rose-wood-sys-console/hotels";

export default function Hotels() {
  const { rows, save, error } = useData("hotels");
  const [q, setQ] = useState("");
  const list = (rows || []).filter((h) => `${h.title} ${h.place}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="head"><h1>My hotels</h1><Link className="ab" href={`${base}/new`}>Add hotel</Link></div>
      <input type="search" placeholder="Search by name or city" aria-label="Search hotels" value={q} onChange={(e) => setQ(e.target.value)} />
      {error && <p className="err" role="alert">{error}</p>}
      <div className="scroll"><table>
        <thead><tr><th>Property</th><th>City</th><th>Type</th><th>Rate</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{list.map((h) => (
          <tr key={h.id}><td>{h.title}</td><td>{h.place}</td><td>{h.propertyType}</td><td>{h.price ? `${h.currency || "INR"} ${h.price}` : "Not set"}</td><td><span className="tag">{h.status}</span></td>
            <td><Link href={`${base}/${h.id}`}>View and edit</Link>{" "}
              <button className="link" onClick={() => confirm(`Delete ${h.title}?`) && save(rows!.filter((x) => x.id !== h.id))}>Delete</button></td></tr>
        ))}</tbody>
      </table></div>
      {rows && !list.length && <p>No hotels match.</p>}
    </>
  );
}

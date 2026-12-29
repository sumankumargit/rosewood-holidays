"use client";
import Link from "next/link";
import { useData } from "@/components/admin/useData";

export default function ApiHotels() {
  const api = useData("api").rows || [];
  const records = useData("records").rows || [];
  return (
    <>
      <h1>API hotels</h1>
      <p>Supplier details are read only. Manage their bookings and queries under Bookings.</p>
      <div className="cardsrow">{api.map((h) => (
        <article className="panelbox" key={h.id}>
          <span className="photo" style={{ backgroundImage: `url("${h.image}")` }} />
          <h2>{h.title}</h2>
          <p>{h.place}. {h.stars} star. Supplier: {h.supplier}</p>
          <p>{h.currency} {h.price} per night. Last sync: {h.synced}</p>
          <p>{records.filter((r) => r.hotelId === h.id).length} related records</p>
          <Link href={`/rose-wood-sys-console/bookings?hotel=${h.id}`}>See bookings and queries</Link>
        </article>
      ))}</div>
    </>
  );
}

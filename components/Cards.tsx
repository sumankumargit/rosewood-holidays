import Link from "next/link";
import type { Item } from "@/lib/types";

export default function Cards({ items, base }: { items: Item[]; base: string }) {
  return (
    <div className="grid">
      {items.map((i) => (
        <Link key={i.slug} href={`${base}/${i.slug}`} className="card">
          <span className="pic" style={{ backgroundImage: `url("${i.image}")` }} />
          <h3>{i.title}</h3>
          <p>{i.summary}</p>
          <small>{i.place}, {i.length.toLowerCase()}</small>
        </Link>
      ))}
    </div>
  );
}

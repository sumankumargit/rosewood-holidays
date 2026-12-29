"""RoseWood admin console add-on. Run in the project root:  python build_admin.py
Open http://localhost:3000/rose-wood-sys-console  (any email and password)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
C = "app/rose-wood-sys-console"
F = {}

F["lib/hotel-fields.ts"] = r'''// "key|Label|type|options"  types: text number date area select multi check images
export const sections: [string, string[]][] = [
  ["Identity", ["title|Property name|text", "slug|URL slug|text", "status|Status|select|Draft,Published", "propertyType|Property type|select|Hotel,Resort,Villa,Homestay,Hostel", "stars|Star category|select|3,4,5,2,1", "starSource|Rating source|select|Official,Self-declared", "chain|Chain or brand|text", "badges|Badges|multi|Couple friendly,Family friendly,Eco,Hygiene assured,Loyalty eligible", "summary|Short description|area", "about|Full description|area"]],
  ["Media", ["image|Cover photo|images", "exterior|Exterior|images", "roomPhotos|Rooms|images", "bathroom|Bathrooms|images", "dining|Dining|images", "lobby|Lobby|images", "video|Video or virtual tour link|text"]],
  ["Location", ["address|Street address|area", "locality|Locality|text", "place|City|text", "country|Country|text", "pincode|PIN or postal code|text", "latitude|Latitude|number", "longitude|Longitude|number", "mapLink|Map link|text", "distAirport|Airport (km)|number", "distRail|Railway station (km)|number", "distBus|Bus terminal (km)|number", "distCentre|City centre (km)|number", "distHospital|Hospital (km)|number", "landmarks|Highways and landmarks|area"]],
  ["Ratings", ["rating|Score out of 5|number", "ratingTier|Verbal tier|select|,Excellent,Very Good,Good,Average", "reviewCount|Review count|number", "cleanliness|Cleanliness|number", "staff|Staff|number", "locationScore|Location|number", "value|Value for money|number", "food|Food|number", "reviews|Guest reviews, traveller type and replies|area"]],
  ["Pricing", ["currency|Currency|select|INR,USD,AED,EUR", "mrp|Original nightly rate|number", "price|Selling nightly rate|number", "gst|GST or local tax %|number", "serviceFee|Service fee|number", "resortFee|Resort fee|number", "payment|Payment options|multi|Pay online,Pay at hotel,Book with zero payment", "offers|Bank offers and promo codes|area", "loyalty|Loyalty points|text"]],
  ["Amenities", ["includes|Highlights|multi|Breakfast,Beach access,Spa,Pool,Family rooms,Water sports", "inRoom|In room|multi|AC,Wi-Fi,TV,Minibar,Tea and coffee,Work desk,Balcony,Safe", "onProperty|On property|multi|Pool,Spa,Gym,Restaurant,Bar,Parking,EV charging,Banquet hall,Airport transfer,24h front desk,Room service"]],
  ["Policies", ["checkIn|Check-in time|text", "checkOut|Check-out time|text", "idRules|ID requirements|area", "earlyLate|Early check-in, late check-out|area", "cancellation|Cancellation type|select|Free cancellation,Partial refund,Non-refundable", "cutoff|Free cancellation cutoff (hours)|number", "refundTiers|Refund tiers|area", "smoking|Smoking allowed|check", "pets|Pets allowed|check", "unmarried|Unmarried couples allowed|check", "visitors|Visitors allowed|check", "deposit|Damage deposit|text", "invoicing|Invoicing details|area"]],
  ["Operations", ["internalId|Internal property ID|text", "rateCodes|Room rate codes|text", "syncStatus|Channel manager sync|select|Not connected,Synced,Failed", "commission|Commission %|number", "netRate|Net rate|number", "allotment|Allotment (rooms)|number", "releaseDays|Release window (days)|number", "fxRule|FX rule|text", "blackout|Blackout dates|area", "remarks|Internal remarks|area"]],
];
export const roomFields = ["name|Room category|text", "bed|Bed setup|select|King,Queen,Twin,Bunk", "size|Size (sq ft)|number", "view|View|text", "adults|Max adults|number", "children|Max children|number", "extraBed|Extra bed rule|text", "meal|Meal plan|select|Room only,Breakfast,Half board,All inclusive", "rate|Nightly rate|number", "inventory|Rooms available|number"];
'''

F["lib/store.ts"] = r'''import { promises as fs } from "fs";
import path from "path";

const files = { hotels: "data/admin/manual-hotels.json", api: "data/admin/api-hotels.json", records: "data/admin/records.json" };
export type Name = keyof typeof files;
export const isName = (n: string): n is Name => n in files;
export const read = async (n: Name) => JSON.parse(await fs.readFile(path.join(process.cwd(), files[n]), "utf8"));
const save = (file: string, data: unknown) => fs.writeFile(path.join(process.cwd(), file), JSON.stringify(data, null, 2) + "\n");

export async function write(n: "hotels" | "records", data: Record<string, unknown>[]) {
  if (n === "hotels") {
    const live = data.filter((h) => h.status === "Published").map((h) => ({
      slug: h.slug, title: h.title, place: h.place || "", length: "Flexible stay", summary: h.summary || "",
      includes: h.includes || [], image: (h.image as string[] | undefined)?.[0] || "",
    }));
    if (!live.length) throw new Error("Keep at least one hotel published.");
    await save("data/hotels.json", live);
  }
  await save(files[n], data);
}
'''

F["app/api/console/[name]/route.ts"] = r'''import { isName, read, write } from "@/lib/store";

type Ctx = { params: Promise<{ name: string }> };
// No real auth yet, so the console API only works in development.
const off = () => process.env.NODE_ENV === "production";

export async function GET(_: Request, { params }: Ctx) {
  const { name } = await params;
  if (off() || !isName(name)) return new Response("Not found", { status: 404 });
  return Response.json(await read(name));
}

export async function PUT(req: Request, { params }: Ctx) {
  const { name } = await params;
  if (off() || (name !== "hotels" && name !== "records")) return Response.json({ error: "Read only" }, { status: 403 });
  try {
    const data = await req.json();
    if (!Array.isArray(data)) throw new Error("Invalid data");
    await write(name, data);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 400 });
  }
}
'''

F["app/api/console/upload/route.ts"] = r'''import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";

const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const file = (await req.formData()).get("file");
  if (!(file instanceof File) || !types[file.type] || file.size > 5_000_000)
    return Response.json({ error: "Use a JPG, PNG or WebP under 5 MB." }, { status: 400 });
  const name = `${randomUUID()}.${types[file.type]}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return Response.json({ url: `/uploads/${name}` });
}
'''

F["components/admin/useData.ts"] = r'''"use client";
import { useEffect, useState } from "react";

export type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export function useData(name: "hotels" | "api" | "records") {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch(`/api/console/${name}`).then((r) => r.json()).then(setRows).catch(() => setError("Could not load data."));
  }, [name]);
  async function save(next: Row[]) {
    const r = await fetch(`/api/console/${name}`, { method: "PUT", body: JSON.stringify(next) });
    if (!r.ok) { setError((await r.json()).error); return false; }
    setRows(next); setError(""); return true;
  }
  return { rows, save, error };
}
'''

F["components/admin/Shell.tsx"] = r'''"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const base = "/rose-wood-sys-console";
const nav = [["Dashboard", ""], ["My hotels", "/hotels"], ["API hotels", "/api-hotels"], ["Bookings", "/bookings"]];

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => setUser(sessionStorage.getItem("rw-user") || ""), []);
  if (user === null) return <div className="adm" />;
  if (!user) return (
    <div className="adm login">
      <form onSubmit={(e) => { e.preventDefault(); const u = String(new FormData(e.currentTarget).get("email")); sessionStorage.setItem("rw-user", u); setUser(u); }}>
        <Image src="/logo_rosewood.png" alt="RoseWood Holidays" width={360} height={120} />
        <h1>Operations console</h1>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        <button className="ab">Sign in</button>
      </form>
    </div>
  );
  return (
    <div className="adm">
      <aside>
        <b>RoseWood</b>
        {nav.map(([name, p]) => <Link key={name} href={base + p} data-on={p ? path.startsWith(base + p) : path === base}>{name}</Link>)}
        <Link href="/">View website</Link>
        <button onClick={() => { sessionStorage.removeItem("rw-user"); setUser(""); }}>Sign out</button>
      </aside>
      <div className="work">{children}</div>
    </div>
  );
}
'''

F["components/admin/Field.tsx"] = r'''"use client";
import type { Row } from "./useData";

export default function Field({ def, data, set }: { def: string; data: Row; set: (k: string, v: unknown) => void }) {
  const [key, label, type, opts = ""] = def.split("|");
  const v = data[key];
  const list: string[] = Array.isArray(v) ? v : [];
  const options = opts.split(",");
  if (type === "check") return <label className="tick"><input type="checkbox" checked={!!v} onChange={(e) => set(key, e.target.checked)} />{label}</label>;
  if (type === "multi") return (
    <fieldset className="full"><legend>{label}</legend>
      {[...new Set([...options, ...list])].map((o) => (
        <label key={o} className="chip"><input type="checkbox" checked={list.includes(o)} onChange={(e) => set(key, e.target.checked ? [...list, o] : list.filter((x) => x !== o))} />{o}</label>
      ))}
    </fieldset>
  );
  async function upload(files: FileList | null) {
    const urls = [...list];
    for (const file of Array.from(files || [])) {
      const body = new FormData(); body.append("file", file);
      const res = await (await fetch("/api/console/upload", { method: "POST", body })).json();
      if (res.url) urls.push(res.url); else alert(res.error);
    }
    set(key, urls);
  }
  if (type === "images") return (
    <fieldset className="full"><legend>{label}</legend>
      <div className="thumbs">{list.map((u) => <button type="button" key={u} title="Remove photo" style={{ backgroundImage: `url("${u}")` }} onClick={() => set(key, list.filter((x) => x !== u))}>×</button>)}</div>
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => upload(e.target.files)} />
    </fieldset>
  );
  return (
    <label className={type === "area" ? "full" : ""}>{label}
      {type === "area" ? <textarea rows={3} value={v ?? ""} onChange={(e) => set(key, e.target.value)} />
        : type === "select" ? <select value={v ?? options[0]} onChange={(e) => set(key, e.target.value)}>{options.map((o) => <option key={o}>{o}</option>)}</select>
        : <input type={type} step="any" value={v ?? ""} onChange={(e) => set(key, e.target.value)} />}
    </label>
  );
}
'''

F["components/admin/HotelEditor.tsx"] = r'''"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { roomFields, sections } from "@/lib/hotel-fields";
import Field from "./Field";
import { Row, useData } from "./useData";

export default function HotelEditor({ id }: { id?: string }) {
  const router = useRouter();
  const { rows, save, error } = useData("hotels");
  const [data, setData] = useState<Row>({ status: "Draft", rooms: [] });
  const [tab, setTab] = useState(0);
  const [problem, setProblem] = useState("");
  useEffect(() => { const found = rows?.find((h) => h.id === id); if (found) setData(found); }, [rows, id]);
  if (!rows) return <p>{error || "Loading"}</p>;
  if (id && !rows.some((h) => h.id === id)) return <p>Hotel not found.</p>;
  const set = (k: string, v: unknown) => setData((d) => ({ ...d, [k]: v }));
  const rooms: Row[] = data.rooms || [];
  const tabs = [...sections.map((s) => s[0]), "Rooms"];

  async function submit() {
    const slug = String(data.slug || data.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!data.title || !data.place || !slug) return setProblem("Property name and city are required.");
    if (rows!.some((h) => h.slug === slug && h.id !== id)) return setProblem("That URL slug is already used.");
    setProblem("");
    const hotel = { ...data, slug, id: id || `H-${Date.now()}`, updated: new Date().toISOString() };
    if (await save(id ? rows!.map((h) => (h.id === id ? hotel : h)) : [hotel, ...rows!])) router.push("/rose-wood-sys-console/hotels");
  }

  return (
    <>
      <div className="head"><h1>{id ? "Edit hotel" : "Add hotel"}</h1><button className="ab" onClick={submit}>Save hotel</button></div>
      {(problem || error) && <p className="err" role="alert">{problem || error}</p>}
      <div className="tabs">{tabs.map((t, i) => <button key={t} data-on={i === tab} onClick={() => setTab(i)}>{t}</button>)}</div>
      {tab < sections.length ? (
        <div className="panelbox form">{sections[tab][1].map((def) => <Field key={def} def={def} data={data} set={set} />)}</div>
      ) : (
        <>
          {rooms.map((room, n) => (
            <div className="panelbox form" key={n}>
              {roomFields.map((def) => <Field key={def} def={def} data={room} set={(k, v) => set("rooms", rooms.map((r, i) => (i === n ? { ...r, [k]: v } : r)))} />)}
              <button className="ab ghost" onClick={() => set("rooms", rooms.filter((_, i) => i !== n))}>Remove room</button>
            </div>
          ))}
          <button className="ab ghost" onClick={() => set("rooms", [...rooms, {}])}>Add room type</button>
        </>
      )}
      <div className="head">
        <button className="ab ghost" disabled={tab === 0} onClick={() => setTab(tab - 1)}>Previous</button>
        <button className="ab ghost" disabled={tab === tabs.length - 1} onClick={() => setTab(tab + 1)}>Next</button>
      </div>
    </>
  );
}
'''

F[C + "/layout.tsx"] = r'''import type { Metadata } from "next";
import Shell from "@/components/admin/Shell";
import "./admin.css";

export const metadata: Metadata = { title: "Operations console", robots: { index: false, follow: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
'''

F[C + "/page.tsx"] = r'''"use client";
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
'''

F[C + "/hotels/page.tsx"] = r'''"use client";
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
'''

F[C + "/hotels/new/page.tsx"] = r'''import HotelEditor from "@/components/admin/HotelEditor";

export default function NewHotel() {
  return <HotelEditor />;
}
'''

F[C + "/hotels/[id]/page.tsx"] = r'''import HotelEditor from "@/components/admin/HotelEditor";

export default async function EditHotel({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <HotelEditor id={id} />;
}
'''

F[C + "/api-hotels/page.tsx"] = r'''"use client";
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
'''

F[C + "/bookings/page.tsx"] = r'''"use client";
import { useEffect, useState } from "react";
import { Row, useData } from "@/components/admin/useData";

const statuses = ["New", "Quoted", "Confirmed", "Cancelled"];

export default function Bookings() {
  const { rows, save, error } = useData("records");
  const [kind, setKind] = useState("All");
  const [hotel, setHotel] = useState("");
  const [open, setOpen] = useState<Row | null>(null);
  useEffect(() => setHotel(new URLSearchParams(location.search).get("hotel") || ""), []);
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
'''

F[C + "/admin.css"] = r'''body:has(.adm){padding:0}
body:has(.adm) .topbar,body:has(.adm) .tabbar,body:has(.adm) footer{display:none}
.adm{min-height:100vh;display:grid;grid-template-columns:230px minmax(0,1fr);background:#f6f2ef;font-weight:400;font-size:.95rem}
.adm aside{background:var(--deep);color:var(--ivory);padding:1.5rem 1rem;display:flex;flex-direction:column;gap:.3rem;position:sticky;top:0;height:100vh}
.adm aside b{font:600 1.8rem 'Cormorant Garamond',serif;margin-bottom:1.5rem}
.adm aside a,.adm aside button{padding:.65rem .8rem;border-radius:8px;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer}
.adm aside [data-on=true],.adm aside a:hover{background:var(--rose)}
.work{padding:2rem;display:grid;gap:1.2rem;align-content:start}
.adm h1{font-size:2.3rem;max-width:none}.adm h2{font-size:1.6rem;margin:0}
.head{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap}
.ab{background:var(--rose);color:#fff;border:1px solid var(--rose);border-radius:8px;padding:.65rem 1.2rem;font:inherit;cursor:pointer;justify-self:start}
.ab.ghost{background:#fff;color:var(--rose)}.ab:disabled{opacity:.4}
.link{background:none;border:0;color:var(--rose);font:inherit;text-decoration:underline;cursor:pointer}
.work td a{color:var(--rose);text-decoration:underline}
.adm select{width:100%;padding:.8rem;border:1px solid var(--line);border-radius:6px;font:inherit;background:#fff}
.stats,.cardsrow{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}
.cardsrow{grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr))}
.stats div,.panelbox{background:#fff;border:1px solid var(--line);border-radius:12px;padding:1.3rem}
.stats b{display:block;font:600 2.6rem 'Cormorant Garamond',serif;color:var(--rose)}
.photo{display:block;height:170px;border-radius:8px;background:var(--blush) center/cover;margin-bottom:1rem}
.scroll{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:12px}
.adm table{width:100%;border-collapse:collapse;white-space:nowrap}
.adm th,.adm td{text-align:left;padding:.8rem 1rem;border-bottom:1px solid var(--line)}
.tag{background:var(--blush);color:var(--rose);padding:.2rem .7rem;border-radius:20px;font-size:.82rem}
.tabs{display:flex;gap:.4rem;overflow-x:auto}
.tabs button{border:1px solid var(--line);background:#fff;border-radius:30px;padding:.45rem 1rem;font:inherit;cursor:pointer;white-space:nowrap}
.tabs [data-on=true]{background:var(--deep);color:#fff}
.form{grid-template-columns:repeat(auto-fit,minmax(230px,1fr));align-items:start}
.full{grid-column:1/-1}
.adm fieldset{border:1px solid var(--line);border-radius:8px;padding:.8rem;min-width:0}
.adm .chip,.adm .tick{display:inline-flex;align-items:center;gap:.4rem;margin:.2rem .4rem .2rem 0}
.adm .chip{border:1px solid var(--line);border-radius:30px;padding:.25rem .8rem}
.adm input[type=checkbox]{width:auto;accent-color:var(--rose)}
.thumbs{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:.6rem}
.thumbs button{width:110px;height:80px;border:0;border-radius:6px;background:center/cover;color:#fff;font-size:1.4rem;text-shadow:0 0 6px #000;cursor:pointer}
.err{color:#a3142b;background:#fdecee;padding:.7rem 1rem;border-radius:8px}
.drawer{position:fixed;inset:0 0 0 auto;width:min(440px,100%);overflow:auto;background:var(--ivory);box-shadow:-20px 0 60px #0004;padding:1.5rem;display:grid;gap:1rem;align-content:start;z-index:50}
.drawer dl{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}.drawer dt{color:#7a666c;text-transform:capitalize}.drawer dd{overflow-wrap:anywhere}
.adm.login{display:flex;align-items:center;justify-content:center;padding:1rem;background:var(--deep)}
.login form{width:min(400px,100%);background:var(--ivory);padding:2rem;border-radius:16px}
.login img{width:auto;height:70px;max-width:100%;object-fit:contain;justify-self:center}
.login h1{font-size:2rem;text-align:center}.login .ab{justify-self:stretch}
@media(max-width:800px){.adm{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr}.adm aside{flex-direction:row;height:auto;overflow-x:auto;white-space:nowrap;padding:.6rem;z-index:10}.adm aside b{display:none}.work{padding:1rem}}
'''


def pic(i):
    return f"https://images.unsplash.com/photo-{i}?auto=format&fit=crop&w=1400&q=80"


def seed(path, data):
    """Sample data is written once, so your edits survive a re-run."""
    target = ROOT / path
    if not target.exists():
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(json.dumps(data, indent=2), encoding="utf-8")


def main():
    public = ROOT / "data" / "hotels.json"
    if not public.exists():
        raise SystemExit("data/hotels.json not found. Run this in your project root.")
    for path, text in F.items():
        target = ROOT / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8", newline="\n")

    extra = dict(status="Published", propertyType="Resort", stars="5", currency="INR", price="18500", mrp="22000", gst="18",
                 checkIn="14:00", checkOut="12:00", cancellation="Free cancellation", cutoff="48",
                 inRoom=["AC", "Wi-Fi", "TV", "Safe"], onProperty=["Pool", "Restaurant", "Parking"],
                 rooms=[dict(name="Deluxe room", bed="King", size="380", adults="2", children="1", meal="Breakfast", rate="18500", inventory="4")])
    seed("data/admin/manual-hotels.json", [{**extra, **h, "image": [h["image"]], "id": f"H-{n}"}
                                           for n, h in enumerate(json.loads(public.read_text(encoding="utf-8")), 1)])

    api = [("A-1", "Harbour View Hotel", "Dubai", "4", "420", "AED", "1512453979798-5ea266f8880c"),
           ("A-2", "Lagoon Sands Resort", "Maldives", "5", "390", "USD", "1514282401047-d79a71a590e8"),
           ("A-3", "Ubud Garden Retreat", "Bali", "4", "140", "USD", "1537996194471-e657df975ab4")]
    seed("data/admin/api-hotels.json", [dict(id=i, title=t, place=p, stars=s, price=r, currency=c, image=pic(m), supplier="Sample supplier", synced="Not connected yet") for i, t, p, s, r, c, m in api])

    rows = [("Booking", "API", "A-1", "Harbour View Hotel", "Sample Guest One", "Confirmed", "Web"),
            ("Query", "API", "A-2", "Lagoon Sands Resort", "Sample Guest Two", "New", "Mobile"),
            ("Cancellation", "Manual", "H-1", "Palm beachfront suites", "Sample Guest Three", "Cancelled", "B2B Agent"),
            ("Booking", "Manual", "H-2", "Mauritius coast resort", "Sample Guest Four", "Quoted", "Web")]
    seed("data/admin/records.json", [dict(id=f"RWH-{1001 + n}", kind=k, source=s, hotelId=h, hotel=hn, name=g, email=f"guest{n + 1}@example.com",
         phone="+91 00000 00000", nationality="Indian", adults=2, children=1, childAges="6", checkIn="2027-02-10", checkOut="2027-02-14",
         amount="INR 74,000", payment="Pending", status=st, lead=ld, request="Quiet room if possible", executive="", remarks="", history=[])
         for n, (k, s, h, hn, g, st, ld) in enumerate(rows)])
    print("Done. Run npm run dev and open http://localhost:3000/rose-wood-sys-console")


if __name__ == "__main__":
    main()
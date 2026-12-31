"use client";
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
  useEffect(() => {
    const found = rows?.find((h) => h.id === id);
    if (!found) return;
    const raf = window.requestAnimationFrame(() => setData(found));
    return () => window.cancelAnimationFrame(raf);
  }, [rows, id]);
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

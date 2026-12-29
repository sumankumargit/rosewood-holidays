"use client";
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

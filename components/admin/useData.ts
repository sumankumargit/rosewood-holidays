"use client";
import { useEffect, useState } from "react";

export type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
export type DataName = "hotels" | "api" | "records" | "users" | "team";

export function useData(name: DataName) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch(`/api/console/${name}`)
      .then((r) => {
        if (!r.ok) throw new Error("Could not load data.");
        return r.json();
      })
      .then(setRows)
      .catch(() => setError("Could not load data."));
  }, [name]);
  async function save(next: Row[]) {
    const r = await fetch(`/api/console/${name}`, { method: "PUT", body: JSON.stringify(next) });
    if (!r.ok) {
      const body = await r.json().catch(() => ({ error: "Save failed." }));
      setError(body.error || "Save failed.");
      return false;
    }
    setRows(next);
    setError("");
    return true;
  }
  return { rows, save, error };
}

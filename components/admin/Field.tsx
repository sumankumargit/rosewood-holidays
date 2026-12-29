"use client";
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

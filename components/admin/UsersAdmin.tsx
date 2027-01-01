"use client";

import { useMemo, useState } from "react";
import { Search, Trash2, X } from "lucide-react";
import { useData, type Row } from "@/components/admin/useData";

const PROFILE_FIELDS: { key: string; label: string; type?: string }[] = [
  { key: "name", label: "Full name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone / WhatsApp" },
  { key: "nationality", label: "Nationality" },
  { key: "city", label: "City" },
  { key: "userType", label: "Account type" },
  { key: "company", label: "Company (B2B)" },
  { key: "gstin", label: "GSTIN (B2B)" },
  { key: "passportName", label: "Passport name" },
  { key: "passportExpiry", label: "Passport expiry", type: "date" },
  { key: "dietary", label: "Dietary preferences" },
  { key: "emergencyContact", label: "Emergency contact" },
];

export default function UsersAdmin() {
  const { rows, save, error } = useData("users");
  const { rows: records } = useData("records");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Row | null>(null);
  const [notice, setNotice] = useState("");

  const list = useMemo(
    () =>
      (rows || []).filter((u) =>
        `${u.id} ${u.name} ${u.email} ${u.phone} ${u.city} ${u.userType} ${u.company || ""}`.toLowerCase().includes(query.toLowerCase())
      ),
    [rows, query]
  );

  const open = (user: Row) => {
    setSelectedId(String(user.id));
    setDraft({ ...user });
    setNotice("");
  };

  const persist = async (next: Row[]) => {
    const ok = await save(next);
    setNotice(ok ? "Saved." : "Could not save — the console data API is only available in development.");
    return ok;
  };

  const saveDraft = async () => {
    if (!draft || !rows) return;
    await persist(rows.map((u) => (u.id === draft.id ? draft : u)));
  };

  const remove = async () => {
    if (!draft || !rows) return;
    if (!confirm(`Delete website user ${draft.name}?`)) return;
    const ok = await persist(rows.filter((u) => u.id !== draft.id));
    if (ok) {
      setSelectedId(null);
      setDraft(null);
    }
  };

  const history = useMemo(() => {
    if (!draft || !records) return [];
    return records.filter((r) => String(r.email || "").toLowerCase() === String(draft.email || "").toLowerCase());
  }, [draft, records]);

  return (
    <>
      <div className="head">
        <div>
          <h1>Website users</h1>
          <p className="text-xs text-[var(--adm-muted)]">Registered B2C guests and B2B travel partners with full profile data and booking history.</p>
        </div>
      </div>

      {error && <p className="err" role="alert">{error}</p>}
      {notice && <p className="rounded-xl bg-[#e2f1e6] px-4 py-2.5 text-sm font-medium text-[#2f6b46]">{notice}</p>}

      <div className="stats">
        {[
          ["Total users", (rows || []).length],
          ["B2C guests", (rows || []).filter((u) => u.userType !== "B2B").length],
          ["B2B partners", (rows || []).filter((u) => u.userType === "B2B").length],
          ["Active", (rows || []).filter((u) => u.status !== "Disabled").length],
        ].map(([label, value]) => (
          <div key={String(label)} className="panelbox !p-4">
            <b className="block text-[26px] font-semibold text-[#0a6472] tabular-nums">{value as number}</b>
            <span className="text-xs text-[var(--adm-muted)]">{label}</span>
          </div>
        ))}
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--adm-muted)]" strokeWidth={1.6} />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users by name, email, city…" aria-label="Search users" className="!pl-9" />
      </div>

      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Type</th>
              <th>Phone</th>
              <th>City</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.id} className="cursor-pointer hover:bg-[var(--adm-surface-alt)]" onClick={() => open(u)}>
                <td>
                  <span className="block font-medium">{u.name || "Unnamed"}</span>
                  <span className="text-xs text-[var(--adm-muted)]">{u.email} · {u.id}</span>
                </td>
                <td>{u.userType || "B2C"}</td>
                <td>{u.phone || "—"}</td>
                <td>{u.city || "—"}</td>
                <td>{u.createdAt ? String(u.createdAt).slice(0, 10) : "—"}</td>
                <td>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${u.status === "Disabled" ? "bg-[#f8e3e3] text-[#a3262a]" : "bg-[#e2f1e6] text-[#2f6b46]"}`}>
                    {u.status || "Active"}
                  </span>
                </td>
                <td>
                  <button type="button" className="link" onClick={(e) => { e.stopPropagation(); open(u); }}>View profile</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows && list.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-[var(--adm-muted)]">No users match your search.</p>
        )}
      </div>

      {selectedId && draft && (
        <>
          <div className="fixed inset-0 z-[115] bg-black/35" onClick={() => setSelectedId(null)} aria-hidden="true" />
          <aside className="drawer" role="dialog" aria-modal="true" aria-label={`User ${draft.name}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#0a6472] uppercase">Website user · {draft.id}</p>
                <h2 className="!text-[26px]">{draft.name}</h2>
                <p className="text-xs text-[var(--adm-muted)]">{draft.email}</p>
              </div>
              <button type="button" onClick={() => setSelectedId(null)} aria-label="Close profile" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--adm-border)]">
                <X className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
                Account type
                <select value={draft.userType || "B2C"} onChange={(e) => setDraft({ ...draft, userType: e.target.value })}>
                  <option value="B2C">B2C guest</option>
                  <option value="B2B">B2B travel partner</option>
                </select>
              </label>
              <label className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
                Status
                <select value={draft.status || "Active"} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
                  <option value="Active">Active</option>
                  <option value="Disabled">Disabled</option>
                </select>
              </label>
            </div>

            <div className="grid gap-2.5">
              {PROFILE_FIELDS.map((f) => (
                <label key={f.key} className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
                  {f.label}
                  <input
                    type={f.type || "text"}
                    value={String(draft[f.key] || "")}
                    readOnly={f.key === "email"}
                    onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
                  />
                </label>
              ))}
            </div>

            <section>
              <h3 className="mb-2 text-[11px] font-bold tracking-[0.16em] text-[#0a6472] uppercase">Booking history ({history.length})</h3>
              {history.length === 0 ? (
                <p className="rounded-xl border border-[var(--adm-border)] bg-[var(--adm-bg)] p-3 text-xs text-[var(--adm-muted)]">No bookings or requests recorded for this email yet.</p>
              ) : (
                <ul className="space-y-2">
                  {history.map((r) => (
                    <li key={r.id} className="rounded-xl border border-[var(--adm-border)] bg-[var(--adm-bg)] p-3 text-[12px]">
                      <p className="font-semibold text-[#0a6472]">{r.id} · {r.service || r.hotel || "Request"}</p>
                      <p className="text-[var(--adm-muted)]">{r.status} · {r.travelDate || r.checkIn || "—"} {r.destination ? `· ${r.destination}` : ""}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button type="button" className="link inline-flex items-center gap-1.5 !text-[#a3262a]" onClick={remove}>
                <Trash2 className="h-4 w-4" strokeWidth={1.7} />
                Delete user
              </button>
              <div className="flex gap-2">
                <button type="button" className="ab ghost" onClick={() => setSelectedId(null)}>Close</button>
                <button type="button" className="ab" onClick={saveDraft}>Save profile</button>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

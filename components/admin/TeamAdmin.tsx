"use client";

import { useState } from "react";
import { Plus, Trash2, UserCog } from "lucide-react";
import { useData, type Row } from "@/components/admin/useData";

const PERMISSIONS: { key: string; label: string; group: string }[] = [
  { key: "dashboard", label: "Dashboard", group: "Overview" },
  { key: "records", label: "All records", group: "Requests" },
  { key: "hotels", label: "Hotels & inventory", group: "Requests" },
  { key: "packages", label: "Holiday packages", group: "Requests" },
  { key: "transfers", label: "Transfers", group: "Requests" },
  { key: "tours", label: "Tours & activities", group: "Requests" },
  { key: "experiences", label: "Experiences & tickets", group: "Requests" },
  { key: "cruises", label: "Cruises", group: "Requests" },
  { key: "visa", label: "Visas", group: "Requests" },
  { key: "contact", label: "Contact inquiries", group: "Requests" },
  { key: "users", label: "Website users", group: "Website" },
  { key: "team", label: "Team & permissions", group: "Website" },
  { key: "content", label: "Homepage & content", group: "Website" },
];

const ROLES = ["Super Admin", "Bookings Executive", "Events Manager", "Visa Executive", "Content Manager", "Custom"];

export default function TeamAdmin() {
  const { rows, save, error } = useData("team");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Row | null>(null);
  const [notice, setNotice] = useState("");
  const [creating, setCreating] = useState(false);

  const persist = async (next: Row[], message = "Saved.") => {
    const ok = await save(next);
    setNotice(ok ? message : "Could not save — the console data API is only available in development.");
    return ok;
  };

  const open = (member: Row) => {
    setSelectedId(String(member.id));
    setDraft({ ...member, permissions: Array.isArray(member.permissions) ? [...member.permissions] : [] });
    setNotice("");
  };

  const togglePermission = async (key: string) => {
    if (!draft || !rows) return;
    if (draft.role === "Super Admin") return;
    const perms: string[] = Array.isArray(draft.permissions) ? draft.permissions : [];
    const nextPerms = perms.includes(key) ? perms.filter((p) => p !== key) : [...perms, key];
    const updated = { ...draft, permissions: nextPerms };
    setDraft(updated);
    await persist(rows.map((m) => (m.id === draft.id ? updated : m)), "Permissions updated.");
  };

  const saveDraft = async () => {
    if (!draft || !rows) return;
    const updated = draft.role === "Super Admin" ? { ...draft, permissions: PERMISSIONS.map((p) => p.key) } : draft;
    setDraft(updated);
    await persist(rows.map((m) => (m.id === draft.id ? updated : m)));
  };

  const remove = async () => {
    if (!draft || !rows) return;
    if (draft.role === "Super Admin" && rows.filter((m) => m.role === "Super Admin").length <= 1) {
      setNotice("At least one Super Admin must remain.");
      return;
    }
    if (!confirm(`Remove ${draft.name} from the admin team?`)) return;
    const ok = await persist(rows.filter((m) => m.id !== draft.id), "Team member removed.");
    if (ok) {
      setSelectedId(null);
      setDraft(null);
    }
  };

  const addMember = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!rows) return;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim().toLowerCase();
    const role = String(fd.get("role") || "Bookings Executive");
    if (!name || !email) return;
    if (rows.some((m) => String(m.email).toLowerCase() === email)) {
      setNotice("A team member with that email already exists.");
      return;
    }
    const numbers = rows.map((m) => Number(String(m.id).replace(/[^0-9]/g, ""))).filter(Number.isFinite);
    const created: Row = {
      id: `TM-${(numbers.length ? Math.max(...numbers) : 0) + 1}`,
      name,
      email,
      role,
      active: true,
      permissions: role === "Super Admin" ? PERMISSIONS.map((p) => p.key) : ["dashboard", "records"],
      createdAt: new Date().toISOString(),
    };
    const ok = await persist([...rows, created], `${name} added to the team.`);
    if (ok) {
      setCreating(false);
      open(created);
    }
  };

  return (
    <>
      <div className="head">
        <div>
          <h1>Team &amp; permissions</h1>
          <p className="text-xs text-[var(--adm-muted)]">Create staff logins and toggle exactly which modules each role can see and manage.</p>
        </div>
        <button type="button" className="ab" onClick={() => setCreating((c) => !c)}>
          <Plus className="h-4 w-4" strokeWidth={1.8} />
          {creating ? "Close form" : "Add team member"}
        </button>
      </div>

      {error && <p className="err" role="alert">{error}</p>}
      {notice && <p className="rounded-xl bg-[#e2f1e6] px-4 py-2.5 text-sm font-medium text-[#2f6b46]">{notice}</p>}

      {creating && (
        <form onSubmit={addMember} className="panelbox grid gap-3 md:grid-cols-[1fr_1fr_180px_auto] md:items-end">
          <label className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
            Full name
            <input name="name" required maxLength={80} placeholder="Staff member name" />
          </label>
          <label className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
            Work email
            <input name="email" type="email" required maxLength={120} placeholder="name@rosewoodholidays.com" />
          </label>
          <label className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
            Role
            <select name="role" defaultValue="Bookings Executive">
              {ROLES.filter((r) => r !== "Custom").map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="ab !h-[42px]">Create member</button>
        </form>
      )}

      <div className="cardsrow">
        {(rows || []).map((member) => {
          const perms: string[] = Array.isArray(member.permissions) ? member.permissions : [];
          const isSuper = member.role === "Super Admin";
          return (
            <article key={member.id} className="panelbox flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.16em] text-[#0a6472] uppercase">{member.role} · {member.id}</p>
                  <h2 className="!text-[22px]">{member.name}</h2>
                  <p className="text-xs text-[var(--adm-muted)]">{member.email}</p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${member.active ? "bg-[#e2f1e6] text-[#2f6b46]" : "bg-[#f8e3e3] text-[#a3262a]"}`}>
                  {member.active ? "Active" : "Deactivated"}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(isSuper ? PERMISSIONS : PERMISSIONS.filter((p) => perms.includes(p.key))).map((p) => (
                  <span key={p.key} className="rounded-full bg-[var(--adm-surface-alt)] px-2.5 py-1 text-[11px] font-medium">{p.label}</span>
                ))}
              </div>
              <button type="button" className="ab ghost mt-auto self-start" onClick={() => open(member)}>
                <UserCog className="h-4 w-4" strokeWidth={1.7} />
                Manage access
              </button>
            </article>
          );
        })}
      </div>

      {selectedId && draft && (
        <>
          <div className="fixed inset-0 z-[115] bg-black/35" onClick={() => setSelectedId(null)} aria-hidden="true" />
          <aside className="drawer" role="dialog" aria-modal="true" aria-label={`Team member ${draft.name}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#0a6472] uppercase">Team member · {draft.id}</p>
                <h2 className="!text-[26px]">{draft.name}</h2>
                <p className="text-xs text-[var(--adm-muted)]">{draft.email}</p>
              </div>
              <button type="button" onClick={() => setSelectedId(null)} aria-label="Close member" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--adm-border)]">
                <XIcon />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
                Role
                <select
                  value={draft.role || "Custom"}
                  onChange={(e) => {
                    const role = e.target.value;
                    const preset = role === "Super Admin"
                      ? PERMISSIONS.map((p) => p.key)
                      : role === "Bookings Executive"
                        ? ["dashboard", "records", "packages", "transfers", "tours", "visa", "contact"]
                        : role === "Events Manager"
                          ? ["dashboard", "records", "experiences", "cruises", "contact"]
                          : role === "Visa Executive"
                            ? ["dashboard", "records", "visa", "contact"]
                            : role === "Content Manager"
                              ? ["dashboard", "content", "users"]
                              : Array.isArray(draft.permissions) ? draft.permissions : [];
                    setDraft({ ...draft, role, permissions: preset });
                  }}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
                Account status
                <select value={draft.active ? "Active" : "Deactivated"} onChange={(e) => setDraft({ ...draft, active: e.target.value === "Active" })}>
                  <option value="Active">Active</option>
                  <option value="Deactivated">Deactivated</option>
                </select>
              </label>
            </div>

            <section>
              <h3 className="mb-2 text-[11px] font-bold tracking-[0.16em] text-[#0a6472] uppercase">
                Module permissions {draft.role === "Super Admin" && "(full access)"}
              </h3>
              <div className="grid gap-1.5">
                {PERMISSIONS.map((p) => {
                  const checked = draft.role === "Super Admin" || (Array.isArray(draft.permissions) && draft.permissions.includes(p.key));
                  return (
                    <label key={p.key} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--adm-border)] bg-[var(--adm-bg)] px-3 py-2 text-[13px]">
                      <span>
                        <span className="font-medium">{p.label}</span>
                        <span className="ml-2 text-[11px] text-[var(--adm-muted)]">{p.group}</span>
                      </span>
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={draft.role === "Super Admin"}
                        onChange={() => togglePermission(p.key)}
                        aria-label={`Toggle ${p.label}`}
                      />
                    </label>
                  );
                })}
              </div>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button type="button" className="link inline-flex items-center gap-1.5 !text-[#a3262a]" onClick={remove}>
                <Trash2 className="h-4 w-4" strokeWidth={1.7} />
                Remove member
              </button>
              <div className="flex gap-2">
                <button type="button" className="ab ghost" onClick={() => setSelectedId(null)}>Close</button>
                <button type="button" className="ab" onClick={saveDraft}>Save access</button>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

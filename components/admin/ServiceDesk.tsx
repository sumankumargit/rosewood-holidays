"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  CreditCard,
  Download,
  MessageCircle,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useData, type Row } from "@/components/admin/useData";

export type DeskKey = "all" | "hotels" | "packages" | "transfers" | "tours" | "experiences" | "cruises" | "visa" | "contact";

const STATUSES = ["New", "Contacted", "Quoted", "Confirmed", "Cancelled"] as const;

const STATUS_STYLES: Record<string, string> = {
  New: "bg-[#f3e3e0] text-[#4e1024]",
  Contacted: "bg-[#fdf1dd] text-[#7a5a1f]",
  Quoted: "bg-[#e8e7f8] text-[#3c3577]",
  Confirmed: "bg-[#e2f1e6] text-[#2f6b46]",
  Cancelled: "bg-[#f8e3e3] text-[#a3262a]",
};

const DESKS: Record<Exclude<DeskKey, "all">, { title: string; description: string; match: (r: Row) => boolean }> = {
  hotels: {
    title: "Hotel stays",
    description: "Every hotel request, room preference, date and guest detail submitted from the website.",
    match: (r) => r.serviceKey === "hotels" || (!r.serviceKey && (r.kind === "Booking" || r.kind === "Cancellation" || /hotel|stay/i.test(String(r.service || r.hotel || "")))),
  },
  packages: {
    title: "Holiday packages",
    description: "Custom itinerary requests, destination, theme, nights and traveller mix.",
    match: (r) => r.serviceKey === "packages" || /package/i.test(String(r.service || "")),
  },
  transfers: {
    title: "Private transfers",
    description: "Airport pickups, flight numbers, pickup/drop-off, vehicles and passenger details.",
    match: (r) => r.serviceKey === "transfers" || /transfer|chauffeur/i.test(String(r.service || "")),
  },
  tours: {
    title: "Tours & activities",
    description: "Landmark tours, adrenaline activity bookings, dates, participants and safety notes.",
    match: (r) => r.serviceKey === "tours" || r.serviceKey === "activities" || /tour|activity|adrenaline/i.test(String(r.service || "")),
  },
  experiences: {
    title: "Experiences & tickets",
    description: "Football match tickets, Formula 1 Grand Prix, cruise parties and VIP galas.",
    match: (r) => r.serviceKey === "experiences" || /football|formula|grand prix|ticket|gala|experience/i.test(String(r.service || "")),
  },
  cruises: {
    title: "Cruises",
    description: "Sailing requests with cabin/suite, deck, sailing date and guests.",
    match: (r) => r.serviceKey === "cruises" || /cruise|sailing/i.test(String(r.service || "")),
  },
  visa: {
    title: "Visas",
    description: "Visa support requests: nationality, destination, visa type, passport expiry and applicants.",
    match: (r) => r.serviceKey === "visa" || /visa/i.test(String(r.service || "")),
  },
  contact: {
    title: "Contact inquiries",
    description: "General messages, homepage inquiries, bundled trips and contact-form submissions.",
    match: (r) => r.serviceKey === "contact" || r.serviceKey === "bundler" || (!r.serviceKey && r.kind === "Query"),
  },
};

const BASE_FIELDS: { key: string; label: string }[] = [
  { key: "id", label: "Reference" },
  { key: "kind", label: "Record type" },
  { key: "status", label: "Status" },
  { key: "name", label: "Full name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone / WhatsApp" },
  { key: "nationality", label: "Nationality" },
  { key: "service", label: "Service" },
  { key: "destination", label: "Destination" },
  { key: "travelDate", label: "Travel / event date" },
  { key: "checkIn", label: "Check-in" },
  { key: "checkOut", label: "Check-out" },
  { key: "payment", label: "Payment" },
  { key: "paymentLink", label: "Payment link" },
  { key: "source", label: "Source" },
  { key: "createdAt", label: "Created" },
  { key: "request", label: "Message / request" },
  { key: "remarks", label: "Internal remarks" },
];

function titleCase(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[._]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

const DESK_PERM: Record<DeskKey, string> = {
  all: "records",
  hotels: "hotels",
  packages: "packages",
  transfers: "transfers",
  tours: "tours",
  experiences: "experiences",
  cruises: "cruises",
  visa: "visa",
  contact: "contact",
};

export default function ServiceDesk({ desk }: { desk: DeskKey }) {
  const { rows, save, error } = useData("records");
  const [access, setAccess] = useState<"pending" | "ok" | "denied">("pending");

  useEffect(() => {
    let active = true;
    const email = (typeof window !== "undefined" ? sessionStorage.getItem("rw-user") : "") || "";
    fetch("/api/console/team")
      .then((r) => (r.ok ? r.json() : []))
      .then((team: { email: string; role: string; active: boolean; permissions: string[] }[]) => {
        if (!active) return;
        const found = Array.isArray(team) ? team.find((m) => m.email.toLowerCase() === email.toLowerCase()) : undefined;
        const allowed = !found || found.role === "Super Admin" || (Array.isArray(found.permissions) && found.permissions.includes(DESK_PERM[desk]));
        setAccess(allowed ? "ok" : "denied");
      })
      .catch(() => active && setAccess("ok"));
    return () => {
      active = false;
    };
  }, [desk]);

  const [statusFilter, setStatusFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Row | null>(null);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");

  const config = desk === "all" ? { title: "All records", description: "Every booking, query and cancellation across the website and concierge desk.", match: () => true } : DESKS[desk];

  const scoped = useMemo(() => (rows || []).filter(config.match), [rows, config]);

  const filtered = useMemo(
    () =>
      scoped.filter((r) => {
        const statusOk = statusFilter === "All" || r.status === statusFilter;
        const q = query.trim().toLowerCase();
        const textOk = !q || `${r.id} ${r.name} ${r.email} ${r.phone} ${r.service} ${r.destination} ${r.hotel}`.toLowerCase().includes(q);
        return statusOk && textOk;
      }),
    [scoped, statusFilter, query]
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: scoped.length };
    STATUSES.forEach((s) => {
      map[s] = scoped.filter((r) => r.status === s).length;
    });
    return map;
  }, [scoped]);

  const persist = async (next: Row[]) => {
    const ok = await save(next);
    if (!ok) setNotice("Could not save — the console data API is only available in development.");
    return ok;
  };

  const openRecord = (record: Row) => {
    setOpenId(String(record.id));
    setDraft({ ...record });
    setNotice("");
    setCopied(false);
  };

  const saveDraft = async () => {
    if (!draft || !rows) return;
    const next = rows.map((r) => (r.id === draft.id ? draft : r));
    const ok = await persist(next);
    if (ok) setNotice("Record saved.");
  };

  const updateDraft = async (patch: Partial<Row>) => {
    if (!draft || !rows) return;
    const updated = { ...draft, ...patch };
    setDraft(updated);
    await persist(rows.map((r) => (r.id === draft.id ? updated : r)));
  };

  const deleteRecord = async () => {
    if (!draft || !rows) return;
    if (!confirm(`Delete record ${draft.id}? This cannot be undone.`)) return;
    const ok = await persist(rows.filter((r) => r.id !== draft.id));
    if (ok) {
      setOpenId(null);
      setDraft(null);
    }
  };

  const generatePaymentLink = async () => {
    if (!draft) return;
    const token = Math.random().toString(36).slice(2, 8);
    const link = `https://pay.rosewoodholidays.com/checkout/${String(draft.id).toLowerCase()}?t=${token}`;
    await updateDraft({ paymentLink: link, payment: "Link sent" });
    setNotice("Payment link generated and saved.");
  };

  const copyLink = async () => {
    if (!draft?.paymentLink) return;
    try {
      await navigator.clipboard.writeText(String(draft.paymentLink));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setNotice("Copy failed — select and copy the link manually.");
    }
  };

  const whatsappHref = () => {
    if (!draft) return "#";
    const digits = String(draft.phone || "").replace(/[^0-9]/g, "");
    const text = encodeURIComponent(
      `Hello ${draft.name}, this is RoseWood Holidays regarding your ${draft.service || "request"} (${draft.id}).${
        draft.paymentLink ? ` Secure payment link: ${draft.paymentLink}` : ""
      }`
    );
    return `https://wa.me/${digits}?text=${text}`;
  };

  const exportCsv = () => {
    const headers = ["id", "status", "name", "email", "phone", "service", "destination", "travelDate", "payment", "paymentLink", "createdAt"];
    const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [headers.join(","), ...filtered.map((r) => headers.map((h) => escape(r[h])).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `rosewood-${desk}-records.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const detailEntries = draft?.details && typeof draft.details === "object" ? Object.entries(draft.details as Record<string, string>) : [];

  if (access === "pending") {
    return <div className="panelbox text-sm text-[var(--adm-muted)]">Checking your module access…</div>;
  }

  if (access === "denied") {
    return (
      <div className="panelbox">
        <h1>Access restricted</h1>
        <p className="mt-2 max-w-lg text-sm text-[var(--adm-muted)]">
          Your role does not include this module. Ask a Super Admin to grant access from Team &amp; permissions.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="head">
        <div>
          <h1>{config.title}</h1>
          <p className="text-xs text-[var(--adm-muted)]">{config.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="ab ghost" onClick={exportCsv} disabled={!filtered.length}>
            <Download className="h-4 w-4" strokeWidth={1.7} />
            Export CSV
          </button>
        </div>
      </div>

      {error && <p className="err" role="alert">{error}</p>}
      {notice && <p className="rounded-xl bg-[#e2f1e6] px-4 py-2.5 text-sm font-medium text-[#2f6b46]">{notice}</p>}

      <div className="stats">
        {["All", ...STATUSES].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            className={`panelbox !p-4 text-left transition ${statusFilter === s ? "!border-[#4e1024] ring-1 ring-[#4e1024]" : "hover:!border-[#c6a15a]"}`}
          >
            <b className="block text-[26px] font-semibold text-[#4e1024] tabular-nums">{counts[s] || 0}</b>
            <span className="text-xs text-[var(--adm-muted)]">{s}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--adm-muted)]" strokeWidth={1.6} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reference, guest, service, destination…"
            aria-label="Search records"
            className="!pl-9"
          />
        </div>
        <span className="text-xs text-[var(--adm-muted)]">{filtered.length} of {scoped.length} records</span>
      </div>

      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Reference</th>
              <th>Guest</th>
              <th>Service &amp; destination</th>
              <th>Travel date</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="cursor-pointer hover:bg-[var(--adm-surface-alt)]" onClick={() => openRecord(r)}>
                <td className="font-semibold">{r.id}</td>
                <td>
                  <span className="block font-medium">{r.name}</span>
                  <span className="text-xs text-[var(--adm-muted)]">{r.email}</span>
                </td>
                <td>
                  <span className="block">{r.service || r.hotel || "—"}</span>
                  <span className="text-xs text-[var(--adm-muted)]">{r.destination || "—"}</span>
                </td>
                <td>{r.travelDate || r.checkIn || "—"}</td>
                <td>{r.payment || "Pending"}</td>
                <td>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${STATUS_STYLES[r.status] || "bg-[var(--adm-surface-alt)]"}`}>{r.status || "New"}</span>
                </td>
                <td>
                  <button
                    type="button"
                    className="link"
                    onClick={(e) => {
                      e.stopPropagation();
                      openRecord(r);
                    }}
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows && filtered.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-[var(--adm-muted)]">No records match this filter yet.</p>
        )}
      </div>

      {openId && draft && (
        <>
          <div className="fixed inset-0 z-[115] bg-black/35" onClick={() => setOpenId(null)} aria-hidden="true" />
          <aside className="drawer" role="dialog" aria-label={`Record ${draft.id}`} aria-modal="true">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#7a5a1f] uppercase">{draft.kind || "Record"} · {draft.id}</p>
                <h2 className="!text-[26px]">{draft.name}</h2>
                <p className="text-xs text-[var(--adm-muted)]">{draft.service || draft.hotel}</p>
              </div>
              <button type="button" onClick={() => setOpenId(null)} aria-label="Close record" className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--adm-border)]">
                <X className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </div>

            {/* Status & actions */}
            <div className="grid gap-2.5 rounded-2xl border border-[var(--adm-border)] bg-[var(--adm-bg)] p-3">
              <label className="grid gap-1 text-[11px] font-semibold text-[var(--adm-muted)]">
                Status
                <select value={draft.status || "New"} onChange={(e) => updateDraft({ status: e.target.value })}>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="ab" onClick={generatePaymentLink}>
                  <CreditCard className="h-4 w-4" strokeWidth={1.7} />
                  {draft.paymentLink ? "Regenerate link" : "Generate payment link"}
                </button>
                <a className="ab ghost !text-[#1f7a4a]" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                  WhatsApp follow-up
                </a>
              </div>
              {draft.paymentLink && (
                <div className="flex items-center gap-2 rounded-xl border border-[var(--adm-border)] bg-[var(--adm-surface)] px-3 py-2">
                  <span className="min-w-0 flex-1 truncate text-[11px] text-[var(--adm-muted)]">{draft.paymentLink}</span>
                  <button type="button" className="link inline-flex items-center gap-1 !text-[11px]" onClick={copyLink}>
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              )}
            </div>

            {/* 1:1 form details */}
            <section>
              <h3 className="mb-2 text-[11px] font-bold tracking-[0.16em] text-[#7a5a1f] uppercase">Request details</h3>
              <dl className="!grid !grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-[var(--adm-border)]">
                {BASE_FIELDS.filter((f) => f.key !== "remarks" && draft[f.key] !== undefined && draft[f.key] !== "").map((f) => (
                  <div key={f.key} className="grid grid-cols-[150px_1fr] gap-3 border-b border-[var(--adm-border)] px-3 py-2.5 text-[13px] last:border-b-0">
                    <dt className="text-[var(--adm-muted)]">{f.label}</dt>
                    <dd className="break-words font-medium">{String(draft[f.key])}</dd>
                  </div>
                ))}
                {detailEntries.map(([key, value]) => (
                  <div key={`d-${key}`} className="grid grid-cols-[150px_1fr] gap-3 border-b border-[var(--adm-border)] px-3 py-2.5 text-[13px] last:border-b-0">
                    <dt className="text-[var(--adm-muted)]">{titleCase(key)}</dt>
                    <dd className="break-words font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h3 className="mb-2 text-[11px] font-bold tracking-[0.16em] text-[#7a5a1f] uppercase">Internal remarks</h3>
              <textarea
                rows={4}
                value={draft.remarks || ""}
                onChange={(e) => setDraft({ ...draft, remarks: e.target.value })}
                placeholder="Add a note for the team…"
              />
            </section>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button type="button" className="link inline-flex items-center gap-1.5 !text-[#a3262a]" onClick={deleteRecord}>
                <Trash2 className="h-4 w-4" strokeWidth={1.7} />
                Delete record
              </button>
              <div className="flex gap-2">
                <button type="button" className="ab ghost" onClick={() => setOpenId(null)}>Close</button>
                <button type="button" className="ab" onClick={saveDraft}>Save changes</button>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

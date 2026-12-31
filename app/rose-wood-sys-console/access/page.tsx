"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

const MODULES = ["Dashboard", "Hotels", "Packages", "Transfers", "Tours & Activities", "Experiences", "Cruises", "Visa", "Bookings", "Content", "Access"];
const ACTIONS = ["View", "Create", "Edit", "Delete", "Publish", "Export", "Approve"] as const;

type Matrix = Record<string, Record<string, boolean>>;

function buildTemplate(role: "Super Admin" | "Hotel Manager" | "Visa Executive"): Matrix {
  const m: Matrix = {};
  for (const mod of MODULES) {
    m[mod] = {};
    for (const act of ACTIONS) {
      if (role === "Super Admin") m[mod][act] = true;
      else if (role === "Hotel Manager") m[mod][act] = ["Dashboard", "Hotels", "Bookings"].includes(mod) && act !== "Delete";
      else m[mod][act] = ["Dashboard", "Visa", "Bookings"].includes(mod) && ["View", "Create", "Edit", "Export"].includes(act);
    }
  }
  return m;
}

export default function AccessPage() {
  const [role, setRole] = useState<"Super Admin" | "Hotel Manager" | "Visa Executive">("Hotel Manager");
  const [matrix, setMatrix] = useState<Matrix>(() => buildTemplate("Hotel Manager"));
  const [audit, setAudit] = useState<string[]>([
    "System preview initialized — Role templates loaded (enforce RBAC server-side before production).",
  ]);

  const applyTemplate = (nextRole: typeof role) => {
    setRole(nextRole);
    setMatrix(buildTemplate(nextRole));
    setAudit((prev) => [`${new Date().toLocaleTimeString()}: Loaded template "${nextRole}"`, ...prev.slice(0, 8)]);
  };

  const toggle = (mod: string, act: string) => {
    setMatrix((prev) => {
      const nextVal = !prev[mod]?.[act];
      setAudit((a) => [`${new Date().toLocaleTimeString()}: Set ${mod} → ${act} to ${nextVal ? "Allowed" : "Denied"}`, ...a.slice(0, 8)]);
      return {
        ...prev,
        [mod]: { ...prev[mod], [act]: nextVal },
      };
    });
  };

  return (
    <>
      <div className="head">
        <div>
          <h1>Users & Permission Matrix</h1>
          <p className="text-xs text-[var(--adm-muted)]">
            Role-based access preview (not an HR system). Enforce every permission server-side prior to live launch.
          </p>
        </div>
        <div className="tabs">
          {(["Super Admin", "Hotel Manager", "Visa Executive"] as const).map((t) => (
            <button key={t} data-on={role === t} onClick={() => applyTemplate(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Module</th>
              {ACTIONS.map((a) => (
                <th key={a} className="text-center">{a}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MODULES.map((mod) => (
              <tr key={mod}>
                <td className="font-semibold">{mod}</td>
                {ACTIONS.map((act) => (
                  <td key={act} className="text-center">
                    <input
                      type="checkbox"
                      aria-label={`${mod} ${act}`}
                      checked={Boolean(matrix[mod]?.[act])}
                      onChange={() => toggle(mod, act)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="panelbox space-y-2">
        <h2 className="!text-xl flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#2e6f40]" />
          Recent Audit Log (Preview)
        </h2>
        <ul className="space-y-1.5 text-xs text-[var(--adm-muted)]">
          {audit.map((entry, idx) => (
            <li key={idx} className="border-b border-[var(--adm-border)] pb-1.5 last:border-0">
              {entry}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

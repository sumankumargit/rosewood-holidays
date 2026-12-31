"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bell,
  Building2,
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  Layers,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PlugZap,
  Search,
  Shield,
  Sun,
  X,
} from "lucide-react";

const base = "/rose-wood-sys-console";

const navGroups = [
  {
    label: "Overview",
    items: [{ name: "Dashboard", path: "", icon: LayoutDashboard }],
  },
  {
    label: "Inventory",
    items: [
      { name: "My Hotels", path: "/hotels", icon: Building2 },
      { name: "API Hotels", path: "/api-hotels", icon: PlugZap },
    ],
  },
  {
    label: "Sales",
    items: [{ name: "Bookings & Queries", path: "/bookings", icon: ClipboardList }],
  },
  {
    label: "Content",
    items: [{ name: "Homepage & Sections", path: "/content", icon: Layers }],
  },
  {
    label: "Access",
    items: [{ name: "Users & Permissions", path: "/access", icon: Shield }],
  },
];

const allQuickRoutes = navGroups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.label })));

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setUser(sessionStorage.getItem("rw-user") || "");
      const savedTheme = localStorage.getItem("rw-admin-theme");
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("rw-admin-theme", next);
  };

  if (user === null) return <div className="rw-admin-root" />;

  if (!user) {
    return (
      <div className="rw-admin-root rw-admin-login">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const u = String(new FormData(e.currentTarget).get("email"));
            sessionStorage.setItem("rw-user", u);
            setUser(u);
          }}
        >
          <Image
            src="/logo_rosewood.png"
            alt="RoseWood Holidays"
            width={220}
            height={70}
            className="mx-auto h-14 w-auto object-contain"
          />
          <div className="text-center">
            <h1 className="!text-2xl !text-[#3d0b18]">Operations Console</h1>
            <p className="mt-1 text-xs text-[#5a5254]">
              Preview login only — enforce hashed server auth & sessions before production.
            </p>
          </div>
          <label className="grid gap-1 text-xs font-semibold text-[#5a5254]">
            Email
            <input name="email" type="email" required placeholder="admin@rosewoodholidays.com" />
          </label>
          <label className="grid gap-1 text-xs font-semibold text-[#5a5254]">
            Password
            <input name="password" type="password" required placeholder="Enter any demo password" />
          </label>
          <button className="ab !h-11 w-full" type="submit">
            Sign in to console
          </button>
          <Link href="/" className="text-center text-xs font-medium text-[#5b1325] hover:underline">
            ← Return to public website
          </Link>
        </form>
      </div>
    );
  }

  const crumbParts = pathname
    .replace(base, "")
    .split("/")
    .filter(Boolean);

  const cmdMatches = allQuickRoutes.filter((r) =>
    `${r.name} ${r.group}`.toLowerCase().includes(cmdQuery.toLowerCase())
  );

  return (
    <div
      className="rw-admin-root"
      data-collapsed={collapsed ? "true" : "false"}
      data-theme={theme}
    >
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/45 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className="rw-admin-sidebar" data-mobile-open={mobileOpen ? "true" : "false"}>
        <div className="mb-6 flex items-center justify-between px-2">
          {!collapsed ? (
            <span className="font-serif text-2xl font-semibold tracking-wide text-[#e4cb93]">
              RoseWood
            </span>
          ) : (
            <span className="mx-auto font-serif text-xl font-semibold text-[#e4cb93]">R</span>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="text-[#f3eee7] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-5" aria-label="Console navigation">
          {navGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="mb-1.5 px-2.5 text-[10px] font-semibold tracking-[0.14em] text-[#e4cb93]/75 uppercase">
                  {group.label}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const href = base + item.path;
                  const active = item.path ? pathname.startsWith(href) : pathname === base;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.name : undefined}
                      className={`relative flex h-10 items-center gap-3 rounded-[10px] px-2.5 text-[13px] font-medium transition ${
                        active
                          ? "bg-white/12 text-white"
                          : "text-[#f3eee7]/80 hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full bg-[#c5a059]"
                        />
                      )}
                      <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.6} />
                      {!collapsed && <span className="truncate">{item.name}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-6 space-y-1 border-t border-white/12 pt-4">
          <Link
            href="/"
            className="flex h-10 items-center gap-3 rounded-[10px] px-2.5 text-[13px] text-[#f3eee7]/80 hover:bg-white/8 hover:text-white"
          >
            <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.6} />
            {!collapsed && <span>View website</span>}
          </Link>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem("rw-user");
              setUser("");
            }}
            className="flex h-10 w-full items-center gap-3 rounded-[10px] px-2.5 text-left text-[13px] text-[#f3eee7]/80 hover:bg-white/8 hover:text-white"
          >
            <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.6} />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      <div className="rw-admin-main">
        <header className="rw-admin-topbar">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open console menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--adm-border)] lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[var(--adm-border)] hover:bg-[var(--adm-surface-alt)] lg:flex"
            >
              {collapsed ? <PanelLeftOpen className="h-4 w-4" strokeWidth={1.6} /> : <PanelLeftClose className="h-4 w-4" strokeWidth={1.6} />}
            </button>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="flex h-9 items-center gap-2 rounded-lg border border-[var(--adm-border)] bg-[var(--adm-bg)] px-3 text-xs text-[var(--adm-muted)] hover:border-[#c5a059]"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span className="hidden sm:inline">Quick search…</span>
              <kbd className="hidden rounded border border-[var(--adm-border)] px-1.5 py-0.5 text-[10px] sm:inline">Ctrl+K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light and dark theme"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--adm-border)] hover:bg-[var(--adm-surface-alt)]"
            >
              {theme === "light" ? <Moon className="h-4 w-4" strokeWidth={1.6} /> : <Sun className="h-4 w-4" strokeWidth={1.6} />}
            </button>
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--adm-border)] hover:bg-[var(--adm-surface-alt)]"
            >
              <Bell className="h-4 w-4" strokeWidth={1.6} />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#a62626]" />
            </button>
            <div className="hidden rounded-full bg-[#eedce0] px-3 py-1 text-xs font-semibold text-[#3d0b18] sm:block">
              {user.split("@")[0]}
            </div>
          </div>
        </header>

        {/* Breadcrumbs */}
        <div className="border-b border-[var(--adm-border)] bg-[var(--adm-bg)] px-6 py-2 text-xs text-[var(--adm-muted)]">
          <Link href={base} className="hover:underline">Console</Link>
          {crumbParts.map((part, i) => (
            <span key={i}> / <span className="capitalize text-[var(--adm-text)] font-medium">{part.replaceAll("-", " ")}</span></span>
          ))}
        </div>

        <div className="work">{children}</div>
      </div>

      {/* Command Palette (Ctrl+K) */}
      {cmdOpen && (
        <div className="fixed inset-0 z-[150] flex items-start justify-center bg-black/50 p-4 pt-20" onClick={() => setCmdOpen(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--adm-border)] bg-[var(--adm-surface)] p-3 shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-[var(--adm-border)] pb-2.5">
              <Search className="h-4 w-4 text-[var(--adm-muted)]" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to module…"
                className="!border-0 !bg-transparent !p-1 focus:!outline-none"
              />
            </div>
            <div className="mt-2 max-h-72 overflow-y-auto">
              {cmdMatches.map((r) => (
                <button
                  key={r.path}
                  type="button"
                  onClick={() => {
                    setCmdOpen(false);
                    setCmdQuery("");
                    router.push(base + r.path);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm hover:bg-[var(--adm-surface-alt)]"
                >
                  <span className="font-medium">{r.name}</span>
                  <span className="text-xs text-[var(--adm-muted)]">{r.group}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

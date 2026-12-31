"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Building2,
  CarFront,
  ClipboardList,
  Compass,
  ExternalLink,
  FileCheck2,
  LayoutDashboard,
  Layers,
  LogOut,
  Luggage,
  Mail,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PlugZap,
  Search,
  Ship,
  Sun,
  Ticket,
  Users,
  UserCog,
  X,
} from "lucide-react";

const base = "/rose-wood-sys-console";

type NavItem = { name: string; path: string; perm: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> };

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Overview",
    items: [{ name: "Dashboard", path: "", perm: "dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Service requests",
    items: [
      { name: "All records", path: "/bookings", perm: "records", icon: ClipboardList },
      { name: "Hotels", path: "/desk/hotels", perm: "hotels", icon: Building2 },
      { name: "Holiday packages", path: "/desk/packages", perm: "packages", icon: Luggage },
      { name: "Transfers", path: "/desk/transfers", perm: "transfers", icon: CarFront },
      { name: "Tours & activities", path: "/desk/tours", perm: "tours", icon: Compass },
      { name: "Experiences & tickets", path: "/desk/experiences", perm: "experiences", icon: Ticket },
      { name: "Cruises", path: "/desk/cruises", perm: "cruises", icon: Ship },
      { name: "Visas", path: "/desk/visa", perm: "visa", icon: FileCheck2 },
      { name: "Contact inquiries", path: "/desk/contact", perm: "contact", icon: Mail },
    ],
  },
  {
    label: "Inventory",
    items: [
      { name: "My hotels", path: "/hotels", perm: "hotels", icon: Building2 },
      { name: "API hotels", path: "/api-hotels", perm: "hotels", icon: PlugZap },
    ],
  },
  {
    label: "Website",
    items: [
      { name: "Website users", path: "/users", perm: "users", icon: Users },
      { name: "Team & permissions", path: "/team", perm: "team", icon: UserCog },
      { name: "Homepage & content", path: "/content", perm: "content", icon: Layers },
    ],
  },
];

const allQuickRoutes = navGroups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.label })));

type TeamMember = { id: string; name: string; email: string; role: string; active: boolean; permissions: string[] };

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);
  const [member, setMember] = useState<TeamMember | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setUser(sessionStorage.getItem("rw-user") || "");
      const savedTheme = localStorage.getItem("rw-admin-theme");
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!user) {
      setMember(null);
      return;
    }
    let active = true;
    fetch("/api/console/team")
      .then((r) => (r.ok ? r.json() : []))
      .then((team: TeamMember[]) => {
        if (!active) return;
        const found = Array.isArray(team) ? team.find((m) => m.email.toLowerCase() === user.toLowerCase()) : undefined;
        setMember(found || null);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user]);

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

  const permissions = useMemo(() => {
    if (!member) return new Set(allQuickRoutes.map((r) => r.perm));
    if (member.role === "Super Admin") return new Set(allQuickRoutes.map((r) => r.perm));
    return new Set(member.permissions);
  }, [member]);

  const visibleGroups = useMemo(
    () =>
      navGroups
        .map((g) => ({ ...g, items: g.items.filter((i) => permissions.has(i.perm)) }))
        .filter((g) => g.items.length > 0),
    [permissions]
  );

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("rw-admin-theme", next);
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError("");
    setLoginBusy(true);
    const email = String(new FormData(e.currentTarget).get("email") || "").trim().toLowerCase();
    try {
      const res = await fetch("/api/console/team");
      const team: TeamMember[] = res.ok ? await res.json() : [];
      const found = Array.isArray(team) ? team.find((m) => m.email.toLowerCase() === email) : undefined;
      if (found && !found.active) {
        setLoginError("This team account is deactivated. Ask the Super Admin to re-enable it.");
        return;
      }
      sessionStorage.setItem("rw-user", email);
      setUser(email);
    } catch {
      sessionStorage.setItem("rw-user", email);
      setUser(email);
    } finally {
      setLoginBusy(false);
    }
  };

  if (user === null) return <div className="rw-admin-root" />;

  if (!user) {
    return (
      <div className="rw-admin-root rw-admin-login">
        <form onSubmit={handleLogin}>
          <Image src="/logo_rosewood.png" alt="RoseWood Holidays" width={220} height={70} className="mx-auto h-14 w-auto rounded-xl bg-white px-3 py-2 object-contain" />
          <div className="text-center">
            <h1 className="!text-2xl !text-[#2a0712]">Operations Console</h1>
            <p className="mt-1 text-xs text-[#63565a]">
              Sign in with a team email to load your role and module permissions.
            </p>
          </div>
          <label className="grid gap-1 text-xs font-semibold text-[#63565a]">
            Team email
            <input name="email" type="email" required placeholder="admin@rosewoodholidays.com" />
          </label>
          <label className="grid gap-1 text-xs font-semibold text-[#63565a]">
            Password
            <input name="password" type="password" required placeholder="Enter any demo password" />
          </label>
          {loginError && <p className="err" role="alert">{loginError}</p>}
          <button className="ab !h-11 w-full" type="submit" disabled={loginBusy}>
            {loginBusy ? "Signing in…" : "Sign in to console"}
          </button>
          <p className="rounded-xl bg-[#f3ebde] px-3 py-2 text-center text-[11px] leading-relaxed text-[#63565a]">
            Super Admin: <strong>admin@rosewoodholidays.com</strong> · Staff: priya@, arjun@, meera@rosewoodholidays.com
          </p>
          <Link href="/" className="text-center text-xs font-medium text-[#4e1024] hover:underline">
            ← Return to public website
          </Link>
        </form>
      </div>
    );
  }

  const crumbParts = pathname.replace(base, "").split("/").filter(Boolean);
  const cmdMatches = allQuickRoutes.filter(
    (r) => permissions.has(r.perm) && `${r.name} ${r.group}`.toLowerCase().includes(cmdQuery.toLowerCase())
  );

  return (
    <div className="rw-admin-root" data-collapsed={collapsed ? "true" : "false"} data-theme={theme}>
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/45 lg:hidden" onClick={() => setMobileOpen(false)} aria-hidden="true" />
      )}

      <aside className="rw-admin-sidebar" data-mobile-open={mobileOpen ? "true" : "false"}>
        <div className="mb-5 flex items-center justify-between px-2">
          {!collapsed ? (
            <div>
              <span className="block font-serif text-[24px] leading-none text-[#e6c98d]">RoseWood</span>
              <span className="mt-1 block text-[9px] font-bold tracking-[0.22em] text-[#e6c98d]/70 uppercase">Operations console</span>
            </div>
          ) : (
            <span className="mx-auto font-serif text-xl text-[#e6c98d]">R</span>
          )}
          <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close sidebar" className="text-[#f3eee7] lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        {!collapsed && (
          <div className="mb-5 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2.5">
            <p className="truncate text-[12px] font-semibold text-white">{member?.name || user.split("@")[0]}</p>
            <p className="truncate text-[10px] font-bold tracking-[0.12em] text-[#e6c98d] uppercase">
              {member?.role || "Super Admin (preview)"}
            </p>
          </div>
        )}

        <nav className="flex-1 space-y-4" aria-label="Console navigation">
          {visibleGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="mb-1.5 px-2.5 text-[10px] font-bold tracking-[0.16em] text-[#e6c98d]/75 uppercase">{group.label}</p>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const href = base + item.path;
                  const active = item.path ? pathname === href || (item.path !== "/hotels" && pathname.startsWith(href)) || (item.path === "/hotels" && pathname.startsWith(href) && !pathname.startsWith(`${base}/desk`)) : pathname === base;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.name : undefined}
                      className={`relative flex h-9 items-center gap-3 rounded-[10px] px-2.5 text-[12.5px] font-medium transition ${
                        active ? "bg-white/12 text-white" : "text-[#f3eee7]/75 hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      {active && <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full bg-[#e6c98d]" />}
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                      {!collapsed && <span className="truncate">{item.name}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-5 space-y-0.5 border-t border-white/12 pt-3">
          <Link href="/" className="flex h-9 items-center gap-3 rounded-[10px] px-2.5 text-[12.5px] text-[#f3eee7]/80 hover:bg-white/8 hover:text-white">
            <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.6} />
            {!collapsed && <span>View website</span>}
          </Link>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem("rw-user");
              setUser("");
            }}
            className="flex h-9 w-full items-center gap-3 rounded-[10px] px-2.5 text-left text-[12.5px] text-[#f3eee7]/80 hover:bg-white/8 hover:text-white"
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
              className="flex h-9 items-center gap-2 rounded-lg border border-[var(--adm-border)] bg-[var(--adm-bg)] px-3 text-xs text-[var(--adm-muted)] hover:border-[#c6a15a]"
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
            <div className="hidden rounded-full bg-[#f3e3e0] px-3 py-1 text-xs font-semibold text-[#2a0712] sm:block">
              {member?.name || user.split("@")[0]}
            </div>
          </div>
        </header>

        <div className="border-b border-[var(--adm-border)] bg-[var(--adm-bg)] px-6 py-2 text-xs text-[var(--adm-muted)]">
          <Link href={base} className="hover:underline">Console</Link>
          {crumbParts.map((part, i) => (
            <span key={i}> / <span className="font-medium text-[var(--adm-text)] capitalize">{part.replaceAll("-", " ")}</span></span>
          ))}
        </div>

        <div className="work">{children}</div>
      </div>

      {cmdOpen && (
        <div className="fixed inset-0 z-[150] flex items-start justify-center bg-black/50 p-4 pt-20" onClick={() => setCmdOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--adm-border)] bg-[var(--adm-surface)] p-3 shadow-2xl">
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
              {cmdMatches.length === 0 && <p className="px-3 py-6 text-center text-xs text-[var(--adm-muted)]">No modules match your access.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

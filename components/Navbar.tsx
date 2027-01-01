"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, Globe, Heart, Menu, Search, User, X } from "lucide-react";
import { serviceMenuItems } from "@/lib/site";
import { usePreferences } from "@/lib/preferences";
import { useCurrency } from "@/lib/currency";
import { allCities, hotelsCatalog } from "@/lib/catalog";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Hotels", href: "/hotels" },
  { label: "Holiday Packages", href: "/services/packages" },
  { label: "Experiences", href: "/services/experiences" },
  { label: "Cruises", href: "/cruises" },
  { label: "Services", href: "/services", isServices: true },
  { label: "Contact", href: "/contact" },
];

const LUX_EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlist, user, addRecentSearch } = usePreferences();
  const { region, regions, setRegion } = useCurrency();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const megaOpen = megaOpenPath === pathname;
  const setMegaOpen = (val: boolean | ((prev: boolean) => boolean)) => {
    setMegaOpenPath((prevPath) => {
      const prevOpen = prevPath === pathname;
      const nextOpen = typeof val === "function" ? val(prevOpen) : val;
      return nextOpen ? pathname : null;
    });
  };
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isHome = pathname === "/";
  const solid = !isHome || scrolled || megaOpen || mobileNavOpen;
  const isAdmin = pathname.startsWith("/rose-wood-sys-console");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpenPath(null);
    setMobileNavOpen(false);
    setRegionOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!megaOpen && !searchOpen && !mobileNavOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpenPath(null);
        setSearchOpen(false);
        setMobileNavOpen(false);
        setRegionOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMegaOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [megaOpen, searchOpen, mobileNavOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileNavOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileNavOpen]);

  if (isAdmin) return null;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/services") {
      return pathname === "/services" || pathname.startsWith("/services/visa");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) addRecentSearch(q);
    setSearchOpen(false);
    router.push(q ? `/hotels?destination=${encodeURIComponent(q)}` : "/hotels");
  };

  const quickMatches = searchQuery.trim()
    ? hotelsCatalog.filter((h) =>
        `${h.title} ${h.place} ${h.locality}`.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : hotelsCatalog.slice(0, 4);

  const switchStyle = solid
    ? "border-border bg-surface/80 text-text hover:border-gold/60"
    : "border-white/25 bg-white/10 text-white hover:border-gold-light/70 hover:bg-white/15";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-[var(--ease-luxury)] ${
          solid
            ? "border-b border-border/70 bg-canvas/80 shadow-[0_10px_40px_-32px_rgb(20_20_22/0.5)] backdrop-blur-xl"
            : "border-b border-white/10 bg-transparent"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div
          className={`rw-container flex items-center justify-between gap-4 transition-[height] duration-500 ease-[var(--ease-luxury)] ${
            scrolled ? "h-[64px]" : "h-[80px]"
          }`}
        >
          <Link href="/" aria-label="RoseWood Holidays home" className="flex shrink-0 items-center rounded-[14px] bg-white px-2.5 py-1.5 shadow-[0_6px_20px_-10px_rgb(20_20_22/0.35)]">
            <Image
              src="/logo_rosewood.png"
              alt="RoseWood Holidays"
              width={180}
              height={60}
              priority
              className={`w-auto object-contain transition-[height] duration-500 ${
                scrolled ? "h-[32px] md:h-[36px]" : "h-[36px] md:h-[42px]"
              }`}
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden items-center lg:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              if (item.isServices) {
                return (
                  <div key={item.href} ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setMegaOpen((o) => !o)}
                      onMouseEnter={() => setMegaOpen(true)}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      className={`group relative flex h-11 items-center gap-1.5 px-3 text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap uppercase transition-colors ${
                        solid
                          ? active || megaOpen
                            ? "text-primary"
                            : "text-text hover:text-primary"
                          : "text-white/90 hover:text-gold-light"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                        strokeWidth={1.6}
                      />
                      <span
                        className={`absolute right-3 bottom-2 left-3 h-px origin-left transition-transform duration-300 ${
                          solid ? "bg-gold-text" : "bg-gold-light"
                        } ${active || megaOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                      />
                    </button>

                    {megaOpen && (
                      <div
                        onMouseLeave={() => setMegaOpen(false)}
                        className="rw-fade-enter absolute top-[calc(100%+10px)] right-0 w-[660px] overflow-hidden rounded-[24px] border border-border bg-surface p-5 shadow-[var(--shadow-raised)]"
                      >
                        <div className="mb-4 flex items-center justify-between px-1">
                          <span className="rw-overline">More from the desk</span>
                          <Link
                            href="/services"
                            className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-primary uppercase hover:underline"
                          >
                            All services
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </Link>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          {serviceMenuItems.map((srv) => (
                            <Link
                              key={srv.href}
                              href={srv.href}
                              className="group overflow-hidden rounded-2xl border border-border bg-canvas transition hover:border-gold/70 hover:shadow-[var(--shadow-resting)]"
                            >
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                                <Image
                                  src={srv.image}
                                  alt={srv.label}
                                  fill
                                  sizes="210px"
                                  className="object-cover transition duration-700 group-hover:scale-105"
                                />
                              </div>
                              <div className="p-3.5">
                                <p className="text-[13px] font-semibold text-text group-hover:text-primary">{srv.label}</p>
                                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-text-muted">{srv.description}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-[12px] font-semibold text-text">
                          <Link href="/transfers" className="rounded-lg px-2 py-1.5 hover:bg-sand hover:text-primary">Private Transfers</Link>
                          <Link href="/services/packages" className="rounded-lg px-2 py-1.5 hover:bg-sand hover:text-primary">Holiday Packages</Link>
                          <Link href="/offers" className="rounded-lg px-2 py-1.5 hover:bg-sand hover:text-primary">Offers & Privileges</Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex h-11 items-center px-3 text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap uppercase transition-colors ${
                    solid
                      ? active
                        ? "text-primary"
                        : "text-text hover:text-primary"
                      : "text-white/90 hover:text-gold-light"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute right-3 bottom-2 left-3 h-px origin-left transition-transform duration-300 ${
                      solid ? "bg-gold-text" : "bg-gold-light"
                    } ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right utilities */}
          <div className="flex items-center gap-1.5">
            {/* Currency / region switcher */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setRegionOpen((o) => !o)}
                aria-expanded={regionOpen}
                aria-haspopup="listbox"
                aria-label="Choose region and currency"
                className={`flex h-10 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold tracking-[0.08em] uppercase transition ${switchStyle}`}
              >
                <Globe className="h-3.5 w-3.5" strokeWidth={1.6} />
                {region.currency}
                <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${regionOpen ? "rotate-180" : ""}`} strokeWidth={1.8} />
              </button>
              {regionOpen && (
                <ul role="listbox" className="rw-fade-enter absolute top-[calc(100%+8px)] right-0 z-10 w-60 overflow-hidden rounded-2xl border border-border bg-surface py-1.5 shadow-[var(--shadow-raised)]">
                  {regions.map((r) => (
                    <li key={r.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={r.id === region.id}
                        onClick={() => {
                          setRegion(r.id);
                          setRegionOpen(false);
                        }}
                        className={`flex min-h-11 w-full items-center justify-between gap-2 px-4 py-2 text-left text-[13px] transition hover:bg-sand ${
                          r.id === region.id ? "text-primary" : "text-text"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sand text-[9px] font-bold text-gold-text">{r.flag}</span>
                          {r.label}
                          <span className="text-[11px] text-text-muted">{r.currency}</span>
                        </span>
                        {r.id === region.id && <Check className="h-4 w-4 text-gold-text" strokeWidth={1.8} />}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search destinations and hotels"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                solid ? "text-text hover:bg-sand" : "text-white hover:bg-white/15"
              }`}
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
            <Link
              href="/wishlist"
              aria-label={`Saved wishlist (${wishlist.length})`}
              className={`relative hidden h-10 w-10 items-center justify-center rounded-full transition sm:flex ${
                solid ? "text-text hover:bg-sand" : "text-white hover:bg-white/15"
              }`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-canvas">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href={user ? "/profile" : "/login"}
              aria-label={user ? "Your profile" : "Sign in"}
              className={`hidden h-10 w-10 items-center justify-center rounded-full transition lg:flex ${
                solid ? "text-text hover:bg-sand" : "text-white hover:bg-white/15"
              }`}
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
            <Link
              href="/contact"
              className={`ml-1 hidden h-11 items-center gap-2 rounded-full px-5 text-[11px] font-bold tracking-[0.14em] uppercase transition lg:inline-flex ${
                solid
                  ? "rw-btn-primary"
                  : "rw-btn-gold"
              }`}
            >
              Plan a trip
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileNavOpen}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden ${
                solid ? "text-text hover:bg-sand" : "text-white hover:bg-white/15"
              }`}
            >
              {mobileNavOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* iOS-style full-height spring drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <>
            <motion.div
              key="drawer-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: LUX_EASE }}
              onClick={() => setMobileNavOpen(false)}
              className="fixed inset-0 z-[130] bg-ink/45 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              key="drawer"
              role="dialog"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 36, mass: 0.9 }}
              className="fixed inset-y-0 right-0 z-[135] flex w-[min(420px,92vw)] flex-col border-l border-border bg-canvas lg:hidden"
              style={{ paddingTop: "env(safe-area-inset-top, 0px)", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
            >
              <div className="flex items-center justify-between px-6 pt-5 pb-3">
                <span className="rw-overline">The RoseWood desk</span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition active:scale-90"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-6 pb-6">
                {navItems
                  .filter((i) => !i.isServices)
                  .map((item, idx) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.045, duration: 0.55, ease: LUX_EASE }}
                    >
                      <Link
                        href={item.href}
                        className={`flex min-h-[56px] items-center justify-between border-b border-border/70 font-serif text-[28px] leading-tight ${
                          isActive(item.href) ? "text-primary" : "text-text"
                        }`}
                      >
                        {item.label}
                        <ArrowRight className="h-4 w-4 text-gold-text" strokeWidth={1.5} />
                      </Link>
                    </motion.div>
                  ))}

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.55, ease: LUX_EASE }}
                  className="mt-5"
                >
                  <p className="rw-overline mb-3">Region & currency</p>
                  <div className="grid grid-cols-2 gap-2">
                    {regions.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRegion(r.id)}
                        className={`flex min-h-11 items-center justify-between rounded-xl border px-3 text-[12px] font-medium transition ${
                          r.id === region.id
                            ? "border-gold/70 bg-sand text-primary"
                            : "border-border bg-surface text-text"
                        }`}
                      >
                        {r.label}
                        <span className="text-[11px] font-bold text-gold-text">{r.currency}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.55, ease: LUX_EASE }}
                  className="mt-5 grid grid-cols-2 gap-2 text-[12px] font-semibold text-text"
                >
                  {[
                    { label: "Tours & Activities", href: "/services/tours-activities" },
                    { label: "Private Transfers", href: "/transfers" },
                    { label: "Visa Services", href: "/services/visa" },
                    { label: "My Trips", href: "/my-trips" },
                    { label: "Wishlist", href: "/wishlist" },
                    { label: user ? "My Profile" : "Login / Register", href: user ? "/profile" : "/login" },
                  ].map((l) => (
                    <Link key={l.href} href={l.href} className="flex min-h-11 items-center rounded-xl border border-border bg-surface px-3 py-2.5 hover:border-gold">
                      {l.label}
                    </Link>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.46, duration: 0.55, ease: LUX_EASE }}
                >
                  <Link href="/contact" className="rw-btn rw-btn-primary rw-btn-lg mt-5 w-full">
                    Plan a trip
                    <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[140] flex items-start justify-center bg-ink/55 px-4 pt-24 backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="rw-fade-enter w-full max-w-2xl overflow-hidden rounded-[26px] border border-border bg-surface p-5 shadow-[var(--shadow-raised)] md:p-6"
          >
            <form onSubmit={handleQuickSearch} className="flex items-center gap-3">
              <Search className="h-5 w-5 shrink-0 text-gold-text" strokeWidth={1.5} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cities, hotels, destinations…"
                autoFocus
                className="h-12 flex-1 bg-transparent text-base text-text outline-none placeholder:text-text-muted"
              />
              <button type="submit" className="rw-btn rw-btn-primary h-11 min-h-0 shrink-0">
                Search
              </button>
            </form>
            <div className="mt-4 border-t border-border pt-4">
              <p className="rw-overline mb-3">Popular destinations</p>
              <div className="flex flex-wrap gap-2">
                {allCities.slice(0, 7).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/hotels?destination=${encodeURIComponent(city)}`);
                    }}
                    className="rounded-full border border-border bg-canvas px-3.5 py-1.5 text-xs font-medium text-text hover:border-gold hover:bg-sand hover:text-primary"
                  >
                    {city}
                  </button>
                ))}
              </div>
              {searchQuery.trim() && (
                <div className="mt-4 space-y-1.5">
                  {quickMatches.slice(0, 4).map((h) => (
                    <Link
                      key={h.slug}
                      href={`/hotels/${h.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm hover:bg-sand"
                    >
                      <span className="font-medium text-text">{h.title}</span>
                      <span className="text-xs text-text-muted">{h.locality}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

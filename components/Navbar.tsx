"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Heart, Menu, Search, User, X } from "lucide-react";
import { serviceMenuItems } from "@/lib/site";
import { usePreferences } from "@/lib/preferences";
import { allCities, hotelsCatalog } from "@/lib/catalog";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import type { CopyKey } from "@/lib/locale";

const navItems: { labelKey: CopyKey; href: string; isServices?: boolean }[] = [
  { labelKey: "nav.home", href: "/" },
  { labelKey: "nav.hotels", href: "/hotels" },
  { labelKey: "nav.packages", href: "/services/packages" },
  { labelKey: "nav.experiences", href: "/services/experiences" },
  { labelKey: "nav.cruises", href: "/cruises" },
  { labelKey: "nav.services", href: "/services", isServices: true },
  { labelKey: "nav.contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlist, user, addRecentSearch, t } = usePreferences();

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
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isHome = pathname === "/";
  const isAdmin = pathname.startsWith("/rose-wood-sys-console");
  const solid = scrolled || megaOpen || mobileNavOpen || isHome;
  /** On photographic page heroes the bar floats transparent with light type. */
  const onDark = !isHome && !solid;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close every overlay as soon as the route changes.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMegaOpenPath(null);
    setMobileNavOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    if (!megaOpen && !searchOpen && !mobileNavOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpenPath(null);
        setSearchOpen(false);
        setMobileNavOpen(false);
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

  const iconButton = onDark
    ? "text-white hover:bg-white/15"
    : "text-primary-dark hover:bg-rose hover:text-primary";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-[var(--ease-luxury)] ${
          solid && !onDark
            ? "border-b border-border/70 bg-canvas/90 backdrop-blur-xl"
            : "border-b border-white/10 bg-transparent"
        }`}
      >
        <div
          className={`rw-container flex items-center justify-between gap-3 transition-[height] duration-500 ease-[var(--ease-luxury)] ${
            scrolled ? "h-[66px]" : "h-[78px] md:h-[86px]"
          }`}
        >
          <Link
            href="/"
            aria-label="RoseWood Holidays home"
            className="flex shrink-0 items-center rounded-[14px] bg-white px-2.5 py-1.5 shadow-[0_6px_20px_-12px_rgb(43_10_21_/0.45)] transition duration-500 hover:shadow-[0_10px_26px_-12px_rgb(43_10_21_/0.55)]"
          >
            <Image
              src="/logo_rosewood.png"
              alt="RoseWood Holidays"
              width={180}
              height={60}
              priority
              className={`w-auto object-contain transition-[height] duration-500 ${
                scrolled ? "h-[32px] md:h-[34px]" : "h-[36px] md:h-[40px]"
              }`}
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden items-center xl:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const label = t(item.labelKey);
              const tone = onDark
                ? active
                  ? "text-white"
                  : "text-white/75 hover:text-white"
                : active
                  ? "text-primary"
                  : "text-text hover:text-primary";

              if (item.isServices) {
                return (
                  <div key={item.href} ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setMegaOpen((o) => !o)}
                      onMouseEnter={() => setMegaOpen(true)}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      className={`group relative flex h-11 items-center gap-1.5 px-3 text-[11px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-colors ${tone}`}
                    >
                      {label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                        strokeWidth={1.6}
                      />
                      <span
                        className={`absolute right-3 bottom-2 left-3 h-px origin-left bg-current transition-transform duration-500 ${
                          active || megaOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </button>

                    {megaOpen && (
                      <div
                        onMouseLeave={() => setMegaOpen(false)}
                        className="rw-pop absolute top-[calc(100%+12px)] right-0 w-[680px] overflow-hidden rounded-[26px] border border-border bg-surface p-5 shadow-[var(--shadow-raised)]"
                      >
                        <div className="mb-4 flex items-center justify-between px-1">
                          <span className="rw-overline">More from the desk</span>
                          <Link
                            href="/services"
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase hover:underline"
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
                              className="group overflow-hidden rounded-2xl border border-border bg-canvas transition duration-500 hover:-translate-y-0.5 hover:border-gold hover:shadow-[var(--shadow-resting)]"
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
                                <p className="text-[13px] font-semibold text-primary-dark group-hover:text-primary">{srv.label}</p>
                                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-text-muted">{srv.description}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-[12px] font-medium text-primary-dark">
                          <Link href="/transfers" className="rounded-lg px-2 py-1.5 transition hover:bg-rose hover:text-primary">Private Transfers</Link>
                          <Link href="/services/packages" className="rounded-lg px-2 py-1.5 transition hover:bg-rose hover:text-primary">Holiday Packages</Link>
                          <Link href="/offers" className="rounded-lg px-2 py-1.5 transition hover:bg-rose hover:text-primary">Offers &amp; Privileges</Link>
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
                  className={`group relative flex h-11 items-center px-3 text-[11px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-colors ${tone}`}
                >
                  {label}
                  <span
                    className={`absolute right-3 bottom-2 left-3 h-px origin-left bg-current transition-transform duration-500 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right utilities */}
          <div className="flex items-center gap-1">
            <div className="hidden md:block">
              <LocaleSwitcher tone={onDark ? "dark" : "light"} />
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search destinations and hotels"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition duration-300 ${iconButton}`}
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
            <Link
              href="/wishlist"
              aria-label={`Saved wishlist (${wishlist.length})`}
              className={`relative hidden h-10 w-10 items-center justify-center rounded-full transition duration-300 sm:flex ${iconButton}`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ruby px-1 text-[9px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href={user ? "/profile" : "/login"}
              aria-label={user ? "Your profile" : "Sign in"}
              className={`hidden h-10 w-10 items-center justify-center rounded-full transition duration-300 xl:flex ${iconButton}`}
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
            <Link
              href="/contact"
              className={`ml-1.5 hidden h-11 items-center gap-2 rounded-full px-5 text-[10.5px] font-semibold tracking-[0.18em] whitespace-nowrap uppercase transition duration-300 active:scale-95 xl:inline-flex ${
                onDark
                  ? "bg-canvas text-primary hover:bg-rose"
                  : "bg-primary text-canvas hover:bg-ruby"
              }`}
            >
              {t("cta.plan")}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileNavOpen}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition duration-300 xl:hidden ${iconButton}`}
            >
              {mobileNavOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileNavOpen && (
          <div className="rw-fade-enter max-h-[calc(100svh-66px)] overflow-y-auto border-t border-border bg-canvas xl:hidden">
            <nav aria-label="Mobile navigation" className="rw-container grid gap-0.5 py-4">
              {navItems
                .filter((i) => !i.isServices)
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center justify-between rounded-2xl px-3 py-2.5 font-serif text-[27px] leading-tight transition ${
                      isActive(item.href) ? "bg-rose text-primary" : "text-primary-dark hover:bg-rose/60"
                    }`}
                  >
                    {t(item.labelKey)}
                    <ArrowRight className="h-4 w-4 text-gold-text transition group-hover:translate-x-1" strokeWidth={1.5} />
                  </Link>
                ))}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-4 text-[12px] font-medium text-text">
                {[
                  { label: "Tours & Activities", href: "/services/tours-activities" },
                  { label: "Private Transfers", href: "/transfers" },
                  { label: "Visa Services", href: "/services/visa" },
                  { label: "My Trips", href: "/my-trips" },
                  { label: "Wishlist", href: "/wishlist" },
                  { label: user ? "My Profile" : "Login / Register", href: user ? "/profile" : "/login" },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="rounded-xl border border-border bg-surface px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-gold hover:bg-rose"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-border bg-surface p-4">
                <LocaleSwitcher variant="inline" />
              </div>

              <Link href="/contact" className="rw-btn rw-btn-primary rw-btn-lg mt-3 w-full">
                {t("cta.plan")}
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[140] flex items-start justify-center bg-primary-dark/55 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rw-pop w-full max-w-2xl overflow-hidden rounded-[26px] border border-border bg-surface p-5 shadow-[var(--shadow-raised)] md:p-6"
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
                {t("search.button")}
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
                    className="rounded-full border border-border bg-canvas px-3.5 py-1.5 text-xs font-medium text-text transition hover:-translate-y-0.5 hover:border-gold hover:bg-rose hover:text-primary"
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
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition hover:bg-sand"
                    >
                      <span className="font-medium text-primary-dark">{h.title}</span>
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

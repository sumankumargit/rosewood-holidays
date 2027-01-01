"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Heart, Menu, Search, User, X } from "lucide-react";
import { serviceMenuItems } from "@/lib/site";
import { usePreferences } from "@/lib/preferences";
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

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlist, user, addRecentSearch } = usePreferences();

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
  }, [pathname]);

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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-[var(--ease-luxury)] ${
          solid
            ? "border-b border-border/80 bg-canvas/92 shadow-[0_10px_40px_-30px_rgb(6_26_38_/_0.5)] backdrop-blur-xl"
            : "border-b border-white/10 bg-transparent"
        }`}
      >
        <div
          className={`rw-container flex items-center justify-between gap-4 transition-[height] duration-500 ease-[var(--ease-luxury)] ${
            scrolled ? "h-[68px]" : "h-[84px]"
          }`}
        >
          <Link href="/" aria-label="RoseWood Holidays home" className="flex shrink-0 items-center rounded-[14px] bg-white px-2.5 py-1.5 shadow-[0_6px_20px_-10px_rgb(6_26_38_/_0.4)]">
            <Image
              src="/logo_rosewood.png"
              alt="RoseWood Holidays"
              width={180}
              height={60}
              priority
              className={`w-auto object-contain transition-[height] duration-500 ${
                scrolled ? "h-[34px] md:h-[38px]" : "h-[38px] md:h-[44px]"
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
                      className={`group relative flex h-11 items-center gap-1.5 px-3 text-[11.5px] font-semibold tracking-[0.07em] whitespace-nowrap uppercase transition-colors ${
                        solid
                          ? active || megaOpen
                            ? "text-primary"
                            : "text-text hover:text-primary"
                          : "text-white/90 hover:text-[#a8e9ee]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                        strokeWidth={1.6}
                      />
                      <span
                        className={`absolute right-3 bottom-2 left-3 h-px origin-left transition-transform duration-300 ${
                          solid ? "bg-primary" : "bg-[#a8e9ee]"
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
                                <p className="text-[13px] font-semibold text-primary-dark group-hover:text-primary">{srv.label}</p>
                                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-text-muted">{srv.description}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-[12px] font-semibold text-primary-dark">
                          <Link href="/transfers" className="rounded-lg px-2 py-1.5 hover:bg-rose hover:text-primary">Private Transfers</Link>
                          <Link href="/services/packages" className="rounded-lg px-2 py-1.5 hover:bg-rose hover:text-primary">Holiday Packages</Link>
                          <Link href="/offers" className="rounded-lg px-2 py-1.5 hover:bg-rose hover:text-primary">Offers & Privileges</Link>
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
                  className={`group relative flex h-11 items-center px-3 text-[11.5px] font-semibold tracking-[0.07em] whitespace-nowrap uppercase transition-colors ${
                    solid
                      ? active
                        ? "text-primary"
                        : "text-text hover:text-primary"
                      : "text-white/90 hover:text-[#a8e9ee]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute right-3 bottom-2 left-3 h-px origin-left transition-transform duration-300 ${
                      solid ? "bg-primary" : "bg-[#a8e9ee]"
                    } ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right utilities */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search destinations and hotels"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                solid ? "text-primary-dark hover:bg-rose" : "text-white hover:bg-white/15"
              }`}
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
            <Link
              href="/wishlist"
              aria-label={`Saved wishlist (${wishlist.length})`}
              className={`relative hidden h-10 w-10 items-center justify-center rounded-full transition sm:flex ${
                solid ? "text-primary-dark hover:bg-rose" : "text-white hover:bg-white/15"
              }`}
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
              className={`hidden h-10 w-10 items-center justify-center rounded-full transition lg:flex ${
                solid ? "text-primary-dark hover:bg-rose" : "text-white hover:bg-white/15"
              }`}
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
            <Link
              href="/contact"
              className={`ml-1 hidden h-11 items-center gap-2 rounded-full px-5 text-[11px] font-bold tracking-[0.14em] uppercase transition lg:inline-flex ${
                solid
                  ? "[background-image:var(--grad-burgundy)] text-canvas hover:brightness-110"
                  : "[background-image:var(--grad-gold-foil)] text-primary-dark hover:brightness-105"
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
                solid ? "text-primary-dark hover:bg-rose" : "text-white hover:bg-white/15"
              }`}
            >
              {mobileNavOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile nav panel */}
        {mobileNavOpen && (
          <div className="rw-fade-enter border-t border-border bg-canvas lg:hidden">
            <nav aria-label="Mobile navigation" className="rw-container grid gap-1 py-5">
              {navItems
                .filter((i) => !i.isServices)
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 font-serif text-2xl ${
                      isActive(item.href) ? "bg-rose/60 text-primary" : "text-primary-dark"
                    }`}
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-gold-text" strokeWidth={1.5} />
                  </Link>
                ))}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-4 text-[12px] font-semibold text-text">
                {[
                  { label: "Tours & Activities", href: "/services/tours-activities" },
                  { label: "Private Transfers", href: "/transfers" },
                  { label: "Visa Services", href: "/services/visa" },
                  { label: "My Trips", href: "/my-trips" },
                  { label: "Wishlist", href: "/wishlist" },
                  { label: user ? "My Profile" : "Login / Register", href: user ? "/profile" : "/login" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="rounded-xl border border-border bg-surface px-3 py-3 hover:border-gold">
                    {l.label}
                  </Link>
                ))}
              </div>
              <Link href="/contact" className="rw-btn rw-btn-primary rw-btn-lg mt-3 w-full">
                Plan a trip
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[140] flex items-start justify-center bg-primary-dark/60 px-4 pt-24 backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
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
                    className="rounded-full border border-border bg-canvas px-3.5 py-1.5 text-xs font-medium text-text hover:border-gold hover:bg-rose hover:text-primary"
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

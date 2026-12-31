"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  Heart,
  Search,
  User,
} from "lucide-react";
import BottomSheet from "@/components/ui/BottomSheet";
import { serviceMenuItems } from "@/lib/site";
import { usePreferences } from "@/lib/preferences";
import { allCities, hotelsCatalog } from "@/lib/catalog";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Hotels", href: "/hotels" },
  { label: "Transfers", href: "/transfers" },
  { label: "Services", href: "/services", isServices: true },
  { label: "Holiday Packages", href: "/holiday-packages" },
  { label: "Cruises", href: "/cruises" },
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
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isHome = pathname === "/";
  const solid = !isHome || scrolled || megaOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpenPath(null);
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
  }, [megaOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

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
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ease-[var(--ease-luxury)] ${
          solid
            ? "border-b border-border bg-canvas/96 shadow-[0_2px_18px_rgb(61_11_24_/_0.07)] backdrop-blur-md"
            : "border-b border-white/15 bg-gradient-to-b from-primary-dark/65 to-transparent"
        }`}
      >
        <div
          className={`rw-container flex items-center justify-between gap-4 transition-[height] duration-300 ${
            scrolled ? "h-[64px]" : "h-[74px]"
          }`}
        >
          {/* Brand Logo on subtle ivory plate when over photography */}
          <Link
            href="/"
            aria-label="RoseWood Holidays home"
            className={`flex shrink-0 items-center rounded-[10px] px-2.5 py-1 transition-all duration-300 ${
              solid ? "bg-transparent px-0" : "bg-canvas/95 shadow-sm"
            }`}
          >
            <Image
              src="/logo_rosewood.png"
              alt="RoseWood Holidays"
              width={180}
              height={60}
              priority
              className={`w-auto object-contain transition-[height] duration-300 ${
                scrolled ? "h-[38px] md:h-[42px]" : "h-[40px] md:h-[48px]"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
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
                      className={`group relative flex h-11 items-center gap-1 rounded-[10px] px-3 text-[13px] font-medium whitespace-nowrap transition-colors ${
                        solid
                          ? active
                            ? "text-primary"
                            : "text-text hover:text-primary"
                          : "text-white hover:text-[#e4cb93]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                        strokeWidth={1.6}
                      />
                      <span
                        className={`absolute right-3 bottom-1.5 left-3 h-[2px] origin-left rounded-full transition-transform duration-200 ${
                          solid ? "bg-primary" : "bg-[#e4cb93]"
                        } ${active || megaOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                      />
                    </button>

                    {megaOpen && (
                      <div
                        onMouseLeave={() => setMegaOpen(false)}
                        className="rw-fade-enter absolute top-[calc(100%+8px)] left-1/2 w-[680px] -translate-x-1/2 overflow-hidden rounded-[20px] border border-border bg-surface p-5 shadow-[var(--shadow-raised)]"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span className="rw-overline">Curated Extras</span>
                          <Link
                            href="/services"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            View all services
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </Link>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          {serviceMenuItems.map((srv) => (
                            <Link
                              key={srv.href}
                              href={srv.href}
                              className="group overflow-hidden rounded-2xl border border-border bg-canvas transition hover:border-gold/60 hover:shadow-[var(--shadow-resting)]"
                            >
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                                <Image
                                  src={srv.image}
                                  alt={srv.label}
                                  fill
                                  sizes="210px"
                                  className="object-cover transition duration-500 group-hover:scale-105"
                                />
                              </div>
                              <div className="p-3.5">
                                <p className="text-sm font-semibold text-primary-dark group-hover:text-primary">
                                  {srv.label}
                                </p>
                                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-muted">
                                  {srv.description}
                                </p>
                              </div>
                            </Link>
                          ))}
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
                  className={`group relative flex h-11 items-center rounded-[10px] px-3 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    solid
                      ? active
                        ? "text-primary"
                        : "text-text hover:text-primary"
                      : "text-white hover:text-[#e4cb93]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute right-3 bottom-1.5 left-3 h-[2px] origin-left rounded-full transition-transform duration-200 ${
                      solid ? "bg-primary" : "bg-[#e4cb93]"
                    } ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Utilities */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/wishlist"
              aria-label={`Saved wishlist (${wishlist.length})`}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition ${
                solid
                  ? "text-text hover:bg-rose hover:text-primary"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href="/my-trips"
              className={`flex h-10 items-center gap-1.5 rounded-[10px] px-3 text-[13px] font-medium transition whitespace-nowrap ${
                solid
                  ? "text-text hover:bg-sand hover:text-primary"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Briefcase className="h-4 w-4" strokeWidth={1.5} />
              My Trips
            </Link>
            <Link
              href={user ? "/my-trips" : "/login"}
              className={`inline-flex h-10 items-center gap-1.5 rounded-[10px] px-4 text-[13px] font-semibold transition whitespace-nowrap ${
                solid
                  ? "bg-primary text-white hover:bg-primary-dark"
                  : "border border-white/45 bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
              }`}
            >
              <User className="h-4 w-4" strokeWidth={1.5} />
              {user ? user.name.split(" ")[0] : "Login"}
            </Link>
          </div>

          {/* Mobile & Tablet compact actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search destinations and hotels"
              className={`flex h-11 w-11 items-center justify-center rounded-full transition ${
                solid
                  ? "border border-border bg-surface text-primary-dark"
                  : "border border-white/30 bg-primary-dark/40 text-white backdrop-blur-sm"
              }`}
            >
              <Search className="h-4.5 w-4.5" strokeWidth={1.5} />
            </button>
            <Link
              href="/wishlist"
              aria-label={`Saved wishlist (${wishlist.length})`}
              className={`relative flex h-11 w-11 items-center justify-center rounded-full transition ${
                solid
                  ? "border border-border bg-surface text-primary-dark"
                  : "border border-white/30 bg-primary-dark/40 text-white backdrop-blur-sm"
              }`}
            >
              <Heart className="h-4.5 w-4.5" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Full-screen mobile / tablet quick search sheet */}
      <BottomSheet
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search RoseWood"
        subtitle="Cities, hotels, packages and curated experiences"
        size="full"
      >
        <form onSubmit={handleQuickSearch} className="space-y-5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-text-muted" strokeWidth={1.5} />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Where would you like to stay?"
              autoFocus
              className="h-14 w-full rounded-[14px] border border-border-input bg-canvas pr-4 pl-12 text-base text-text focus:border-primary focus:outline-2 focus:outline-gold-text"
            />
          </div>
          <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full">
            Search hotels
          </button>

          <div>
            <p className="rw-overline mb-2.5">Popular cities</p>
            <div className="flex flex-wrap gap-2">
              {allCities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    router.push(`/hotels?destination=${encodeURIComponent(city)}`);
                  }}
                  className="rounded-full border border-border bg-sand px-3.5 py-2 text-xs font-medium text-text hover:bg-rose hover:text-primary"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="rw-overline mb-2.5">Featured stays</p>
            <div className="space-y-2.5">
              {quickMatches.map((h) => (
                <Link
                  key={h.slug}
                  href={`/hotels/${h.slug}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-2.5 transition hover:border-gold/60"
                >
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <Image src={h.image} alt={h.title} fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-primary-dark">{h.title}</p>
                    <p className="truncate text-xs text-text-muted">{h.locality}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-text-muted" strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>
        </form>
      </BottomSheet>
    </>
  );
}

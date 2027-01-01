"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Briefcase,
  Building2,
  CarFront,
  ChevronRight,
  Compass,
  FileCheck2,
  Heart,
  HelpCircle,
  Home,
  LayoutGrid,
  Luggage,
  Mail,
  Ship,
  Sparkles,
  Ticket,
  User,
} from "lucide-react";
import BottomSheet from "@/components/ui/BottomSheet";
import { usePreferences } from "@/lib/preferences";

const moreLinks = [
  { label: "Experiences, Football & F1", href: "/services/experiences", icon: Sparkles },
  { label: "Tours & Activities", href: "/services/tours-activities", icon: Compass },
  { label: "Cruises & Sailings", href: "/cruises", icon: Ship },
  { label: "Private Transfers", href: "/transfers", icon: CarFront },
  { label: "Visa Services", href: "/services/visa", icon: FileCheck2 },
  { label: "Offers & Privileges", href: "/offers", icon: Ticket },
  { label: "Saved Wishlist", href: "/wishlist", icon: Heart },
  { label: "About RoseWood", href: "/about", icon: Building2 },
  { label: "FAQ", href: "/faq", icon: HelpCircle },
  { label: "Contact Concierge", href: "/contact", icon: Mail },
  { label: "Login / Register", href: "/login", icon: User },
];

export default function MobileTabBar() {
  const pathname = usePathname();
  const { wishlist, user, t } = usePreferences();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const tabs = [
    { label: t("tab.home"), href: "/", icon: Home },
    { label: t("tab.hotels"), href: "/hotels", icon: Building2 },
    { label: t("tab.packages"), href: "/services/packages", icon: Luggage },
    { label: t("tab.trips"), href: "/my-trips", icon: Briefcase },
  ];

  if (pathname.startsWith("/rose-wood-sys-console")) return null;

  return (
    <>
      <nav
        aria-label="Mobile app navigation"
        className="fixed inset-x-0 bottom-0 z-[110] border-t border-border bg-canvas/95 backdrop-blur-xl md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid h-[68px] grid-cols-5 items-center px-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = isActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-full min-w-[44px] flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-wide transition-colors ${
                  active ? "text-primary" : "text-text-muted"
                }`}
              >
                <span className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors ${active ? "bg-primary text-canvas" : ""}`}>
                  <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 1.75 : 1.5} />
                </span>
                <span className="leading-none">{tab.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            className={`flex h-full min-w-[44px] flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-wide transition-colors ${
              moreOpen ? "text-primary" : "text-text-muted"
            }`}
          >
            <span className="relative flex h-8 w-12 items-center justify-center rounded-full">
              <LayoutGrid className="h-[19px] w-[19px]" strokeWidth={1.5} />
              {wishlist.length > 0 && <span className="absolute top-1.5 right-3 h-2 w-2 rounded-full bg-ruby" />}
            </span>
            <span className="leading-none">{t("tab.more")}</span>
          </button>
        </div>
      </nav>

      <BottomSheet
        open={moreOpen}
        onClose={() => setMoreOpen(false)}
        title="Explore RoseWood"
        subtitle="Services, saved stays and support"
        size="lg"
      >
        <div className="divide-y divide-border">
          {moreLinks.map((item) => {
            const Icon = item.icon;
            const href = item.href === "/login" && user ? "/profile" : item.href;
            return (
              <Link
                key={item.href}
                href={href}
                onClick={() => setMoreOpen(false)}
                className="flex min-h-[52px] items-center justify-between gap-3 py-3 text-sm font-medium text-text transition hover:text-primary"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose text-primary">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  {item.href === "/login" && user ? "My Profile" : item.label}
                  {item.href === "/wishlist" && wishlist.length > 0 && (
                    <span className="rounded-full bg-rose px-2 py-0.5 text-[11px] font-semibold text-primary-dark">{wishlist.length}</span>
                  )}
                </span>
                <ChevronRight className="h-4 w-4 text-text-muted" strokeWidth={1.5} />
              </Link>
            );
          })}
        </div>
      </BottomSheet>
    </>
  );
}

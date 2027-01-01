import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Item } from "@/lib/types";

type CardsProps = {
  items: (Item & { priceFrom?: number; category?: string; badge?: string })[];
  base: string;
};

export default function Cards({ items, base }: CardsProps) {
  return (
    <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.slug}
          href={`${base}/${item.slug}`}
          className="rw-card group flex h-full flex-col overflow-hidden"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="rw-card-img object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_5_14_/_0.35)_0%,transparent_45%)]" />
            <span className="absolute top-4 left-4 rounded-full bg-canvas/92 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-primary-dark uppercase backdrop-blur-sm">
              {item.length}
            </span>
            {item.badge && (
              <span className="absolute bottom-4 left-4 rounded-full [background-image:var(--grad-gold-foil)] px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-primary-dark uppercase shadow">
                {item.badge}
              </span>
            )}
            <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-primary-dark/35 text-white backdrop-blur-sm transition duration-500 group-hover:border-[#ecd093] group-hover:bg-[#ecd093] group-hover:text-primary-dark">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-gold-text uppercase">
              <MapPin className="h-3 w-3" strokeWidth={1.6} />
              {item.place}
              {item.category ? ` · ${item.category}` : ""}
            </p>
            <h3 className="mt-2 line-clamp-2 min-h-[2.2em] font-serif text-[27px] leading-[1.1] text-primary-dark transition group-hover:text-primary">
              {item.title}
            </h3>
            <p className="mt-2.5 line-clamp-2 min-h-[2.75rem] text-sm leading-relaxed text-text-muted">{item.summary}</p>
            <div className="mt-4 mb-5 flex min-h-10 flex-wrap content-start gap-1.5">
              {item.includes.slice(0, 3).map((inc) => (
                <span key={inc} className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium text-text">
                  {inc}
                </span>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
              {item.priceFrom ? (
                <span className="text-[11px] font-bold tracking-[0.12em] text-text-muted uppercase">
                  On request
                </span>
              ) : (
                <span className="text-[11px] font-bold tracking-[0.12em] text-text-muted uppercase">Tailored quote</span>
              )}
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-primary uppercase">
                Explore
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

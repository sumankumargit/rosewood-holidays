import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { Item } from "@/lib/types";
import { formatINR } from "@/lib/format";

type CardsProps = {
  items: (Item & { priceFrom?: number; category?: string })[];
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
            <span className="absolute top-3 left-3 rounded-full bg-surface/92 px-3 py-1 text-[11px] font-semibold text-primary-dark backdrop-blur-sm">
              {item.length}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <p className="flex items-center gap-1.5 text-xs font-medium text-text-muted">
              <MapPin className="h-3.5 w-3.5 text-gold-text" strokeWidth={1.5} />
              {item.place}
              {item.category ? ` · ${item.category}` : ""}
            </p>
            <h3 className="mt-2 min-h-[2.4em] line-clamp-2 font-serif text-[25px] leading-snug font-semibold text-primary-dark transition group-hover:text-primary">
              {item.title}
            </h3>
            <p className="mt-2 min-h-[2.75rem] line-clamp-2 text-sm text-text-muted">{item.summary}</p>
            <div className="mt-3 mb-4 flex min-h-12 flex-wrap content-start gap-1.5">
              {item.includes.slice(0, 3).map((inc) => (
                <span key={inc} className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-text">
                  {inc}
                </span>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
              {item.priceFrom ? (
                <div>
                  <span className="text-[11px] text-text-muted">From (sample)</span>
                  <p className="rw-price text-lg text-primary-dark">{formatINR(item.priceFrom)}</p>
                </div>
              ) : (
                <span className="text-xs font-medium text-text-muted">Request custom quote</span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                Explore
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

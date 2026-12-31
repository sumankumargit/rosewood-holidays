import { Suspense } from "react";
import HotelsListingClient from "@/components/hotels/HotelsListingClient";
import JsonLd from "@/components/JsonLd";
import items from "@/data/hotels.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/hotels";
const title = "Hotels & Resorts";
const description =
  "Browse curated beachfront, city and island hotels with transparent taxes, room comparisons and clear cancellation terms.";
const image =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function HotelsPage() {
  return (
    <div className="bg-canvas pt-[96px] pb-20">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: items.map((i, n) => ({
            "@type": "ListItem",
            position: n + 1,
            name: i.title,
            url: `${site.url}${path}/${i.slug}`,
          })),
        }}
      />

      <div className="rw-container">
        <header className="mb-8 max-w-2xl">
          <p className="rw-overline mb-2">Signature Collection</p>
          <h1 className="rw-h1 text-primary-dark">Stays worth travelling for</h1>
          <p className="mt-2.5 text-base text-text-muted">{description}</p>
        </header>

        <Suspense
          fallback={
            <div className="space-y-4">
              <div className="rw-skeleton h-20 w-full rounded-[20px]" />
              <div className="rw-skeleton h-52 w-full rounded-[20px]" />
              <div className="rw-skeleton h-52 w-full rounded-[20px]" />
            </div>
          }
        >
          <HotelsListingClient />
        </Suspense>
      </div>
    </div>
  );
}

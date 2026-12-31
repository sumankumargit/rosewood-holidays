import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { packagesCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/holiday-packages";
const title = "Holiday Packages";
const description =
  "Private and fixed-departure itineraries across honeymoons, family journeys, safaris and coastal escapes — with clear day-by-day pacing.";
const image =
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function HolidayPackagesPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: packagesCatalog.map((i, n) => ({
            "@type": "ListItem",
            position: n + 1,
            name: i.title,
            url: `${site.url}${path}/${i.slug}`,
          })),
        }}
      />
      <Hero overline="Curated Itineraries" title="Escapes, already imagined" text={description} image={image} />
      <section className="rw-container py-14">
        <Cards items={packagesCatalog} base={path} />
      </section>
    </div>
  );
}

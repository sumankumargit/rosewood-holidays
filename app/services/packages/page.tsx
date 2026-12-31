import PackagesShowcase from "@/components/packages/PackagesShowcase";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";
import { packagesCatalog } from "@/lib/catalog";
import { site } from "@/lib/site";

const path = "/services/packages";
const title = "Holiday Packages";
const description =
  "Private and fixed-departure itineraries across the UAE, Maldives, Thailand, Mauritius and Indonesia — with day-by-day pacing and custom trip design.";

export const metadata = pageMeta(title, description, path, "/images/travel/photo-1514282401047-d79a71a590e8.jpg");

export default function PackagesPage() {
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"], [title, path]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: packagesCatalog.map((i, n) => ({
            "@type": "ListItem",
            position: n + 1,
            name: i.title,
            url: `${site.url}/holiday-packages/${i.slug}`,
          })),
        }}
      />
      <PackagesShowcase />
    </>
  );
}

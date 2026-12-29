import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import items from "@/data/tours.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/services/tours-activities";
const title = "Tours & Activities";
const description = "Guided tours and activities with pickup, timed to suit you.";
const image = "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function Page() {
  return (
    <div className="page-tours">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: `${site.url}${path}/${i.slug}` })) }} />
      <Hero title={"Days out, well planned"} text={description} image={image} />
      <section className="wrap"><h2>{title}</h2><Cards items={items} base={path} /></section>
    </div>
  );
}

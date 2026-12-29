import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import items from "@/data/cruises.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/cruises";
const title = "Cruises";
const description = "Dinner cruises and island sailings arranged with pickup.";
const image = "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function Page() {
  return (
    <div className="page-cruises">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: `${site.url}${path}/${i.slug}` })) }} />
      <Hero title={"See it from the water"} text={description} image={image} />
      <section className="wrap"><h2>{title}</h2><Cards items={items} base={path} /></section>
    </div>
  );
}

import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import items from "@/data/visa.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/services/visa";
const title = "Visa Services";
const description = "Document checklists and application support for your destination.";
const image = "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function Page() {
  return (
    <div className="page-visa">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: `${site.url}${path}/${i.slug}` })) }} />
      <Hero title={"Visa help, step by step"} text={description} image={image} />
      <section className="wrap"><h2>{title}</h2><Cards items={items} base={path} /></section>
    </div>
  );
}

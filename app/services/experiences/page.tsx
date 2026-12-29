import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import items from "@/data/experiences.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/services/experiences";
const title = "Experiences & Events";
const description = "Private dinners, celebrations and group events arranged for you.";
const image = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function Page() {
  return (
    <div className="page-experiences">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: `${site.url}${path}/${i.slug}` })) }} />
      <Hero title={"Evenings to remember"} text={description} image={image} />
      <section className="wrap"><h2>{title}</h2><Cards items={items} base={path} /></section>
    </div>
  );
}

import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { cruisesCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/cruises";
const title = "Cruises & Sailings";
const description = "Evening dinner cruises, private island sails and overnight heritage voyages with itemized port guidance.";
const image = "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function CruisesPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <Hero overline="Ocean & River Routes" title="Cruises with every port briefed" text={description} image={image} />
      <section className="rw-container py-14">
        <Cards items={cruisesCatalog} base={path} />
      </section>
    </div>
  );
}

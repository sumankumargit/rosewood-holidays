import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { toursCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/services/tours-activities";
const title = "Tours & Activities";
const description = "Guided walks, desert safaris, private boat days and local excursions paced around you.";
const image = "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function ToursPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"], [title, path]])} />
      <Hero overline="Guided Discovery" title={title} text={description} image={image} />
      <section className="rw-container py-14"><Cards items={toursCatalog} base={path} /></section>
    </div>
  );
}

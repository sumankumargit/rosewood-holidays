import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { experiencesCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/services/experiences";
const title = "Experiences & Events";
const description = "Private dining, celebration evenings, hot-air balloon mornings and curated local moments.";
const image = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function ExperiencesPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"], [title, path]])} />
      <Hero overline="Private Access" title={title} text={description} image={image} />
      <section className="rw-container py-14"><Cards items={experiencesCatalog} base={path} /></section>
    </div>
  );
}

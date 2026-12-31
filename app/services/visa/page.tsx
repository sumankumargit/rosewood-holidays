import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { visaCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/services/visa";
const title = "Visa Services";
const description = "Structured document checklists, six-month passport validity checks and application guidance. Approval rests solely with the authorities.";
const image = "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function VisaPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"], [title, path]])} />
      <Hero overline="Documentation Support" title={title} text={description} image={image} />
      <section className="rw-container py-14"><Cards items={visaCatalog} base={path} /></section>
    </div>
  );
}

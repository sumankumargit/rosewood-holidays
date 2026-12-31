import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { transfersCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/transfers";
const title = "Private Transfers";
const description = "Airport pickups, point-to-point rides and full-day chauffeurs with flight tracking and luggage help.";
const image = "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=80";

export const metadata = pageMeta(title, description, path, image);

export default function TransfersPage() {
  return (
    <div className="bg-canvas pb-20">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <Hero overline="Seamless Arrivals" title="Private transfers & chauffeurs" text={description} image={image} />
      <section className="rw-container py-14">
        <Cards items={transfersCatalog} base={path} />
      </section>
    </div>
  );
}

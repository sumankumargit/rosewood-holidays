import Link from "next/link";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

const image = "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=1400&q=80";
export const metadata = pageMeta("Travel services", "Tours, events and visa support for your trip.", "/services", image);

export default function Services() {
  return (
    <div className="page-services">
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"]])} />
      <Hero title="Travel services" text="Add what your trip needs." image={image} />
      <section className="wrap rows">
        <Link href="/services/tours-activities"><h2>Tours & Activities</h2><p>Guided days out with pickup.</p></Link>
        <Link href="/services/experiences"><h2>Experiences & Events</h2><p>Private dinners and celebrations.</p></Link>
        <Link href="/services/visa"><h2>Visa Services</h2><p>Checklists and application support.</p></Link>
      </section>
    </div>
  );
}

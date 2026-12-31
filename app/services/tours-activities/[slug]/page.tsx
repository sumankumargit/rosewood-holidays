import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceDetailView from "@/components/ServiceDetailView";
import { activitiesCatalog, toursCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const allItems = [...toursCatalog, ...activitiesCatalog];
export function generateStaticParams() {
  return allItems.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = allItems.find((i) => i.slug === slug);
  if (!item) return {};
  return pageMeta(item.title, item.summary, `/services/tours-activities/${slug}`, item.image);
}
export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = allItems.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Tours & Activities", "/services/tours-activities"], [item.title, `/services/tours-activities/${slug}`]])} />
      <ServiceDetailView
        serviceKey={activitiesCatalog.some((a) => a.slug === slug) ? "activities" : "tours"}
        backHref="/services/tours-activities"
        backLabel="Tours & Activities"
        item={item}
      />
    </>
  );
}

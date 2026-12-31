import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceDetailView from "@/components/ServiceDetailView";
import { toursCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return toursCatalog.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = toursCatalog.find((i) => i.slug === slug);
  if (!item) return {};
  return pageMeta(item.title, item.summary, `/services/tours-activities/${slug}`, item.image);
}
export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = toursCatalog.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Tours & Activities", "/services/tours-activities"], [item.title, `/services/tours-activities/${slug}`]])} />
      <ServiceDetailView serviceKey="tours" backHref="/services/tours-activities" backLabel="Tours & Activities" item={item} />
    </>
  );
}

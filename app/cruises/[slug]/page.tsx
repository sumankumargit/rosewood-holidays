import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceDetailView from "@/components/ServiceDetailView";
import { cruisesCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return cruisesCatalog.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = cruisesCatalog.find((i) => i.slug === slug);
  if (!item) return {};
  return pageMeta(item.title, item.summary, `/cruises/${slug}`, item.image);
}
export default async function CruiseDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = cruisesCatalog.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Cruises", "/cruises"], [item.title, `/cruises/${slug}`]])} />
      <ServiceDetailView serviceKey="cruises" backHref="/cruises" backLabel="Cruises" item={item} />
    </>
  );
}

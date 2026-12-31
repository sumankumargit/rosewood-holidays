import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceDetailView from "@/components/ServiceDetailView";
import { visaCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return visaCatalog.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = visaCatalog.find((i) => i.slug === slug);
  if (!item) return {};
  return pageMeta(item.title, item.summary, `/services/visa/${slug}`, item.image);
}
export default async function VisaDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = visaCatalog.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Visa Services", "/services/visa"], [item.title, `/services/visa/${slug}`]])} />
      <ServiceDetailView serviceKey="visa" backHref="/services/visa" backLabel="Visa Services" item={item} />
    </>
  );
}

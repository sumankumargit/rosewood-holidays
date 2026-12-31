import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceDetailView from "@/components/ServiceDetailView";
import { experiencesCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return experiencesCatalog.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = experiencesCatalog.find((i) => i.slug === slug);
  if (!item) return {};
  return pageMeta(item.title, item.summary, `/services/experiences/${slug}`, item.image);
}
export default async function ExperienceDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = experiencesCatalog.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Experiences", "/services/experiences"], [item.title, `/services/experiences/${slug}`]])} />
      <ServiceDetailView serviceKey="experiences" backHref="/services/experiences" backLabel="Experiences & Events" item={item} />
    </>
  );
}

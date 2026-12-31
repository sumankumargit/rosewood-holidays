import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceDetailView from "@/components/ServiceDetailView";
import { packagesCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return packagesCatalog.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = packagesCatalog.find((i) => i.slug === slug);
  if (!item) return {};
  return pageMeta(item.title, item.summary, `/services/packages/${slug}`, item.image);
}

export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = packagesCatalog.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Holiday Packages", "/services/packages"], [item.title, `/services/packages/${slug}`]])} />
      <ServiceDetailView serviceKey="packages" backHref="/services/packages" backLabel="Holiday Packages" item={item} />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceDetailView from "@/components/ServiceDetailView";
import { transfersCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return transfersCatalog.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = transfersCatalog.find((i) => i.slug === slug);
  if (!item) return {};
  return pageMeta(item.title, item.summary, `/transfers/${slug}`, item.image);
}
export default async function TransferDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = transfersCatalog.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Transfers", "/transfers"], [item.title, `/transfers/${slug}`]])} />
      <ServiceDetailView serviceKey="transfers" backHref="/transfers" backLabel="Transfers" item={item} />
    </>
  );
}

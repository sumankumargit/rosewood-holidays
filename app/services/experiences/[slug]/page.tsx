import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import items from "@/data/experiences.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const base = "/services/experiences";
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return items.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = items.find((i) => i.slug === slug);
  if (!item) return {};
  return pageMeta(`${item.title}, ${item.place}`, item.summary, `${base}/${slug}`, item.image);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = items.find((i) => i.slug === slug);
  if (!item) notFound();
  const url = `${site.url}${base}/${slug}`;
  return (
    <div className="page-experiences-detail">
      <JsonLd data={crumbs([["Home", "/"], ["Experiences & Events", base], [item.title, `${base}/${slug}`]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: item.title, description: item.summary, image: item.image, url }} />
      <Hero title={item.title} text={`${item.place}, ${item.length.toLowerCase()}`} image={item.image} />
      <section className="wrap split">
        <div>
          <Link href={base} className="back">Back to {"Experiences & Events"}</Link>
          <h2>Overview</h2>
          <p>{item.summary}</p>
          <ul>{item.includes.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="box"><h2>Ask for a quote</h2><EnquiryForm subject={item.title} /></div>
      </section>
    </div>
  );
}

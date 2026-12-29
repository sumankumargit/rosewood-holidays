import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta(title: string, description: string, path: string, image: string): Metadata {
  return {
    title: { absolute: `${title} | ${site.name}` },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function crumbs(list: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
  };
}

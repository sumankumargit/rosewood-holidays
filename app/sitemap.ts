import type { MetadataRoute } from "next";
import hotels from "@/data/hotels.json";
import transfers from "@/data/transfers.json";
import tours from "@/data/tours.json";
import experiences from "@/data/experiences.json";
import visa from "@/data/visa.json";
import packages from "@/data/packages.json";
import cruises from "@/data/cruises.json";
import { policyPages } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/hotels",
    "/holiday-packages",
    "/transfers",
    "/cruises",
    "/services",
    "/services/tours-activities",
    "/services/experiences",
    "/services/visa",
    "/offers",
    "/about",
    "/contact",
    "/faq",
    "/design-system",
  ];

  const groups = [
    ["/hotels", hotels],
    ["/transfers", transfers],
    ["/services/tours-activities", tours],
    ["/services/experiences", experiences],
    ["/services/visa", visa],
    ["/holiday-packages", packages],
    ["/cruises", cruises],
  ] as const;

  const detailPaths = groups.flatMap(([base, list]) => list.map((i) => `${base}/${i.slug}`));
  const policies = policyPages.map((p) => `/policies/${p.slug}`);

  return [...staticPaths, ...detailPaths, ...policies].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    changeFrequency: p === "/" ? "daily" : "weekly",
    priority: p === "/" ? 1 : p.split("/").length === 2 ? 0.85 : 0.7,
  }));
}

import type { MetadataRoute } from "next";
import hotels from "@/data/hotels.json";
import transfers from "@/data/transfers.json";
import tours from "@/data/tours.json";
import experiences from "@/data/experiences.json";
import visa from "@/data/visa.json";
import packages from "@/data/packages.json";
import cruises from "@/data/cruises.json";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const groups = [["/hotels", hotels], ["/transfers", transfers], ["/services/tours-activities", tours], ["/services/experiences", experiences], ["/services/visa", visa], ["/holiday-packages", packages], ["/cruises", cruises]] as const;
  const paths = [...["/", "/services", "/contact"], ...groups.flatMap(([base, list]) => [base, ...list.map((i) => `${base}/${i.slug}`)])];
  return paths.map((p) => ({ url: site.url + p }));
}

import CruisesClient from "@/components/cruises/CruisesClient";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/cruises";
const title = "Cruises & Sailings";
const description =
  "Evening dinner cruises, private superyacht charters and overnight voyages with deck, suite and shore-day planning handled by one desk.";
const image = "/images/travel/photo-1548574505-5e239809ee19.jpg";

export const metadata = pageMeta(title, description, path, image);

export default function CruisesPage() {
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <CruisesClient />
    </>
  );
}

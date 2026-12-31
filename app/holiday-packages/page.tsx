import PackagesShowcase from "@/components/packages/PackagesShowcase";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/holiday-packages";
const title = "Holiday Packages";
const description =
  "Private and fixed-departure itineraries across the UAE, Maldives, Thailand, Mauritius and Indonesia — with day-by-day pacing and custom trip design.";

export const metadata = pageMeta(title, description, path, "/images/travel/photo-1514282401047-d79a71a590e8.jpg");

export default function HolidayPackagesPage() {
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <PackagesShowcase />
    </>
  );
}

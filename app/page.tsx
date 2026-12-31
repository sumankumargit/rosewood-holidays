import HomeHero from "@/components/home/HomeHero";
import HomeSections from "@/components/home/HomeSections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Luxury Hotels, Curated Holidays, Cruises & Visa Guidance",
  "Experience calm luxury travel booking with RoseWood Holidays. Handpicked hotels, curated holiday packages, private transfers, tours, experiences, cruises and visa guidance.",
  "/",
  "/images/travel/photo-1514282401047-d79a71a590e8.jpg"
);

export default function HomePage() {
  return (
    <div className="bg-canvas">
      <HomeHero />
      <HomeSections />
    </div>
  );
}

import HomeHero from "@/components/home/HomeHero";
import HomeSections from "@/components/home/HomeSections";
import SearchPanel from "@/components/home/SearchPanel";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Luxury Hotels, Curated Holidays, Cruises & Visa Guidance",
  "Experience calm luxury travel booking with RoseWood Holidays. Handpicked hotels, curated holiday packages, private transfers, tours, experiences, cruises and visa guidance.",
  "/",
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80"
);

export default function HomePage() {
  return (
    <div className="bg-canvas">
      <HomeHero />
      <SearchPanel />
      <HomeSections />
    </div>
  );
}

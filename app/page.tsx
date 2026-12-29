import Link from "next/link";
import Cards from "@/components/Cards";
import EnquiryForm from "@/components/EnquiryForm";
import Hero from "@/components/Hero";
import hotels from "@/data/hotels.json";
import packages from "@/data/packages.json";
import { pageMeta } from "@/lib/seo";

const image = "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80";
export const metadata = pageMeta("Holidays planned around you", "Holiday packages, hotels, cruises, transfers, tours and visa support.", "/", image);

const tiles = [["Cruises", "/cruises", "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1400&q=80"], ["Transfers", "/transfers", "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=80"], ["Tours & Activities", "/services/tours-activities", "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=1400&q=80"], ["Experiences & Events", "/services/experiences", "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80"]];

export default function Home() {
  return (
    <div className="page-home">
      <Hero tall title="Go further, feel at home" text="Tell us where and when. We arrange the stay, the journey and the days in between." image={image}>
        <Link href="/holiday-packages" className="btn light">See holiday packages</Link>
      </Hero>
      <section className="wrap"><h2>Holidays to start from</h2><Cards items={packages} base="/holiday-packages" /></section>
      <section className="wrap">
        <h2>Everything around the trip</h2>
        <div className="tiles">
          {tiles.map(([name, href, pic]) => <Link key={href} href={href} style={{ backgroundImage: `linear-gradient(#351d2700 40%, #351d27d0), url("${pic}")` }}>{name}</Link>)}
        </div>
      </section>
      <section className="wrap"><h2>Places to stay</h2><Cards items={hotels} base="/hotels" /></section>
      <section className="band"><div className="wrap split"><h2>Tell us about your trip</h2><EnquiryForm /></div></section>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const columns: [string, [string, string][]][] = [
  ["Travel", [["Holiday Packages", "/holiday-packages"], ["Hotels", "/hotels"], ["Cruises", "/cruises"], ["Transfers", "/transfers"]]],
  ["Services", [["Tours & Activities", "/services/tours-activities"], ["Experiences & Events", "/services/experiences"], ["Visa Services", "/services/visa"]]],
  ["Company", [["Home", "/"], ["All services", "/services"], ["Contact us", "/contact"]]],
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap cta">
        <h2>Where would you like to wake up next?</h2>
        <Link href="/contact" className="btn light">Plan my trip</Link>
      </div>
      <div className="wrap cols">
        <div>
          <span className="plate"><Image src="/logo_rosewood.png" alt={site.name} width={360} height={120} /></span>
          <p>Holidays, stays and travel services arranged around you.</p>
          <p>{site.phone}</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        {columns.map(([title, links]) => (
          <div key={title}>
            <h3>{title}</h3>
            {links.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}
          </div>
        ))}
      </div>
      <p className="wrap legal">© {site.name}. All rights reserved.</p>
    </footer>
  );
}

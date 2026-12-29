"""RoseWood Holidays generator (Next.js 16 App Router, plain CSS). Run in the project root:
    python build_rosewood_v2.py
"""
import json, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent

# Edit these with real details. Blank values are hidden.
SITE = {"name": "RoseWood Holidays", "url": "https://rosewoodholidays.com",
        "email": "hello@example.com", "phone": "", "whatsapp": ""}


def img(i):
    return f"https://images.unsplash.com/photo-{i}?auto=format&fit=crop&w=1400&q=80"


SEA, BALI, THAI, HOTEL, RESORT = "1514282401047-d79a71a590e8", "1537996194471-e657df975ab4", "1528181304800-259b08848526", "1582719508461-905c673771fd", "1566073771259-6a8506099945"
DUBAI, CAR, DESERT, REEF, SHIP = "1512453979798-5ea266f8880c", "1449965408869-eaa3f722e40d", "1451337516015-6b6e9a44a8a3", "1544551763-46a013bb70d5", "1548574505-5e239809ee19"

# route, data file, menu name, schema type, hero image, heading, SEO description
CATS = [
 ("hotels", "hotels", "Hotels", "Hotel", RESORT, "Stays worth travelling for", "Beachfront, city and island hotels chosen around how you like to travel."),
 ("transfers", "transfers", "Transfers", "Service", CAR, "Arrive without the queue", "Private airport and city transfers with a driver waiting for you."),
 ("services/tours-activities", "tours", "Tours & Activities", "TouristTrip", DESERT, "Days out, well planned", "Guided tours and activities with pickup, timed to suit you."),
 ("services/experiences", "experiences", "Experiences & Events", "Service", REEF, "Evenings to remember", "Private dinners, celebrations and group events arranged for you."),
 ("services/visa", "visa", "Visa Services", "Service", DUBAI, "Visa help, step by step", "Document checklists and application support for your destination."),
 ("holiday-packages", "packages", "Holiday Packages", "TouristTrip", BALI, "Holidays planned end to end", "Multi-day holiday packages with stays, transfers and days out."),
 ("cruises", "cruises", "Cruises", "TouristTrip", SHIP, "See it from the water", "Dinner cruises and island sailings arranged with pickup."),
]

# data file: slug | title | place | length | summary | includes (comma separated) | image
ROWS = {
 "hotels": [("palm-suites-dubai", "Palm beachfront suites", "Dubai", "Flexible stay", "Sea-facing suites with a private beach.", "Breakfast,Beach access,Spa", HOTEL),
            ("mauritius-coast", "Mauritius coast resort", "Mauritius", "Flexible stay", "Gardens running down to a calm bay.", "Breakfast,Water sports,Family rooms", RESORT)],
 "transfers": [("dubai-airport", "Dubai airport transfer", "Dubai", "One way", "A driver meets you at arrivals.", "Meet and greet,Luggage help,Flight tracking", CAR),
               ("city-chauffeur", "Chauffeur for the day", "Dubai", "Full day", "A car and driver at your pace.", "Private car,Driver,Flexible stops", DUBAI)],
 "tours": [("desert-safari", "Evening desert safari", "Dubai", "Half day", "Dunes, sunset and dinner at camp.", "Hotel pickup,Camp dinner,Guide", DESERT),
           ("phang-nga-boat", "Phang Nga Bay boat day", "Thailand", "Full day", "Limestone islands and quiet coves.", "Boat,Lunch,Guide", THAI)],
 "experiences": [("private-beach-dinner", "Private beach dinner", "Maldives", "Evening", "A table for two on the sand.", "Set menu,Private host,Table styling", REEF),
                 ("celebration-evening", "Celebration evening", "Dubai", "Evening", "A planned party for family or colleagues.", "Venue search,Decor,Catering", DUBAI)],
 "visa": [("uae-tourist-visa", "UAE tourist visa support", "UAE", "Timing varies", "Help preparing your visitor visa application. Approval rests with the authorities.", "Document checklist,Form review,Status follow-up", DUBAI),
          ("thailand-visa", "Thailand entry support", "Thailand", "Timing varies", "Guidance on current entry rules for your passport.", "Eligibility check,Document checklist,Application help", THAI)],
 "packages": [("maldives-lagoon", "Maldives lagoon escape", "Maldives", "5 nights", "An overwater villa and slow days on the reef.", "Villa stay,Transfers,Sunset cruise", SEA),
              ("bali-highlands", "Bali highlands and coast", "Indonesia", "7 nights", "Ubud mornings, then time by the sea.", "Two hotels,Temple tour,Private driver", BALI)],
 "cruises": [("marina-dinner", "Marina dinner cruise", "Dubai", "2 hours", "Dinner on deck under the marina towers.", "Dinner,Soft drinks,Pickup on request", DUBAI),
             ("andaman-sail", "Andaman island sail", "Thailand", "Full day", "Swim stops between green islands.", "Boat,Lunch,Snorkel gear", SHIP)],
}

F = {}

F["next.config.ts"] = """import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
"""
F["postcss.config.mjs"] = "const config = { plugins: {} };\n\nexport default config;\n"

F["lib/seo.ts"] = """import type { Metadata } from "next";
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
"""

F["lib/types.ts"] = """export type Item = {
  slug: string; title: string; place: string; length: string;
  summary: string; includes: string[]; image: string;
};
"""

F["components/JsonLd.tsx"] = """export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\\\u003c") }} />;
}
"""

F["components/Navbar.tsx"] = """"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const services = [["Tours & Activities", "/services/tours-activities"], ["Experiences & Events", "/services/experiences"], ["Visa Services", "/services/visa"]];
const before = [["Home", "/"], ["Hotels", "/hotels"], ["Transfers", "/transfers"]];
const after = [["Holiday Packages", "/holiday-packages"], ["Cruises", "/cruises"]];
const tabs = [
  ["Home", "/", "M4 11l8-7 8 7v9h-5v-6H9v6H4z"],
  ["Hotels", "/hotels", "M3 19V6m0 8h18v5M7 11h.01M11 14v-4h7a3 3 0 013 3v1"],
  ["Packages", "/holiday-packages", "M4 8h16v12H4zM9 8V4h6v4"],
  ["Services", "/services", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
];

export default function Navbar() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const close = () => { setMenu(false); setDrop(false); };
  const link = ([name, href]: string[]) => (
    <Link key={href} href={href} onClick={close} aria-current={active(href) ? "page" : undefined}>{name}</Link>
  );

  return (
    <>
      <header className="topbar">
        <div className="wrap">
          <Link href="/" onClick={close} className="logo">
            <Image src="/logo_rosewood.png" alt="RoseWood Holidays" width={360} height={120} priority />
          </Link>
          <nav className="desk" aria-label="Main">
            {before.map(link)}
            <div className="drop" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
              <button aria-expanded={drop} onClick={() => setDrop(!drop)} data-on={active("/services")}>Services</button>
              {drop && <div className="panel">{services.map(link)}</div>}
            </div>
            {after.map(link)}
          </nav>
          <Link href="/contact" onClick={close} className="btn small">Contact us</Link>
        </div>
      </header>

      {menu && (
        <div className="sheet-back" onClick={close}>
          <nav className="sheet" aria-label="All pages" onClick={(e) => e.stopPropagation()}>
            {[...before, ...after].map(link)}
            <p>Services</p>
            {services.map(link)}
            {link(["Contact us", "/contact"])}
          </nav>
        </div>
      )}
      <nav className="tabbar" aria-label="Quick links">
        {tabs.map(([name, href, d]) => (
          <Link key={href} href={href} onClick={close} aria-current={active(href) ? "page" : undefined}>
            <svg viewBox="0 0 24 24"><path d={d} /></svg>{name}
          </Link>
        ))}
        <button onClick={() => setMenu(!menu)} aria-expanded={menu}>
          <svg viewBox="0 0 24 24"><path d={menu ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>Menu
        </button>
      </nav>
    </>
  );
}
"""

F["components/Footer.tsx"] = """import Image from "next/image";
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
"""

F["components/Hero.tsx"] = """export default function Hero({ title, text, image, tall, children }: { title: string; text: string; image: string; tall?: boolean; children?: React.ReactNode }) {
  return (
    <section className={tall ? "hero tall" : "hero"} style={{ backgroundImage: `linear-gradient(#351d2730, #351d27e0), url("${image}")` }}>
      <div className="wrap"><h1>{title}</h1><p>{text}</p>{children}</div>
    </section>
  );
}
"""

F["components/Cards.tsx"] = """import Link from "next/link";
import type { Item } from "@/lib/types";

export default function Cards({ items, base }: { items: Item[]; base: string }) {
  return (
    <div className="grid">
      {items.map((i) => (
        <Link key={i.slug} href={`${base}/${i.slug}`} className="card">
          <span className="pic" style={{ backgroundImage: `url("${i.image}")` }} />
          <h3>{i.title}</h3>
          <p>{i.summary}</p>
          <small>{i.place}, {i.length.toLowerCase()}</small>
        </Link>
      ))}
    </div>
  );
}
"""

F["components/EnquiryForm.tsx"] = """"use client";
import { site } from "@/lib/site";

export default function EnquiryForm({ subject = "A holiday" }: { subject?: string }) {
  function send(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Enquiry: ${subject}\\nName: ${f.get("name")}\\nDates: ${f.get("dates")}\\nDetails: ${f.get("details")}`;
    window.location.assign(site.whatsapp
      ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
      : `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`);
  }
  return (
    <form onSubmit={send}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Travel dates<input name="dates" /></label>
      <label>What would you like?<textarea name="details" rows={4} /></label>
      <button className="btn">{site.whatsapp ? "Send on WhatsApp" : "Send by email"}</button>
    </form>
  );
}
"""

LIST = """import Cards from "@/components/Cards";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import items from "@/data/__FILE__.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/__ROUTE__";
const title = __NAME__;
const description = __DESC__;
const image = "__IMG__";

export const metadata = pageMeta(title, description, path, image);

export default function Page() {
  return (
    <div className="page-__FILE__">
      <JsonLd data={crumbs([["Home", "/"], [title, path]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: `${site.url}${path}/${i.slug}` })) }} />
      <Hero title={__HEAD__} text={description} image={image} />
      <section className="wrap"><h2>{title}</h2><Cards items={items} base={path} /></section>
    </div>
  );
}
"""

DETAIL = """import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import items from "@/data/__FILE__.json";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const base = "/__ROUTE__";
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
    <div className="page-__FILE__-detail">
      <JsonLd data={crumbs([["Home", "/"], [__NAME__, base], [item.title, `${base}/${slug}`]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "__TYPE__", name: item.title, description: item.summary, image: item.image, url }} />
      <Hero title={item.title} text={`${item.place}, ${item.length.toLowerCase()}`} image={item.image} />
      <section className="wrap split">
        <div>
          <Link href={base} className="back">Back to {__NAME__}</Link>
          <h2>Overview</h2>
          <p>{item.summary}</p>
          <ul>{item.includes.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="box"><h2>Ask for a quote</h2><EnquiryForm subject={item.title} /></div>
      </section>
    </div>
  );
}
"""

F["app/page.tsx"] = """import Link from "next/link";
import Cards from "@/components/Cards";
import EnquiryForm from "@/components/EnquiryForm";
import Hero from "@/components/Hero";
import hotels from "@/data/hotels.json";
import packages from "@/data/packages.json";
import { pageMeta } from "@/lib/seo";

const image = "__SEA__";
export const metadata = pageMeta("Holidays planned around you", "Holiday packages, hotels, cruises, transfers, tours and visa support.", "/", image);

const tiles = [["Cruises", "/cruises", "__SHIP__"], ["Transfers", "/transfers", "__CAR__"], ["Tours & Activities", "/services/tours-activities", "__DESERT__"], ["Experiences & Events", "/services/experiences", "__REEF__"]];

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
"""

F["app/services/page.tsx"] = """import Link from "next/link";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

const image = "__DESERT__";
export const metadata = pageMeta("Travel services", "Tours, events and visa support for your trip.", "/services", image);

export default function Services() {
  return (
    <div className="page-services">
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"]])} />
      <Hero title="Travel services" text="Add what your trip needs." image={image} />
      <section className="wrap rows">
        <Link href="/services/tours-activities"><h2>Tours & Activities</h2><p>Guided days out with pickup.</p></Link>
        <Link href="/services/experiences"><h2>Experiences & Events</h2><p>Private dinners and celebrations.</p></Link>
        <Link href="/services/visa"><h2>Visa Services</h2><p>Checklists and application support.</p></Link>
      </section>
    </div>
  );
}
"""

F["app/contact/page.tsx"] = """import EnquiryForm from "@/components/EnquiryForm";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const image = "__THAI__";
export const metadata = pageMeta("Contact us", "Send your dates and ideas to RoseWood Holidays for a quote.", "/contact", image);

export default function Contact() {
  return (
    <div className="page-contact">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", name: "Contact us", url: `${site.url}/contact` }} />
      <Hero title="Plan your trip" text="Share your dates and ideas and we will reply with options." image={image} />
      <section className="wrap split">
        <div><h2>Contact us</h2><p>{site.phone}</p><p>{site.email}</p></div>
        <div className="box"><EnquiryForm /></div>
      </section>
    </div>
  );
}
"""

F["app/layout.tsx"] = """import type { Metadata, Viewport } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  manifest: "/icon/site.webmanifest",
  icons: {
    icon: [{ url: "/icon/favicon.ico" }, { url: "/icon/favicon-32x32.png", sizes: "32x32" }, { url: "/icon/favicon-16x16.png", sizes: "16x16" }],
    apple: "/icon/apple-touch-icon.png",
  },
};
export const viewport: Viewport = { themeColor: "#672B3B", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "TravelAgency", name: site.name, url: site.url, logo: `${site.url}/logo_rosewood.png`, email: site.email }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
"""

F["app/not-found.tsx"] = """import Link from "next/link";

export default function NotFound() {
  return <section className="wrap"><h2>This page does not exist</h2><Link href="/" className="btn">Go home</Link></section>;
}
"""

F["app/robots.ts"] = """import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
"""

F["app/globals.css"] = """@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Jost:wght@300;400;500&display=swap');
:root{--rose:#672b3b;--deep:#351d27;--ivory:#faf7f2;--blush:#f0e5e2;--gold:#b59461;--line:#e6dad3;--logo-h:52px;--tab:68px}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--ivory);color:var(--deep);font:300 16px/1.7 Jost,sans-serif}
a{color:inherit;text-decoration:none}
h1,h2,h3{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;line-height:1.1}
h1{font-size:clamp(2.6rem,6.5vw,5.2rem);max-width:14ch}
h2{font-size:clamp(2rem,4vw,2.9rem);margin-bottom:1.5rem}
h3{font-size:1.55rem}
.wrap{width:min(1220px,100% - 2.5rem);margin-inline:auto}
section.wrap{padding-block:4.5rem}
.btn{display:inline-block;background:var(--rose);color:#fff;border:1px solid var(--rose);border-radius:40px;padding:.8rem 1.7rem;font:500 .95rem Jost,sans-serif;cursor:pointer}
.btn.light{background:var(--ivory);color:var(--rose);border-color:var(--ivory)}
.btn.small{padding:.5rem 1.2rem;white-space:nowrap}
.topbar{position:sticky;top:0;z-index:20;padding-top:env(safe-area-inset-top);background:#faf7f2f2;backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.topbar .wrap{display:flex;align-items:center;justify-content:space-between;gap:1rem;min-height:76px}
.logo img{display:block;height:var(--logo-h);width:auto;max-width:170px;object-fit:contain}
.desk{display:flex;gap:1.5rem;align-items:center;font-weight:400;font-size:.95rem}
.desk a,.desk button{background:none;border:0;font:inherit;color:inherit;cursor:pointer;padding:.4rem 0;border-bottom:1px solid transparent}
.desk a:hover,.desk [aria-current],.desk [data-on=true]{color:var(--rose);border-color:var(--gold)}
.drop{position:relative}
.panel{position:absolute;top:100%;left:-1.2rem;width:240px;background:#fff;border:1px solid var(--line);border-top:2px solid var(--gold);box-shadow:0 18px 40px #351d2722;padding:.6rem 1.2rem;display:grid}
.tabbar,.sheet-back{display:none}
.hero{display:flex;align-items:flex-end;min-height:52vh;color:#fff;background:var(--deep) center/cover}
.hero.tall{min-height:calc(100svh - 76px)}
.hero .wrap{padding-block:4rem}
.hero p{max-width:34rem;margin:1rem 0 1.6rem;font-size:1.15rem}
.grid{display:grid;gap:2rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))}
.card{background:#fff;border:1px solid var(--line);padding:.7rem .7rem 1.2rem;border-radius:220px 220px 10px 10px;text-align:center}
.pic{display:block;aspect-ratio:4/3.4;background:var(--blush) center/cover;border-radius:210px 210px 4px 4px;margin-bottom:1rem}
.card p{padding:.3rem 1rem}
.card small{color:var(--rose);font-weight:500}
.card:hover{border-color:var(--gold)}
.tiles{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
.tiles a{aspect-ratio:3/4;display:flex;align-items:flex-end;padding:1.3rem;color:#fff;font:600 1.7rem/1.1 'Cormorant Garamond',serif;background:var(--rose) center/cover;border-radius:10px}
.band{background:var(--blush);padding-block:4.5rem}
.split{display:grid;gap:3rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));align-items:start}
.box{background:#fff;border:1px solid var(--line);border-top:2px solid var(--gold);padding:1.8rem}
ul{list-style:none;margin-top:1.5rem}
li{padding:.7rem 0;border-bottom:1px solid var(--line)}
.back{display:inline-block;color:var(--rose);margin-bottom:1.5rem;text-decoration:underline}
.rows a{display:block;padding:2rem 0;border-bottom:1px solid var(--line)}
.rows h2{margin:0}
form{display:grid;gap:1rem}
label{display:grid;gap:.3rem;font-weight:400}
input,textarea{width:100%;font:inherit;padding:.8rem;border:1px solid var(--line);border-radius:6px;background:var(--ivory)}
:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
footer{background:var(--deep);color:#eadfe0}
.cta{display:flex;flex-wrap:wrap;gap:1.5rem;justify-content:space-between;align-items:center;padding-block:4rem;border-bottom:1px solid #ffffff22}
.cta h2{margin:0}
.cols{display:grid;gap:2.5rem;grid-template-columns:2fr 1fr 1fr 1fr;padding-block:3.5rem}
.cols>div>a{display:block;padding:.25rem 0}
.cols a:hover{color:var(--gold)}
.cols h3{color:var(--gold);margin-bottom:.8rem}
.plate{display:inline-block;background:var(--ivory);padding:.6rem 1rem;border-radius:8px;margin-bottom:1rem}
.plate img{display:block;height:64px;width:auto;max-width:200px;object-fit:contain}
.legal{padding-block:1.3rem;border-top:1px solid #ffffff22;font-size:.85rem}
@media(max-width:1099px){
 .desk,.topbar .btn{display:none}
 .topbar .wrap{justify-content:center;min-height:64px}
 .hero.tall{min-height:calc(100svh - 64px - var(--tab))}
 body{padding-bottom:calc(var(--tab) + env(safe-area-inset-bottom))}
 .tabbar{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;z-index:30;inset:auto 0 0;background:#fff;border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
 .tabbar a,.tabbar button{height:var(--tab);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:none;border:0;font:400 .72rem Jost,sans-serif;color:#7a666c}
 .tabbar [aria-current],.tabbar [aria-expanded=true]{color:var(--rose);font-weight:500}
 .tabbar svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
 .sheet-back{display:block;position:fixed;inset:0;z-index:25;background:#351d2788}
 .sheet{position:absolute;bottom:calc(var(--tab) + env(safe-area-inset-bottom));inset-inline:0;max-height:70svh;overflow:auto;background:var(--ivory);border-radius:24px 24px 0 0;padding:1rem 1.5rem;display:grid;animation:up .25s ease}
 .sheet a{padding:.75rem 0;border-bottom:1px solid var(--line)}
 .sheet [aria-current]{color:var(--rose);font-weight:500}
 .sheet p{margin-top:1rem;color:var(--gold);font-weight:500}
}
@media(max-width:800px){.cols{grid-template-columns:1fr 1fr}.cols>div:first-child{grid-column:1/-1}section.wrap{padding-block:3rem}}
@keyframes up{from{transform:translateY(30px);opacity:0}}
@supports(animation-timeline:view()){.card,.tiles a{animation:up linear both;animation-timeline:view();animation-range:entry 0% entry 30%}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
"""

DEFAULTS = {
 "package.json": json.dumps({"name": "rosewood-holidays", "private": True, "scripts": {"dev": "next dev", "build": "next build", "start": "next start"},
    "dependencies": {"next": "^16", "react": "^19", "react-dom": "^19"},
    "devDependencies": {"typescript": "^5", "@types/node": "^22", "@types/react": "^19", "@types/react-dom": "^19"}}, indent=2),
 "tsconfig.json": json.dumps({"compilerOptions": {"target": "ES2017", "lib": ["dom", "esnext"], "strict": True, "noEmit": True, "skipLibCheck": True,
    "module": "esnext", "moduleResolution": "bundler", "resolveJsonModule": True, "isolatedModules": True, "esModuleInterop": True,
    "jsx": "react-jsx", "paths": {"@/*": ["./*"]}, "plugins": [{"name": "next"}]},
    "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"], "exclude": ["node_modules"]}, indent=2),
}


def write(path, text):
    target = ROOT / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(text, encoding="utf-8", newline="\n")


def main():
    old = ROOT / "next.config.ts"
    backup = ROOT / "next.config.backup.txt"
    if old.exists() and not backup.exists():
        shutil.copy(old, backup)
    shutil.rmtree(ROOT / "app" / "[category]", ignore_errors=True)  # from the previous version

    pics = {"__SEA__": SEA, "__SHIP__": SHIP, "__CAR__": CAR, "__DESERT__": DESERT, "__REEF__": REEF, "__THAI__": THAI}
    for path, text in F.items():
        for token, pid in pics.items():
            text = text.replace(token, img(pid))
        write(path, text)

    write("lib/site.ts", f"export const site = {json.dumps(SITE, indent=2)};\n")
    keys = ("slug", "title", "place", "length", "summary")
    for name, rows in ROWS.items():
        data = [dict(zip(keys, r[:5]), includes=r[5].split(","), image=img(r[6])) for r in rows]
        write(f"data/{name}.json", json.dumps(data, indent=2) + "\n")

    urls = ["/", "/services", "/contact"]
    for route, file, name, kind, pid, head, desc in CATS:
        values = {"__ROUTE__": route, "__FILE__": file, "__NAME__": json.dumps(name), "__TYPE__": kind,
                  "__IMG__": img(pid), "__HEAD__": json.dumps(head), "__DESC__": json.dumps(desc)}
        for path, text in ((f"app/{route}/page.tsx", LIST), (f"app/{route}/[slug]/page.tsx", DETAIL)):
            for token, value in values.items():
                text = text.replace(token, value)
            write(path, text)

    imports = "".join(f'import {f} from "@/data/{f}.json";\n' for _, f, *_ in CATS)
    groups = ", ".join(f'["/{r}", {f}]' for r, f, *_ in CATS)
    write("app/sitemap.ts", f'''import type {{ MetadataRoute }} from "next";
{imports}import {{ site }} from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {{
  const groups = [{groups}] as const;
  const paths = [...{json.dumps(urls)}, ...groups.flatMap(([base, list]) => [base, ...list.map((i) => `${{base}}/${{i.slug}}`)])];
  return paths.map((p) => ({{ url: site.url + p }}));
}}
''')

    for path, text in DEFAULTS.items():
        if not (ROOT / path).exists():
            write(path, text)

    icons = ROOT / "public" / "icon"
    if (icons / "favicon.ico").exists():
        shutil.copy(icons / "favicon.ico", ROOT / "app" / "favicon.ico")  # replaces the Next.js default
    write("public/icon/site.webmanifest", json.dumps({"name": SITE["name"], "short_name": "RoseWood", "display": "standalone",
        "theme_color": "#672B3B", "background_color": "#FAF7F2",
        "icons": [{"src": f"/icon/android-chrome-{s}.png", "sizes": s, "type": "image/png"} for s in ("192x192", "512x512")]}, indent=2))
    if not (ROOT / "public" / "logo_rosewood.png").exists():
        print("WARNING: public/logo_rosewood.png not found")
    print("Done. Now run: npm install, then npm run dev")


if __name__ == "__main__":
    main()
"use client";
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

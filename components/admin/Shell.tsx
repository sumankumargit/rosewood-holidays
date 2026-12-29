"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const base = "/rose-wood-sys-console";
const nav = [["Dashboard", ""], ["My hotels", "/hotels"], ["API hotels", "/api-hotels"], ["Bookings", "/bookings"]];

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => setUser(sessionStorage.getItem("rw-user") || ""), []);
  if (user === null) return <div className="adm" />;
  if (!user) return (
    <div className="adm login">
      <form onSubmit={(e) => { e.preventDefault(); const u = String(new FormData(e.currentTarget).get("email")); sessionStorage.setItem("rw-user", u); setUser(u); }}>
        <Image src="/logo_rosewood.png" alt="RoseWood Holidays" width={360} height={120} />
        <h1>Operations console</h1>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        <button className="ab">Sign in</button>
      </form>
    </div>
  );
  return (
    <div className="adm">
      <aside>
        <b>RoseWood</b>
        {nav.map(([name, p]) => <Link key={name} href={base + p} data-on={p ? path.startsWith(base + p) : path === base}>{name}</Link>)}
        <Link href="/">View website</Link>
        <button onClick={() => { sessionStorage.removeItem("rw-user"); setUser(""); }}>Sign out</button>
      </aside>
      <div className="work">{children}</div>
    </div>
  );
}

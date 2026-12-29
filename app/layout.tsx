import type { Metadata, Viewport } from "next";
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

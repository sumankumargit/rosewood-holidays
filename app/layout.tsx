import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import MobileTabBar from "@/components/MobileTabBar";
import Navbar from "@/components/Navbar";
import { PreferencesProvider } from "@/lib/preferences";
import { travelAgencySchema } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Luxury hotels, curated holiday packages, private transfers, cruises, touring, experiences and visa guidance arranged with calm precision.",
  manifest: "/icon/site.webmanifest",
  icons: {
    icon: [
      { url: "/icon/favicon.ico" },
      { url: "/icon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/icon/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#2A0712",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} bg-canvas`}>
      <body className="bg-canvas font-sans text-text antialiased">
        <PreferencesProvider>
          <a href="#main-content" className="rw-skip-link rw-public-chrome">
            Skip to main content
          </a>
          <JsonLd data={travelAgencySchema()} />
          <div className="rw-public-chrome">
            <Navbar />
          </div>
          <main id="main-content" className="rw-main-pad min-h-[70svh]">
            {children}
          </main>
          <div className="rw-public-chrome">
            <Footer />
            <MobileTabBar />
          </div>
        </PreferencesProvider>
      </body>
    </html>
  );
}

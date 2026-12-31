import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HotelDetailClient from "@/components/hotels/HotelDetailClient";
import JsonLd from "@/components/JsonLd";
import { hotelsCatalog } from "@/lib/catalog";
import { crumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return hotelsCatalog.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const hotel = hotelsCatalog.find((h) => h.slug === slug);
  if (!hotel) return {};
  return pageMeta(
    `${hotel.title}, ${hotel.place}`,
    `${hotel.summary} View rooms, amenities, policies and sample INR rates.`,
    `/hotels/${slug}`,
    hotel.image
  );
}

export default async function HotelDetailPage({ params }: Props) {
  const { slug } = await params;
  const hotel = hotelsCatalog.find((h) => h.slug === slug);
  if (!hotel) notFound();
  const similar = hotelsCatalog.filter((h) => h.slug !== hotel.slug);

  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Hotels", "/hotels"], [hotel.title, `/hotels/${slug}`]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Hotel",
          name: hotel.title,
          description: hotel.summary,
          image: hotel.image,
          starRating: { "@type": "Rating", ratingValue: hotel.stars },
          address: { "@type": "PostalAddress", addressLocality: hotel.place },
          url: `${site.url}/hotels/${slug}`,
        }}
      />
      <HotelDetailClient hotel={hotel} similar={similar} />
    </>
  );
}

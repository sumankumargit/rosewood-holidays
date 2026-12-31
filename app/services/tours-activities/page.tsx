import { Suspense } from "react";
import ToursActivitiesClient from "@/components/tours/ToursActivitiesClient";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/services/tours-activities";
const title = "Tours & Activities — Landmark Tours, Skydiving, Bungee & Adventures";
const description =
  "Landmark tours and high-adrenaline activities across the UAE, Maldives, Thailand and Bali — Burj Khalifa, private sandbanks, skydiving, bungee jumping, dune bashing and scuba diving.";

export const metadata = pageMeta(title, description, path, "/images/editorial/activity-skydiving.png");

export default function ToursActivitiesPage() {
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"], ["Tours & Activities", path]])} />
      <Suspense fallback={<div className="min-h-[70svh] bg-primary-dark" />}>
        <ToursActivitiesClient />
      </Suspense>
    </>
  );
}

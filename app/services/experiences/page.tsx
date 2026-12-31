import { Suspense } from "react";
import ExperiencesClient from "@/components/experiences/ExperiencesClient";
import JsonLd from "@/components/JsonLd";
import { crumbs, pageMeta } from "@/lib/seo";

const path = "/services/experiences";
const title = "Experiences & Events — Football Tickets, F1 Grand Prix, Cruise Parties";
const description =
  "Football match tickets, Formula 1 Grand Prix weekends, luxury cruise parties and VIP galas — with premium seating, hospitality, transfers and stays confirmed on one reference.";

export const metadata = pageMeta(title, description, path, "/images/editorial/events-football.png");

export default function ExperiencesPage() {
  return (
    <>
      <JsonLd data={crumbs([["Home", "/"], ["Services", "/services"], ["Experiences & Events", path]])} />
      <Suspense fallback={<div className="min-h-[70svh] bg-primary-dark" />}>
        <ExperiencesClient />
      </Suspense>
    </>
  );
}

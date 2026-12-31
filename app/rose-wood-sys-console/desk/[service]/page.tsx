import { notFound } from "next/navigation";
import ServiceDesk, { type DeskKey } from "@/components/admin/ServiceDesk";

const VALID: DeskKey[] = ["hotels", "packages", "transfers", "tours", "experiences", "cruises", "visa", "contact"];

export default async function DeskPage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  if (!VALID.includes(service as DeskKey)) notFound();
  return <ServiceDesk desk={service as DeskKey} />;
}

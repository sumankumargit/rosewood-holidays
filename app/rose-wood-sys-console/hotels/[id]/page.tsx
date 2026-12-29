import HotelEditor from "@/components/admin/HotelEditor";

export default async function EditHotel({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <HotelEditor id={id} />;
}

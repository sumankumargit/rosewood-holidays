import { Suspense } from "react";
import BookingFlowClient from "@/components/booking/BookingFlowClient";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Book & Request Quote",
  "Complete your traveller details, review transparent taxes and preview RoseWood Holidays hosted checkout.",
  "/book"
);

export default function BookPage() {
  return (
    <div className="bg-canvas pt-[96px] pb-20">
      <div className="rw-container">
        <Suspense fallback={<div className="rw-skeleton h-96 w-full rounded-[24px]" />}>
          <BookingFlowClient />
        </Suspense>
      </div>
    </div>
  );
}

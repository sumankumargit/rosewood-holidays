"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import HotelCard from "@/components/ui/HotelCard";
import { hotelsCatalog } from "@/lib/catalog";
import { usePreferences } from "@/lib/preferences";

export default function WishlistPage() {
  const { wishlist } = usePreferences();
  const savedHotels = hotelsCatalog.filter((h) => wishlist.includes(`/hotels/${h.slug}`));

  return (
    <div className="bg-canvas pt-[104px] pb-20">
      <div className="rw-container space-y-8">
        <header>
          <p className="rw-overline mb-2">Saved Collection</p>
          <h1 className="rw-h1 text-primary-dark">Your wishlist</h1>
          <p className="mt-1 text-sm text-text-muted">
            Stays you saved while browsing. Stored locally in your browser.
          </p>
        </header>

        {savedHotels.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-border-input bg-surface p-12 text-center">
            <Heart className="mx-auto mb-3 h-10 w-10 text-gold-text" strokeWidth={1.5} />
            <h2 className="font-serif text-2xl font-semibold text-primary-dark">Your wishlist is empty</h2>
            <p className="mt-2 text-sm text-text-muted">Tap the heart on any hotel card to compare favourites side by side.</p>
            <Link href="/hotels" className="rw-btn rw-btn-primary mt-6">Explore hotels</Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedHotels.map((hotel) => (
              <HotelCard key={hotel.slug} hotel={hotel} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

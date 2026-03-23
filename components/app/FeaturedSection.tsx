import { Suspense } from "react";
import { FeaturedCarousel } from "./FeaturedCarousel";
import { FeaturedCarouselSkeleton } from "./FeaturedCarouselSkeleton";
import type { FEATURED_PRODUCTS_QUERYResult } from "@/sanity.types";

interface FeaturedSectionProps {
  products: FEATURED_PRODUCTS_QUERYResult;
}

export function FeaturedSection({ products }: FeaturedSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="border-t border-zinc-100 bg-white py-14 dark:border-zinc-800 dark:bg-zinc-950 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-xs font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
          Featured
        </h2>
        <Suspense fallback={<FeaturedCarouselSkeleton />}>
          <FeaturedCarousel products={products} />
        </Suspense>
      </div>
    </section>
  );
}

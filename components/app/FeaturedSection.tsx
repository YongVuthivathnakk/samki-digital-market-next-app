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
    <section className="bg-white py-16 dark:bg-zinc-950 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Bestsellers
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Featured Products
          </h2>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Hand-picked favorites from our top sellers
          </p>
        </div>
        <Suspense fallback={<FeaturedCarouselSkeleton />}>
          <FeaturedCarousel products={products} />
        </Suspense>
      </div>
    </section>
  );
}

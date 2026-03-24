"use client";

import { Suspense } from "react";
import { useTranslation } from "@/lib/i18n/context";
import { FeaturedCarousel } from "./FeaturedCarousel";
import { FeaturedCarouselSkeleton } from "./FeaturedCarouselSkeleton";
import type { FEATURED_PRODUCTS_QUERYResult } from "@/sanity.types";

interface FeaturedSectionProps {
  products: FEATURED_PRODUCTS_QUERYResult;
}

export function FeaturedSection({ products }: FeaturedSectionProps) {
  const { t } = useTranslation();

  if (products.length === 0) return null;

  return (
    <section className="border-t border-zinc-100 bg-white py-14 dark:border-zinc-800 dark:bg-zinc-950 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-100">
            {t("featured.title")}
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {t("featured.subtitle")}
          </p>
        </div>
        <Suspense fallback={<FeaturedCarouselSkeleton />}>
          <FeaturedCarousel products={products} />
        </Suspense>
      </div>
    </section>
  );
}

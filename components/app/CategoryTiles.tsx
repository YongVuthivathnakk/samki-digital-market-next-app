"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";

interface CategoryTilesProps {
  categories: ALL_CATEGORIES_QUERYResult;
  activeCategory?: string;
}

export function CategoryTiles({
  categories,
  activeCategory,
}: CategoryTilesProps) {
  return (
    <div className="relative">
      <div className="flex gap-3 overflow-x-auto py-4 pl-8 pr-4 sm:pl-12 sm:pr-6 lg:pl-10 lg:pr-8 scrollbar-hide">
        {/* All Products pill */}
        <Link
          href="/products"
          className={cn(
            "flex-shrink-0 border px-4 py-2 text-sm transition-colors",
            !activeCategory
              ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-white"
              : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-500",
          )}
        >
          All
        </Link>

        {categories.map((category) => {
          const isActive = activeCategory === category.slug;
          return (
            <Link
              key={category._id}
              href={`/products?category=${category.slug}`}
              className={cn(
                "flex-shrink-0 border px-4 py-2 text-sm transition-colors",
                isActive
                  ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-white"
                  : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-500",
              )}
            >
              {category.title}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

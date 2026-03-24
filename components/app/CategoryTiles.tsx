"use client";

import Link from "next/link";
import { LayoutGrid } from "lucide-react";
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
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
        {/* All Products pill */}
        <Link
          href="/products"
          className={cn(
            "flex flex-shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all",
            !activeCategory
              ? "border-emerald-700 bg-emerald-700 text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-500"
              : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-750",
          )}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          All
        </Link>

        {categories.map((category) => {
          const isActive = activeCategory === category.slug;
          return (
            <Link
              key={category._id}
              href={`/products?category=${category.slug}`}
              className={cn(
                "flex-shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "border-emerald-700 bg-emerald-700 text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-500"
                  : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-750",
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

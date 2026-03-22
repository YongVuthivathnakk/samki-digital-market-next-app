import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";

interface CategoryShowcaseProps {
  categories: ALL_CATEGORIES_QUERYResult;
}

export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  if (categories.length === 0) return null;

  return (
    <section className="bg-zinc-50/50 py-16 dark:bg-zinc-900/50 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Categories
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Shop by Category
          </h2>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Find exactly what your skin needs
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {categories.slice(0, 6).map((category) => {
            const imageUrl = category.image?.asset?.url;
            return (
              <Link
                key={category._id}
                href={`/?category=${category.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800"
              >
                <div className="relative aspect-3/2">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={category.title ?? "Category"}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="h-full w-full bg-linear-to-br from-emerald-400 to-teal-500" />
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent transition-colors duration-300 group-hover:from-black/80" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {category.title}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-all duration-300 group-hover:gap-2.5 group-hover:text-emerald-300">
                      Browse Collection
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

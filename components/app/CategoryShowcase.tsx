import Link from "next/link";
import Image from "next/image";
import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";

interface CategoryShowcaseProps {
  categories: ALL_CATEGORIES_QUERYResult;
}

export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  if (categories.length === 0) return null;

  return (
    <section className="border-t border-zinc-100 py-16 dark:border-zinc-800 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
          Categories
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {categories.slice(0, 6).map((category) => {
            const imageUrl = category.image?.asset?.url;
            return (
              <Link
                key={category._id}
                href={`/products?category=${category.slug}`}
                className="group relative overflow-hidden bg-zinc-100 dark:bg-zinc-800"
              >
                <div className="relative aspect-4/3">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={category.title ?? "Category"}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="h-full w-full bg-zinc-200 dark:bg-zinc-700" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="text-sm font-medium text-white">
                      {category.title}
                    </h3>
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

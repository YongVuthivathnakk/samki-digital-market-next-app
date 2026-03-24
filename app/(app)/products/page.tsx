import { sanityFetch } from "@/sanity/lib/live";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  FILTER_PRODUCTS_BY_NAME_QUERY,
  FILTER_PRODUCTS_BY_PRICE_ASC_QUERY,
  FILTER_PRODUCTS_BY_PRICE_DESC_QUERY,
  FILTER_PRODUCTS_BY_RELEVANCE_QUERY,
} from "@/lib/sanity/queries/products";
import { ALL_CATEGORIES_QUERY } from "@/lib/sanity/queries/categories";
import { ProductSection } from "@/components/app/ProductSection";
import { CategoryTiles } from "@/components/app/CategoryTiles";

interface PageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    skinType?: string;
    concern?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    inStock?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const searchQuery = params.q ?? "";
  const categorySlug = params.category ?? "";
  const skinType = params.skinType ?? "";
  const concern = params.concern ?? "";
  const minPrice = Number(params.minPrice) || 0;
  const maxPrice = Number(params.maxPrice) || 0;
  const sort = params.sort ?? "name";
  const inStock = params.inStock === "true";

  const getQuery = () => {
    if (searchQuery && sort === "relevance") {
      return FILTER_PRODUCTS_BY_RELEVANCE_QUERY;
    }
    switch (sort) {
      case "price_asc":
        return FILTER_PRODUCTS_BY_PRICE_ASC_QUERY;
      case "price_desc":
        return FILTER_PRODUCTS_BY_PRICE_DESC_QUERY;
      case "relevance":
        return FILTER_PRODUCTS_BY_RELEVANCE_QUERY;
      default:
        return FILTER_PRODUCTS_BY_NAME_QUERY;
    }
  };

  const [{ data: categories }, { data: products }] = await Promise.all([
    sanityFetch({ query: ALL_CATEGORIES_QUERY }),
    sanityFetch({
      query: getQuery(),
      params: {
        searchQuery,
        categorySlug,
        skinType,
        concern,
        minPrice,
        maxPrice,
        inStock,
      },
    }),
  ]);

  // Resolve the category title for the heading
  const activeCategoryTitle = categorySlug
    ? categories.find((c) => c.slug === categorySlug)?.title ?? categorySlug
    : null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Page Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
            <Link
              href="/"
              className="transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
            >
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            {activeCategoryTitle ? (
              <>
                <Link
                  href="/products"
                  className="transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  Products
                </Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-zinc-700 dark:text-zinc-300">
                  {activeCategoryTitle}
                </span>
              </>
            ) : (
              <span className="text-zinc-700 dark:text-zinc-300">
                Products
              </span>
            )}
          </nav>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            {activeCategoryTitle ?? "All Products"}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Premium skincare from trusted sellers
          </p>

          <div className="mt-5">
            <CategoryTiles
              categories={categories}
              activeCategory={categorySlug || undefined}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ProductSection
          categories={categories}
          products={products}
          searchQuery={searchQuery}
        />
      </div>
    </div>
  );
}

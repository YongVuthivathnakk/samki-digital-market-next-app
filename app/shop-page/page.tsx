import { Suspense } from "react";
import { sanityFetch } from "./sanity/lib/live";
import {
  FEATURED_PRODUCTS_QUERY,
  FILTER_PRODUCTS_BY_NAME_QUERY,
  FILTER_PRODUCTS_BY_PRICE_ASC_QUERY,
  FILTER_PRODUCTS_BY_PRICE_DESC_QUERY,
  FILTER_PRODUCTS_BY_RELEVANCE_QUERY,
} from "./lib/sanity/queries/products";
import { ALL_CATEGORIES_QUERY } from "./lib/sanity/queries/categories";
import { ProductSection } from "./components/app/ProductSection";
import { CategoryTiles } from "./components/app/CategoryTiles";
import { FeaturedCarouselSkeleton } from "./components/app/FeaturedCarouselSkeleton";
import { HeroSection } from "./components/app/HeroSection";
import { FeaturedSection } from "./components/app/FeaturedSection";
import { CategoryShowcase } from "./components/app/CategoryShowcase";
import { WhyChooseUs } from "./components/app/WhyChooseUs";
import { TestimonialsSection } from "./components/app/TestimonialsSection";
import Navbar from "../landing-page/components/layout/Navbar";
import Footer from "../landing-page/components/layout/Footer";
import { CartProvider } from "../landing-page/components/providers/CartProvider";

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

export default async function ShopPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const searchQuery = params.q ?? "";
  const categorySlug = params.category ?? "";
  const skinType = params.skinType ?? "";
  const concern = params.concern ?? "";
  const minPrice = Number(params.minPrice) || 0;
  const maxPrice = Number(params.maxPrice) || 0;
  const sort = params.sort ?? "name";
  const inStock = params.inStock === "true";

  // Determine if the user is browsing (has filters/search active)
  const isBrowsing =
    searchQuery || categorySlug || skinType || concern || minPrice || maxPrice || inStock;

  // Fetch categories and featured products (needed for both views)
  const { data: categories } = await sanityFetch({
    query: ALL_CATEGORIES_QUERY,
  });

  const { data: featuredProducts } = await sanityFetch({
    query: FEATURED_PRODUCTS_QUERY,
  });

  // Landing page: show when no params are active
  if (!isBrowsing) {
    return (
      <CartProvider>
        <div className="min-h-screen bg-white dark:bg-zinc-950">
          <Navbar />
          <HeroSection />
          <FeaturedSection products={featuredProducts} />
          <CategoryShowcase categories={categories} />
          <WhyChooseUs />
          <TestimonialsSection />
          <Footer />
        </div>
      </CartProvider>
    );
  }

  // Shop view: show when user is searching or filtering
  const getQuery = () => {
    // If searching and sort is relevance, use relevance query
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

  // Fetch products with filters (server-side via GROQ)
  const { data: products } = await sanityFetch({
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
  });

  return (
    <CartProvider>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
        <Navbar />
        {/* Page Banner */}
        <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Shop {categorySlug ? categorySlug : "All Products"}
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Premium skincare from trusted sellers
            </p>
          </div>

          {/* Category Tiles - Full width */}
          <div className="mt-6">
            <CategoryTiles
              categories={categories}
              activeCategory={categorySlug || undefined}
            />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <ProductSection
            categories={categories}
            products={products}
            searchQuery={searchQuery}
          />
        </div>
        <Footer />
      </div>
    </CartProvider>
  );
}

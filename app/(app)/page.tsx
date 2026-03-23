import { sanityFetch } from "@/sanity/lib/live";
import { FEATURED_PRODUCTS_QUERY } from "@/lib/sanity/queries/products";
import { ALL_CATEGORIES_QUERY } from "@/lib/sanity/queries/categories";
import { HeroSection } from "@/components/app/HeroSection";
import { FeaturedSection } from "@/components/app/FeaturedSection";
import { CategoryShowcase } from "@/components/app/CategoryShowcase";
import { WhyChooseUs } from "@/components/app/WhyChooseUs";

export default async function HomePage() {
  const [{ data: categories }, { data: featuredProducts }] = await Promise.all([
    sanityFetch({ query: ALL_CATEGORIES_QUERY }),
    sanityFetch({ query: FEATURED_PRODUCTS_QUERY }),
  ]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <HeroSection />
      <FeaturedSection products={featuredProducts} />
      <CategoryShowcase categories={categories} />
      <WhyChooseUs />
    </div>
  );
}

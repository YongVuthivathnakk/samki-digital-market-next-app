import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/live";
import {
  SELLER_BY_SLUG_QUERY,
  PRODUCTS_BY_SELLER_QUERY,
} from "@/lib/sanity/queries/sellers";
import { SellerStorePage } from "@/components/app/SellerStorePage";

interface StorePageProps {
  params: Promise<{ slug: string }>;
}

export default async function StorePage({ params }: StorePageProps) {
  const { slug } = await params;

  const { data: seller } = await sanityFetch({
    query: SELLER_BY_SLUG_QUERY,
    params: { slug },
  });

  if (!seller) notFound();

  const { data: products } = await sanityFetch({
    query: PRODUCTS_BY_SELLER_QUERY,
    params: { sellerId: seller._id },
  });

  return <SellerStorePage seller={seller} products={products} />;
}

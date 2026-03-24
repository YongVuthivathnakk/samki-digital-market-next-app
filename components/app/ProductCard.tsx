"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { useCurrency } from "@/lib/i18n/context";
import { AddToCartButton } from "@/components/app/AddToCartButton";
import { StockBadge } from "@/components/app/StockBadge";
import type { FILTER_PRODUCTS_BY_NAME_QUERYResult } from "@/sanity.types";

type Product = FILTER_PRODUCTS_BY_NAME_QUERYResult[number];

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { currency } = useCurrency();

  const mainImageUrl = product.images?.[0]?.asset?.url;
  const stock = product.stock ?? 0;
  const isOutOfStock = stock <= 0;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-zinc-900 dark:ring-white/10 dark:hover:ring-white/20">
      {/* Image */}
      <div className="relative">
        <Link href={`/products/${product.slug}`} className="block">
          <div className="relative aspect-4/5 overflow-hidden bg-zinc-50 dark:bg-zinc-800">
            {mainImageUrl ? (
              <Image
                src={mainImageUrl}
                alt={product.name ?? "Product image"}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-zinc-300 dark:text-zinc-600">
                <span className="text-sm">No image</span>
              </div>
            )}
            {isOutOfStock && (
              <span className="absolute right-3 top-3 rounded-full bg-zinc-900/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm dark:bg-zinc-100/80 dark:text-zinc-900">
                Sold out
              </span>
            )}
          </div>
        </Link>

        {/* Desktop hover quick-add */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 md:block">
          <AddToCartButton
            productId={product._id}
            name={product.name ?? "Unknown Product"}
            price={product.price ?? 0}
            image={mainImageUrl ?? undefined}
            stock={stock}
            className="rounded-xl shadow-lg backdrop-blur-sm"
          />
        </div>
      </div>

      {/* Product info */}
      <div className="flex grow flex-col p-4">
        <Link href={`/products/${product.slug}`} className="block">
          {product.category && (
            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {product.category.title}
            </p>
          )}
          <h3 className="mt-1 line-clamp-2 text-[15px] font-medium leading-snug text-zinc-900 dark:text-zinc-100">
            {product.name}
          </h3>
        </Link>
        {product.seller?.storeName && (
          <Link
            href={`/store/${product.seller.slug}`}
            className="mt-0.5 block text-xs text-zinc-400 hover:text-emerald-600 dark:text-zinc-500 dark:hover:text-emerald-400"
          >
            {product.seller.storeName}
          </Link>
        )}

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {formatPrice(product.price, currency)}
            </p>
            <StockBadge productId={product._id} stock={stock} />
          </div>

          {/* Mobile add-to-cart */}
          <div className="mt-3 md:hidden">
            <AddToCartButton
              productId={product._id}
              name={product.name ?? "Unknown Product"}
              price={product.price ?? 0}
              image={mainImageUrl ?? undefined}
              stock={stock}
              className="rounded-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

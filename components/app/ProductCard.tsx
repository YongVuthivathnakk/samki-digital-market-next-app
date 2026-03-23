"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn, formatPrice } from "@/lib/utils";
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
  const [hoveredImageIndex, setHoveredImageIndex] = useState<number | null>(
    null,
  );

  const images = product.images ?? [];
  const mainImageUrl = images[0]?.asset?.url;
  const displayedImageUrl =
    hoveredImageIndex !== null
      ? images[hoveredImageIndex]?.asset?.url
      : mainImageUrl;

  const stock = product.stock ?? 0;
  const isOutOfStock = stock <= 0;
  const hasMultipleImages = images.length > 1;

  return (
    <div className="group flex h-full flex-col">
      <Link href={`/products/${product.slug}`} className="block">
        <div
          className={cn(
            "relative overflow-hidden bg-zinc-100 dark:bg-zinc-800",
            hasMultipleImages ? "aspect-square" : "aspect-4/5",
          )}
        >
          {displayedImageUrl ? (
            <Image
              src={displayedImageUrl}
              alt={product.name ?? "Product image"}
              fill
              className="object-cover transition-opacity duration-300 group-hover:opacity-90"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-zinc-300 dark:text-zinc-600">
              <span className="text-sm">No image</span>
            </div>
          )}
          {isOutOfStock && (
            <span className="absolute right-3 top-3 bg-emerald-700 px-2 py-0.5 text-[11px] font-medium text-white dark:bg-emerald-600">
              Sold out
            </span>
          )}
        </div>
      </Link>

      {/* Thumbnail strip */}
      {hasMultipleImages && (
        <div className="flex gap-1.5 border-t border-zinc-100 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-800/50">
          {images.map((image, index) => (
            <button
              key={image._key ?? index}
              type="button"
              className={cn(
                "relative h-12 flex-1 overflow-hidden transition-opacity duration-200",
                hoveredImageIndex === index
                  ? "ring-1 ring-zinc-900 dark:ring-white"
                  : "opacity-50 hover:opacity-100",
              )}
              onMouseEnter={() => setHoveredImageIndex(index)}
              onMouseLeave={() => setHoveredImageIndex(null)}
            >
              {image.asset?.url && (
                <Image
                  src={image.asset.url}
                  alt={`${product.name} - view ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              )}
            </button>
          ))}
        </div>
      )}

      <div className="mt-3 flex grow flex-col gap-1">
        <Link href={`/products/${product.slug}`} className="block">
          {product.category && (
            <p className="text-[11px] uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
              {product.category.title}
            </p>
          )}
          <h3 className="mt-0.5 line-clamp-2 text-sm font-medium leading-tight text-zinc-900 dark:text-zinc-100">
            {product.name}
          </h3>
        </Link>
        {product.seller?.storeName && (
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            {product.seller.storeName}
          </p>
        )}
        <div className="mt-auto flex items-baseline justify-between gap-2 pt-1">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {formatPrice(product.price, currency)}
          </p>
          <StockBadge productId={product._id} stock={stock} />
        </div>
      </div>

      <div className="mt-3">
        <AddToCartButton
          productId={product._id}
          name={product.name ?? "Unknown Product"}
          price={product.price ?? 0}
          image={mainImageUrl ?? undefined}
          stock={stock}
        />
      </div>
    </div>
  );
}

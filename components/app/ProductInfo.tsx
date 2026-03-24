"use client";

import Link from "next/link";
import { AddToCartButton } from "@/components/app/AddToCartButton";
import { AskAISimilarButton } from "@/components/app/AskAISimilarButton";
import { StockBadge } from "@/components/app/StockBadge";
import { formatPrice } from "@/lib/utils";
import { useTranslation, useCurrency } from "@/lib/i18n/context";
import type { PRODUCT_BY_SLUG_QUERYResult } from "@/sanity.types";

interface ProductInfoProps {
  product: NonNullable<PRODUCT_BY_SLUG_QUERYResult>;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { t } = useTranslation();
  const { currency } = useCurrency();
  const imageUrl = product.images?.[0]?.asset?.url;

  return (
    <div className="flex flex-col">
      {/* Category */}
      {product.category && (
        <Link
          href={`/products?category=${product.category.slug}`}
          className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          {product.category.title}
        </Link>
      )}

      {/* Title */}
      <h1 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
        {product.name}
      </h1>

      {/* Price */}
      <p className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        {formatPrice(product.price, currency)}
      </p>

      {/* Description */}
      {product.description && (
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          {product.description}
        </p>
      )}

      {/* Stock & Add to Cart */}
      <div className="mt-6 flex flex-col gap-3">
        <StockBadge productId={product._id} stock={product.stock ?? 0} />
        <AddToCartButton
          productId={product._id}
          name={product.name ?? "Unknown Product"}
          price={product.price ?? 0}
          image={imageUrl ?? undefined}
          stock={product.stock ?? 0}
        />
        <AskAISimilarButton productName={product.name ?? "this product"} />
      </div>

      {/* Metadata */}
      <div className="mt-6 space-y-2 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        {product.skinType && (
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">{t("product.skinType")}</span>
            <span className="font-medium capitalize text-zinc-900 dark:text-zinc-100">
              {product.skinType}
            </span>
          </div>
        )}
        {product.concern && (
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">{t("product.concern")}</span>
            <span className="font-medium capitalize text-zinc-900 dark:text-zinc-100">
              {product.concern}
            </span>
          </div>
        )}
        {product.volume && (
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">{t("product.volume")}</span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {product.volume}
            </span>
          </div>
        )}
        {product.ingredients && (
          <div className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">{t("product.ingredients")}</span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {product.ingredients}
            </span>
          </div>
        )}
        {product.seller && (
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">{t("product.soldBy")}</span>
            <Link
              href={`/store/${product.seller.slug}`}
              className="font-medium text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              {product.seller.storeName} →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

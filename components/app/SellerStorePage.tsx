"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, ExternalLink, ArrowLeft } from "lucide-react";
import { ProductGrid } from "@/components/app/ProductGrid";
import { useTranslation } from "@/lib/i18n/context";
import type {
  SELLER_BY_SLUG_QUERYResult,
  PRODUCTS_BY_SELLER_QUERYResult,
} from "@/sanity.types";

interface SellerStorePageProps {
  seller: NonNullable<SELLER_BY_SLUG_QUERYResult>;
  products: PRODUCTS_BY_SELLER_QUERYResult;
}

export function SellerStorePage({ seller, products }: SellerStorePageProps) {
  const { t } = useTranslation();
  const logoUrl = seller.logo?.asset?.url;

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Back link */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="inline-flex items-center text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          {t("product.shopAll")}
        </Link>
      </div>

      {/* Seller Banner */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            {/* Logo */}
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-800 dark:ring-zinc-700">
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt={seller.storeName ?? "Store logo"}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-2xl font-bold text-emerald-600">
                  {(seller.storeName ?? "S").charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                {seller.storeName}
              </h1>
              {seller.storeDescription && (
                <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
                  {seller.storeDescription}
                </p>
              )}

              {/* Contact & Social */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                {seller.contactEmail && (
                  <a
                    href={`mailto:${seller.contactEmail}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-700"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {seller.contactEmail}
                  </a>
                )}
                {seller.contactPhone && (
                  <a
                    href={`tel:${seller.contactPhone}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-700"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {seller.contactPhone}
                  </a>
                )}
                {seller.socialLinks?.facebook && (
                  <a
                    href={seller.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Facebook
                  </a>
                )}
                {seller.socialLinks?.telegram && (
                  <a
                    href={`https://t.me/${seller.socialLinks.telegram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Telegram
                  </a>
                )}
                {seller.socialLinks?.instagram && (
                  <a
                    href={seller.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Instagram
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {t("store.products")} ({products.length})
        </h2>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

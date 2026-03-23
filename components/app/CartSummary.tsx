"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useCurrency } from "@/lib/i18n/context";
import {
  useTotalPrice,
  useTotalItems,
  useCartActions,
} from "@/lib/store/cart-store-provider";
import { useTranslation } from "@/lib/i18n/context";

interface CartSummaryProps {
  hasStockIssues?: boolean;
}

export function CartSummary({ hasStockIssues = false }: CartSummaryProps) {
  const totalPrice = useTotalPrice();
  const totalItems = useTotalItems();
  const { closeCart } = useCartActions();
  const { t } = useTranslation();
  const { currency } = useCurrency();

  if (totalItems === 0) return null;

  return (
    <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
      <div className="flex justify-between text-base font-medium text-zinc-900 dark:text-zinc-100">
        <span>{t("cart.subtotal")}</span>
        <span>{formatPrice(totalPrice, currency)}</span>
      </div>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        {t("cart.shippingNote")}
      </p>
      <div className="mt-4">
        {hasStockIssues ? (
          <Button disabled className="w-full">
            {t("cart.resolveStock")}
          </Button>
        ) : (
          <Button asChild className="w-full">
            <Link href="/checkout" onClick={() => closeCart()}>
              {t("cart.checkout")}
            </Link>
          </Button>
        )}
      </div>
      <div className="mt-3 text-center">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          {t("common.continueShopping")} →
        </Link>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { QrCode, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SellerPaymentCard } from "@/components/app/SellerPaymentCard";
import { formatPrice } from "@/lib/utils";
import { useCartActions } from "@/lib/store/cart-store-provider";
import { useTranslation, useCurrency } from "@/lib/i18n/context";

interface PaymentPageClientProps {
  orders: Array<{
    _id: string;
    orderNumber: string | null;
    orderGroupId: string | null;
    total: number | null;
    status: string | null;
    items: Array<{
      quantity: number | null;
      priceAtPurchase: number | null;
      product: {
        name: string | null;
        image: { asset: { url: string | null } | null } | null;
      } | null;
    }> | null;
    seller: {
      _id: string | null;
      storeName: string | null;
      slug: string | null;
      bakongAccountName: string | null;
      bakongQrImageUrl: string | null;
      logo: { asset: { url: string | null } | null } | null;
    } | null;
    paymentProofImageUrl: string | null;
  }>;
  orderGroupId: string;
}

export function PaymentPageClient({
  orders,
  orderGroupId,
}: PaymentPageClientProps) {
  const { clearCart } = useCartActions();
  const { t } = useTranslation();
  const { currency } = useCurrency();

  // Clear cart on mount
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  const grandTotal = orders.reduce((sum, o) => sum + (o.total ?? 0), 0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <QrCode className="mx-auto h-12 w-12 text-zinc-400" />
        <h1 className="mt-4 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          {t("payment.title")}
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          {t("store.payEachSeller")}
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          {t("store.groupId")}: {orderGroupId}
        </p>
      </div>

      {/* Instructions */}
      <div className="mb-6 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {t("payment.instructions")}
        </h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
          <li>{t("store.payStep1")}</li>
          <li>{t("store.payStep2")}</li>
          <li>{t("store.payStep3")}</li>
        </ol>
      </div>

      {/* Grand total */}
      <div className="mb-6 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-3 dark:border-emerald-900 dark:bg-emerald-950/30">
        <span className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
          {t("checkout.total")} ({orders.length} {orders.length === 1 ? t("store.seller") : t("store.sellers")})
        </span>
        <span className="text-lg font-bold text-emerald-800 dark:text-emerald-200">
          {formatPrice(grandTotal, currency)}
        </span>
      </div>

      {/* Per-seller payment cards */}
      <div className="space-y-6">
        {orders.map((order) => (
          <SellerPaymentCard key={order._id} order={order} />
        ))}
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button asChild variant="outline">
          <Link href="/orders">
            {t("orders.viewOrder")}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button asChild>
          <Link href="/">{t("common.continueShopping")}</Link>
        </Button>
      </div>
    </div>
  );
}

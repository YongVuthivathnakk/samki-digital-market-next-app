"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { QrCode, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useCartActions } from "@/lib/store/cart-store-provider";
import { useTranslation, useCurrency } from "@/lib/i18n/context";

interface SuccessClientProps {
  session: {
    id: string;
    orderNumber?: string | null;
    customerEmail?: string | null;
    amountTotal?: number | null;
    paymentStatus: string;
    paymentMethod?: string | null;
    seller?: {
      _id?: string | null;
      storeName?: string | null;
      bakongAccountName?: string | null;
      bakongQrImageUrl?: string | null;
    } | null;
    lineItems?: {
      name?: string | null;
      quantity?: number | null;
      amount: number;
    }[];
  };
}

export function SuccessClient({ session }: SuccessClientProps) {
  const { clearCart } = useCartActions();
  const { t } = useTranslation();
  const { currency } = useCurrency();
  const bakongQrUrl =
    session.seller?.bakongQrImageUrl || process.env.NEXT_PUBLIC_BAKONG_QR_IMAGE_URL;
  const bakongAccount =
    session.seller?.bakongAccountName || process.env.NEXT_PUBLIC_BAKONG_ACCOUNT_NAME;

  // Clear cart on mount
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <QrCode className="mx-auto h-16 w-16 text-zinc-400" />
        <h1 className="mt-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          {t("payment.title")}
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Your order is reserved and waiting for payment verification. We&apos;ll
          notify{" "}
          <span className="font-medium">{session.customerEmail}</span> once the
          transfer is confirmed.
        </p>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Order: <span className="font-medium">{session.orderNumber ?? session.id}</span>
        </p>
        {session.seller?.storeName && (
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Seller: <span className="font-medium">{session.seller.storeName}</span>
          </p>
        )}
      </div>

      {/* Payment Instructions */}
      <div className="mt-8 rounded-lg border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
          {t("payment.instructions")}
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>{t("payment.step1")}</li>
          <li>
            {t("payment.step2")}: <span className="font-semibold">{formatPrice(session.amountTotal ?? 0, currency)}</span>
          </li>
          <li>
            {t("payment.step3")}: <span className="font-semibold">{session.orderNumber ?? session.id}</span>
          </li>
          <li>{t("payment.step4")}</li>
        </ol>
      </div>

      {/* QR */}
      <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
          Scan to Pay
        </h2>
        {bakongAccount && (
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Account: <span className="font-medium">{bakongAccount}</span>
          </p>
        )}
        <div className="mt-4 flex justify-center">
          {bakongQrUrl ? (
            <div className="relative h-64 w-64 overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-700">
              <Image
                src={bakongQrUrl}
                alt="Bakong QR"
                fill
                className="object-contain p-3"
                sizes="256px"
              />
            </div>
          ) : (
            <div className="rounded-md bg-amber-100 px-4 py-3 text-sm text-amber-800 dark:bg-amber-900/30 dark:text-amber-200">
              Seller QR is not configured yet. Please contact the seller/admin.
            </div>
          )}
        </div>
      </div>

      {/* Order Details */}
      <div className="mt-6 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
            Order Details
          </h2>
        </div>

        <div className="px-6 py-4">
          {session.lineItems && session.lineItems.length > 0 && (
            <div className="space-y-3">
              {session.lineItems.map((item) => (
                <div
                  key={`${item.name}-${item.quantity}-${item.amount}`}
                  className="flex justify-between text-sm"
                >
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {formatPrice(item.amount, currency)}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <div className="flex justify-between text-base font-semibold">
              <span className="text-zinc-900 dark:text-zinc-100">Total</span>
              <span className="text-zinc-900 dark:text-zinc-100">
                {formatPrice(session.amountTotal ?? 0, currency)}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-zinc-400" />
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              Current order status:{" "}
              <span className="font-medium capitalize text-amber-600">
                {session.paymentStatus.replaceAll("_", " ")}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
        Need help? Message support with order number{" "}
        <span className="font-medium">{session.orderNumber ?? session.id}</span>.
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

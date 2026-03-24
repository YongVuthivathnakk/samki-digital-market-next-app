"use client";

import Image from "next/image";
import { QrCode, CheckCircle, Clock } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { PaymentProofForm } from "@/components/app/PaymentProofForm";
import { useCurrency, useTranslation } from "@/lib/i18n/context";

interface SellerPaymentCardProps {
  order: {
    _id: string;
    orderNumber: string | null;
    total: number | null;
    status: string | null;
    seller: {
      _id: string | null;
      storeName: string | null;
      slug: string | null;
      bakongAccountName: string | null;
      bakongQrImageUrl: string | null;
      logo: { asset: { url: string | null } | null } | null;
    } | null;
    items: Array<{
      quantity: number | null;
      priceAtPurchase: number | null;
      product: {
        name: string | null;
        image: { asset: { url: string | null } | null } | null;
      } | null;
    }> | null;
    paymentProofImageUrl: string | null;
  };
}

export function SellerPaymentCard({ order }: SellerPaymentCardProps) {
  const { currency } = useCurrency();
  const { t } = useTranslation();
  const seller = order.seller;
  const hasSubmittedProof =
    order.status === "payment_submitted" ||
    order.status === "paid" ||
    order.status === "shipped" ||
    order.status === "delivered";

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      {/* Seller header */}
      <div className="flex items-center gap-3 border-b border-zinc-200 bg-zinc-50 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-zinc-200 dark:bg-zinc-800 dark:ring-zinc-700">
          {seller?.logo?.asset?.url ? (
            <Image
              src={seller.logo.asset.url}
              alt={seller.storeName ?? ""}
              fill
              className="object-cover"
              sizes="32px"
            />
          ) : (
            <span className="flex h-full items-center justify-center text-xs font-bold text-emerald-600">
              {(seller?.storeName ?? "S").charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {seller?.storeName ?? t("store.unknownSeller")}
          </p>
          {seller?.bakongAccountName && (
            <p className="text-xs text-zinc-500">{seller.bakongAccountName}</p>
          )}
        </div>
        <div className="text-right">
          <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            {formatPrice(order.total ?? 0, currency)}
          </p>
          <p className="text-[11px] text-zinc-400">
            {t("orders.orderNumber")}: {order.orderNumber}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="divide-y divide-zinc-100 px-5 dark:divide-zinc-800/50">
        {order.items?.map((item, i) => (
          <div key={i} className="flex items-center gap-3 py-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800">
              {item.product?.image?.asset?.url ? (
                <Image
                  src={item.product.image.asset.url}
                  alt={item.product.name ?? ""}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              ) : (
                <span className="flex h-full items-center justify-center text-[10px] text-zinc-400">
                  N/A
                </span>
              )}
            </div>
            <div className="flex-1 text-sm">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">
                {item.product?.name}
              </p>
              <p className="text-xs text-zinc-500">
                {t("cart.quantity")}: {item.quantity}
              </p>
            </div>
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {formatPrice(
                (item.priceAtPurchase ?? 0) * (item.quantity ?? 1),
                currency,
              )}
            </p>
          </div>
        ))}
      </div>

      {/* QR Code + Payment Proof */}
      <div className="border-t border-zinc-200 p-5 dark:border-zinc-800">
        {hasSubmittedProof ? (
          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300">
            <CheckCircle className="h-4 w-4 shrink-0" />
            {t("payment.waitingVerification")}
          </div>
        ) : (
          <>
            {/* QR Code */}
            <div className="mb-4">
              <p className="mb-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {t("store.scanToPay")}
              </p>
              {seller?.bakongQrImageUrl ? (
                <div className="flex justify-center">
                  <div className="relative h-48 w-48 overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-700">
                    <Image
                      src={seller.bakongQrImageUrl}
                      alt="Bakong QR"
                      fill
                      className="object-contain p-2"
                      sizes="192px"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
                  <QrCode className="h-4 w-4 shrink-0" />
                  {t("store.qrNotConfigured")}
                </div>
              )}
            </div>

            {/* Payment proof upload */}
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-900">
              <div className="mb-2 flex items-center gap-1.5 text-xs text-zinc-500">
                <Clock className="h-3.5 w-3.5" />
                {t("store.uploadProofHint")}
              </div>
              <PaymentProofForm orderId={order._id} status={order.status ?? "pending_payment"} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

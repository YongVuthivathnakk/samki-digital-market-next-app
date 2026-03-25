"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import QRCode from "react-qr-code";
import { QrCode, ArrowRight, RefreshCw, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SellerPaymentCard } from "@/components/app/SellerPaymentCard";
import { UnifiedPaymentProofForm } from "@/components/app/UnifiedPaymentProofForm";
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
      logo: { asset: { url: string | null } | null } | null;
    } | null;
    paymentProofImageUrl: string | null;
  }>;
  orderGroupId: string;
  grandTotal: number;
  initialKhqrString: string | null;
  initialExpiresAt: string | null;
}

function useCountdown(expiresAt: string | null) {
  const [remaining, setRemaining] = useState<number>(0);

  useEffect(() => {
    if (!expiresAt) return;
    const update = () => {
      const diff = Math.max(0, new Date(expiresAt).getTime() - Date.now());
      setRemaining(Math.floor(diff / 1000));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  return { remaining, display: `${mins}:${secs.toString().padStart(2, "0")}` };
}

export function PaymentPageClient({
  orders,
  orderGroupId,
  grandTotal,
  initialKhqrString,
  initialExpiresAt,
}: PaymentPageClientProps) {
  const { clearCart } = useCartActions();
  const { t } = useTranslation();
  const { currency } = useCurrency();

  const [khqrString, setKhqrString] = useState(initialKhqrString);
  const [expiresAt, setExpiresAt] = useState(initialExpiresAt);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const { remaining, display } = useCountdown(expiresAt);

  const allSubmitted = orders.every(
    (o) => o.status !== "pending_payment",
  );
  const hasProof = orders.some((o) => o.paymentProofImageUrl);

  // Clear cart on mount
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  const regenerateQR = useCallback(async () => {
    setIsRegenerating(true);
    try {
      const res = await fetch("/api/checkout/regenerate-khqr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderGroupId }),
      });
      const data = await res.json();
      if (data.khqrString) {
        setKhqrString(data.khqrString);
        setExpiresAt(data.expiresAt);
      }
    } catch {
      // Regeneration failed silently
    }
    setIsRegenerating(false);
  }, [orderGroupId]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <QrCode className="mx-auto h-12 w-12 text-emerald-600" />
        <h1 className="mt-4 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          {t("payment.title")}
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          {t("payment.scanUnifiedQR")}
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          {t("store.groupId")}: {orderGroupId}
        </p>
      </div>

      {/* Grand total */}
      <div className="mb-6 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-3 dark:border-emerald-900 dark:bg-emerald-950/30">
        <span className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
          {t("checkout.total")} ({orders.length}{" "}
          {orders.length === 1 ? t("store.seller") : t("store.sellers")})
        </span>
        <span className="text-lg font-bold text-emerald-800 dark:text-emerald-200">
          {formatPrice(grandTotal, currency)}
        </span>
      </div>

      {/* Payment Submitted Banner */}
      {(allSubmitted || hasProof) && (
        <div className="mb-6 flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-4 dark:border-emerald-900 dark:bg-emerald-950/30">
          <CheckCircle className="h-5 w-5 text-emerald-600" />
          <div>
            <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200">
              {t("payment.proofSubmitted")}
            </p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400">
              {t("payment.proofSubmittedDesc")}
            </p>
          </div>
        </div>
      )}

      {/* QR Code Section */}
      {khqrString && !hasProof && (
        <div className="mb-8 rounded-xl border border-zinc-200 bg-white p-6 text-center dark:border-zinc-800 dark:bg-zinc-950">
          <p className="mb-4 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {t("payment.scanToPay")}
          </p>

          {remaining > 0 ? (
            <>
              <div className="mx-auto w-fit rounded-lg bg-white p-4">
                <QRCode value={khqrString} size={220} level="M" />
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-zinc-500">
                <Clock className="h-4 w-4" />
                {t("payment.expiresIn")}: {display}
              </div>
            </>
          ) : (
            <div className="py-8">
              <p className="mb-3 text-sm text-zinc-500">{t("payment.qrExpired")}</p>
              <Button
                onClick={regenerateQR}
                disabled={isRegenerating}
                variant="outline"
                size="sm"
              >
                <RefreshCw
                  className={`mr-2 h-4 w-4 ${isRegenerating ? "animate-spin" : ""}`}
                />
                {t("payment.regenerateQR")}
              </Button>
            </div>
          )}

          <p className="mt-4 text-xs text-zinc-400">
            {formatPrice(grandTotal, currency)} USD
          </p>
        </div>
      )}

      {/* No QR fallback */}
      {!khqrString && !hasProof && (
        <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-6 text-center dark:border-amber-900 dark:bg-amber-950/30">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            {t("payment.qrUnavailable")}
          </p>
          <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
            {t("payment.qrUnavailableDesc")}
          </p>
        </div>
      )}

      {/* Instructions */}
      <div className="mb-6 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {t("payment.instructions")}
        </h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
          <li>{t("payment.step1Unified")}</li>
          <li>{t("payment.step2Unified")}</li>
          <li>{t("payment.step3Unified")}</li>
        </ol>
      </div>

      {/* Payment Proof Form */}
      {!hasProof && (
        <div className="mb-8">
          <UnifiedPaymentProofForm
            orderGroupId={orderGroupId}
            orderIds={orders.map((o) => o._id)}
          />
        </div>
      )}

      {/* Per-seller order details */}
      <div className="space-y-6">
        <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          {t("payment.orderBreakdown")}
        </h2>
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

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartActions } from "@/lib/store/cart-store-provider";
import { useTranslation } from "@/lib/i18n/context";

interface StripeSuccessClientProps {
  sessionId: string;
}

export function StripeSuccessClient({ sessionId }: StripeSuccessClientProps) {
  const { clearCart } = useCartActions();
  const { t } = useTranslation();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <CheckCircle className="mx-auto h-16 w-16 text-emerald-500" />
        <h1 className="mt-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          {t("payment.stripeSuccess")}
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {t("payment.stripeSuccessDesc")}
        </p>
        <p className="mt-2 text-xs text-zinc-400">
          Session: {sessionId}
        </p>
      </div>

      <div className="mt-8 rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-900 dark:bg-emerald-950/30">
        <CheckCircle className="mx-auto h-8 w-8 text-emerald-600" />
        <p className="mt-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
          {t("payment.cardPaymentConfirmed")}
        </p>
        <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
          {t("payment.orderBeingProcessed")}
        </p>
      </div>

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

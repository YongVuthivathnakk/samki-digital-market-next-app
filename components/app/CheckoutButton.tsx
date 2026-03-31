"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, QrCode, CreditCard } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartItems } from "@/lib/store/cart-store-provider";
import { createBakongCheckout } from "@/lib/actions/createBakongCheckout";
import { createStripeCheckout } from "@/lib/actions/createStripeCheckout";
import { useTranslation } from "@/lib/i18n/context";

type PaymentMethod = "bakong" | "stripe";

interface CheckoutButtonProps {
  disabled?: boolean;
  address?: {
    name: string;
    line1: string;
    line2?: string;
    city: string;
    postcode: string;
    country: string;
  };
}

export function CheckoutButton({ disabled, address }: CheckoutButtonProps) {
  const router = useRouter();
  const items = useCartItems();
  const [isPending, startTransition] = useTransition();
  const [pendingMethod, setPendingMethod] = useState<PaymentMethod | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  const handleCheckout = (method: PaymentMethod) => {
    setError(null);
    setPendingMethod(method);

    startTransition(async () => {
      if (method === "bakong") {
        const result = await createBakongCheckout(items, address);
        if (result.success && result.orderGroupId) {
          router.push(`/checkout/payment?group=${result.orderGroupId}`);
        } else {
          setError(result.error ?? "Checkout failed");
          toast.error("Checkout Error", {
            description: result.error ?? "Something went wrong",
          });
        }
      } else {
        const result = await createStripeCheckout(items, address);
        if (result.success && result.url) {
          window.location.href = result.url;
        } else {
          setError(result.error ?? "Checkout failed");
          toast.error("Checkout Error", {
            description: result.error ?? "Something went wrong",
          });
        }
      }
      setPendingMethod(null);
    });
  };

  const isDisabled = disabled || isPending || items.length === 0;

  return (
    <div className="space-y-3">
      {/* Bakong KHQR */}
      <Button
        onClick={() => handleCheckout("bakong")}
        disabled={isDisabled}
        size="lg"
        className="w-full"
      >
        {isPending && pendingMethod === "bakong" ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            {t("checkout.processing")}
          </>
        ) : (
          <>
            <QrCode className="mr-2 h-5 w-5" />
            {t("checkout.payWithBakong")}
          </>
        )}
      </Button>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200 dark:border-zinc-700" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-zinc-400 dark:bg-zinc-950 dark:text-zinc-500">
            {t("checkout.or")}
          </span>
        </div>
      </div>

      {/* Stripe Card */}
      <Button
        onClick={() => handleCheckout("stripe")}
        disabled={isDisabled}
        size="lg"
        variant="outline"
        className="w-full"
      >
        {isPending && pendingMethod === "stripe" ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            {t("checkout.processing")}
          </>
        ) : (
          <>
            <CreditCard className="mr-2 h-5 w-5" />
            {t("checkout.payWithCard")}
          </>
        )}
      </Button>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 text-center">
          {error}
        </p>
      )}
    </div>
  );
}

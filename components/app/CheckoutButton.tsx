"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, QrCode } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartItems } from "@/lib/store/cart-store-provider";
import { createBakongCheckout } from "@/lib/actions/createBakongCheckout";
import { useTranslation } from "@/lib/i18n/context";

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
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  const handleCheckout = () => {
    setError(null);

    startTransition(async () => {
      const result = await createBakongCheckout(items, address);

      if (result.success && result.orderGroupId) {
        router.push(`/checkout/payment?group=${result.orderGroupId}`);
      } else {
        setError(result.error ?? "Checkout failed");
        toast.error("Checkout Error", {
          description: result.error ?? "Something went wrong",
        });
      }
    });
  };

  return (
    <div className="space-y-2">
      <Button
        onClick={handleCheckout}
        disabled={disabled || isPending || items.length === 0}
        size="lg"
        className="w-full"
      >
        {isPending ? (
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
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 text-center">
          {error}
        </p>
      )}
    </div>
  );
}

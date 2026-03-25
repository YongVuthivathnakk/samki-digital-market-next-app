"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, PackageCheck } from "lucide-react";
import { toast } from "sonner";
import { confirmDelivery } from "@/lib/actions/order-payment";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/context";

interface DeliveryConfirmButtonProps {
  orderId: string;
  status: string;
}

export function DeliveryConfirmButton({
  orderId,
  status,
}: DeliveryConfirmButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { t } = useTranslation();

  if (status !== "delivered") return null;

  const handleConfirm = () => {
    startTransition(async () => {
      const result = await confirmDelivery({ orderId });

      if (!result.success) {
        toast.error(result.error ?? t("orders.confirmDeliveryFailed"));
        return;
      }

      toast.success(t("orders.deliveryConfirmed"));
      router.refresh();
    });
  };

  return (
    <Button onClick={handleConfirm} disabled={isPending} className="w-full">
      {isPending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <PackageCheck className="mr-2 h-4 w-4" />
      )}
      {t("orders.confirmDelivery")}
    </Button>
  );
}

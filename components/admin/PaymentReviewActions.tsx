"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import {
  sellerReviewOrderPayment,
  adminVerifyGroupPayment,
} from "@/lib/actions/order-payment";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/lib/i18n/context";

interface PaymentReviewActionsProps {
  orderId: string;
  status: string;
  orderGroupId?: string | null;
}

export function PaymentReviewActions({
  orderId,
  status,
  orderGroupId,
}: PaymentReviewActionsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [note, setNote] = useState("");
  const { t } = useTranslation();

  if (status !== "payment_submitted") {
    return null;
  }

  const review = (decision: "approve" | "reject") => {
    startTransition(async () => {
      // Use group verification if orderGroupId is available
      const result = orderGroupId
        ? await adminVerifyGroupPayment({
            orderGroupId,
            decision,
            note,
          })
        : await sellerReviewOrderPayment({
            orderId,
            decision,
            note,
          });

      if (!result.success) {
        toast.error(t("admin.payment.reviewFailed"), {
          description: result.error ?? t("admin.payment.reviewFailedDesc"),
        });
        return;
      }

      toast.success(
        decision === "approve"
          ? t("admin.payment.approved")
          : t("admin.payment.rejected"),
      );
      router.refresh();
    });
  };

  return (
    <div className="space-y-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {t("admin.payment.reviewTitle")}
      </h3>
      {orderGroupId && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t("admin.payment.groupReviewHint")}
        </p>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="payment-review-note" className="text-xs">
          {t("admin.payment.noteLabel")}
        </Label>
        <Input
          id="payment-review-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t("admin.payment.notePlaceholder")}
        />
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() => review("approve")}
          disabled={isPending}
          className="flex-1"
        >
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Check className="mr-2 h-4 w-4" />
          )}
          {t("admin.payment.approve")}
        </Button>
        <Button
          onClick={() => review("reject")}
          disabled={isPending}
          variant="outline"
          className="flex-1"
        >
          <X className="mr-2 h-4 w-4" />
          {t("admin.payment.reject")}
        </Button>
      </div>
    </div>
  );
}

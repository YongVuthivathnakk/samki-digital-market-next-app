"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { sellerReviewOrderPayment } from "@/lib/actions/order-payment";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PaymentReviewActionsProps {
  orderId: string;
  status: string;
}

export function PaymentReviewActions({ orderId, status }: PaymentReviewActionsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [note, setNote] = useState("");

  if (status !== "payment_submitted") {
    return null;
  }

  const review = (decision: "approve" | "reject") => {
    startTransition(async () => {
      const result = await sellerReviewOrderPayment({
        orderId,
        decision,
        note,
      });

      if (!result.success) {
        toast.error("Review failed", {
          description: result.error ?? "Could not update payment status.",
        });
        return;
      }

      toast.success(
        decision === "approve" ? "Payment approved" : "Payment rejected",
      );
      router.refresh();
    });
  };

  return (
    <div className="space-y-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Review Payment Proof
      </h3>

      <div className="space-y-1.5">
        <Label htmlFor="payment-review-note" className="text-xs">
          Note (optional)
        </Label>
        <Input
          id="payment-review-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note for this decision"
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
          Approve
        </Button>
        <Button
          onClick={() => review("reject")}
          disabled={isPending}
          variant="outline"
          className="flex-1"
        >
          <X className="mr-2 h-4 w-4" />
          Reject
        </Button>
      </div>
    </div>
  );
}

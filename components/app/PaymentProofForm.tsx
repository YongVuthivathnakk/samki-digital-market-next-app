"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { submitOrderPaymentProof } from "@/lib/actions/order-payment";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PaymentProofFormProps {
  orderId: string;
  status: string;
  paymentReference?: string | null;
  paymentProofImageUrl?: string | null;
}

export function PaymentProofForm({
  orderId,
  status,
  paymentReference,
  paymentProofImageUrl,
}: PaymentProofFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [reference, setReference] = useState(paymentReference ?? "");
  const [proofUrl, setProofUrl] = useState(paymentProofImageUrl ?? "");

  const isFinalStatus = ["paid", "shipped", "delivered", "cancelled"].includes(status);

  const handleSubmit = () => {
    startTransition(async () => {
      const result = await submitOrderPaymentProof({
        orderId,
        paymentReference: reference,
        paymentProofImageUrl: proofUrl,
      });

      if (!result.success) {
        toast.error("Submission failed", {
          description: result.error ?? "Could not submit payment proof.",
        });
        return;
      }

      toast.success("Payment proof submitted", {
        description: "Seller will review your payment shortly.",
      });
      router.refresh();
    });
  };

  if (isFinalStatus) {
    return null;
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Submit Payment Proof
      </h3>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        Paste your transfer reference and a public image URL of your payment receipt.
      </p>

      <div className="mt-4 space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="payment-reference" className="text-xs">
            Transfer Reference
          </Label>
          <Input
            id="payment-reference"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="e.g. BK20260323A1"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="payment-proof-url" className="text-xs">
            Receipt Image URL
          </Label>
          <Input
            id="payment-proof-url"
            value={proofUrl}
            onChange={(e) => setProofUrl(e.target.value)}
            placeholder="https://..."
            type="url"
          />
        </div>

        <Button
          onClick={handleSubmit}
          disabled={isPending || !reference.trim() || !proofUrl.trim()}
          className="w-full"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Submit Proof
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

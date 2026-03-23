"use client";

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Loader2, Send, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { submitOrderPaymentProof } from "@/lib/actions/order-payment";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/lib/i18n/context";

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
  const { t } = useTranslation();
  const [isPending, startTransition] = useTransition();
  const [reference, setReference] = useState(paymentReference ?? "");
  const [proofUrl, setProofUrl] = useState(paymentProofImageUrl ?? "");
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    paymentProofImageUrl ?? null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isFinalStatus = ["paid", "shipped", "delivered", "cancelled"].includes(
    status,
  );

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side validation
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error(t("payment.imageOnly"));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error(t("payment.maxFileSize"));
      return;
    }

    // Show preview immediately
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    // Upload to API
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Upload failed");
      }

      setProofUrl(data.url);
      toast.success(t("payment.uploadReceipt"));
    } catch (err) {
      setPreviewUrl(null);
      setProofUrl("");
      toast.error(
        err instanceof Error ? err.message : "Failed to upload image",
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setPreviewUrl(null);
    setProofUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    startTransition(async () => {
      const result = await submitOrderPaymentProof({
        orderId,
        paymentReference: reference,
        paymentProofImageUrl: proofUrl,
      });

      if (!result.success) {
        toast.error(result.error ?? "Could not submit payment proof.");
        return;
      }

      toast.success(t("payment.waitingVerification"));
      router.refresh();
    });
  };

  if (isFinalStatus) {
    return null;
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {t("payment.submit")}
      </h3>

      <div className="mt-4 space-y-3">
        {/* Transfer Reference */}
        <div className="space-y-1.5">
          <Label htmlFor="payment-reference" className="text-xs">
            {t("payment.reference")}
          </Label>
          <Input
            id="payment-reference"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder={t("payment.referencePlaceholder")}
          />
        </div>

        {/* Image Upload */}
        <div className="space-y-1.5">
          <Label className="text-xs">{t("payment.uploadReceipt")}</Label>

          {previewUrl ? (
            <div className="relative">
              <div className="relative h-48 w-full overflow-hidden rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900">
                <Image
                  src={previewUrl}
                  alt="Payment receipt"
                  fill
                  className="object-contain"
                  sizes="400px"
                />
                {isUploading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/70 dark:bg-zinc-950/70">
                    <Loader2 className="h-6 w-6 animate-spin text-zinc-500" />
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute -right-2 -top-2 rounded-full border border-zinc-200 bg-white p-1 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center gap-2 rounded-md border border-dashed border-zinc-300 bg-zinc-50 px-4 py-8 text-sm text-zinc-500 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600"
            >
              <Upload className="h-5 w-5" />
              <span>{t("payment.chooseFile")}</span>
              <span className="text-xs text-zinc-400">
                {t("payment.imageOnly")} &middot; {t("payment.maxFileSize")}
              </span>
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        <Button
          onClick={handleSubmit}
          disabled={
            isPending || isUploading || !reference.trim() || !proofUrl.trim()
          }
          className="w-full"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("payment.submitting")}
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              {t("payment.submit")}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

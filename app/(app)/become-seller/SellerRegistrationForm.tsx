"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerAsSeller } from "@/lib/actions/seller";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Loader2 } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";

export function SellerRegistrationForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const storeName = formData.get("storeName") as string;
    const storeDescription = formData.get("storeDescription") as string;
    const bakongAccountName = formData.get("bakongAccountName") as string;
    const bakongQrImageUrl = formData.get("bakongQrImageUrl") as string;

    if (!storeName.trim()) {
      setError(t("seller.storeNameRequired"));
      setIsSubmitting(false);
      return;
    }

    const result = await registerAsSeller({
      storeName: storeName.trim(),
      storeDescription: storeDescription?.trim(),
      bakongAccountName: bakongAccountName?.trim(),
      bakongQrImageUrl: bakongQrImageUrl?.trim(),
    });

    setIsSubmitting(false);

    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.error ?? t("seller.genericError"));
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
          <CheckCircle className="h-8 w-8 text-zinc-600 dark:text-zinc-400" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {t("seller.applicationSubmitted")}
        </h3>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          {t("seller.applicationPending")}
        </p>
        <Button onClick={() => router.push("/")} className="mt-6">
          {t("seller.backToHome")}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="storeName">{t("seller.storeName")}</Label>
        <Input
          id="storeName"
          name="storeName"
          placeholder={t("seller.storeNamePlaceholder")}
          required
          maxLength={100}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="storeDescription">{t("seller.storeDescription")}</Label>
        <Textarea
          id="storeDescription"
          name="storeDescription"
          placeholder={t("seller.storeDescPlaceholder")}
          rows={4}
          maxLength={500}
        />
        <p className="text-xs text-zinc-400">{t("seller.storeDescHint")}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bakongAccountName">{t("seller.bakongAccount")}</Label>
        <Input
          id="bakongAccountName"
          name="bakongAccountName"
          placeholder={t("seller.bakongAccountPlaceholder")}
          maxLength={120}
        />
        <p className="text-xs text-zinc-400">{t("seller.bakongAccountHint")}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bakongQrImageUrl">{t("seller.bakongQr")}</Label>
        <Input
          id="bakongQrImageUrl"
          name="bakongQrImageUrl"
          placeholder="https://..."
          type="url"
          maxLength={500}
        />
        <p className="text-xs text-zinc-400">{t("seller.bakongQrHint")}</p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t("payment.submitting")}
          </>
        ) : (
          t("seller.submitApplication")
        )}
      </Button>
    </form>
  );
}

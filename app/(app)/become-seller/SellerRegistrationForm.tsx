"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerAsSeller } from "@/lib/actions/seller";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Loader2 } from "lucide-react";

export function SellerRegistrationForm() {
  const router = useRouter();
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
      setError("Store name is required");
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
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50">
          <CheckCircle className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Application Submitted!
        </h3>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Your seller application is under review. We&apos;ll notify you once
          it&apos;s approved. This usually takes 1-2 business days.
        </p>
        <Button onClick={() => router.push("/")} className="mt-6">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="storeName">Store Name</Label>
        <Input
          id="storeName"
          name="storeName"
          placeholder="e.g. GlowUp Skincare"
          required
          maxLength={100}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="storeDescription">Store Description</Label>
        <Textarea
          id="storeDescription"
          name="storeDescription"
          placeholder="Tell customers about your store and the products you sell..."
          rows={4}
          maxLength={500}
        />
        <p className="text-xs text-zinc-400">Optional. Max 500 characters.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bakongAccountName">Bakong Account Name</Label>
        <Input
          id="bakongAccountName"
          name="bakongAccountName"
          placeholder="e.g. GlowUp Skincare"
          maxLength={120}
        />
        <p className="text-xs text-zinc-400">Optional for now. You can add/edit later in Studio.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bakongQrImageUrl">Bakong QR Image URL</Label>
        <Input
          id="bakongQrImageUrl"
          name="bakongQrImageUrl"
          placeholder="https://..."
          type="url"
          maxLength={500}
        />
        <p className="text-xs text-zinc-400">Optional for now. Must be a public image URL.</p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Application"
        )}
      </Button>
    </form>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Loader2, Save, Store } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { updateSellerProfile } from "@/lib/actions/updateSellerProfile";
import { useTranslation } from "@/lib/i18n/context";

interface SellerProfileData {
  storeName: string;
  storeDescription: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    facebook: string;
    telegram: string;
    instagram: string;
  };
  bakongAccountName: string;
  bakongQrImageUrl: string;
}

export function StoreProfileForm() {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState<SellerProfileData>({
    storeName: "",
    storeDescription: "",
    contactEmail: "",
    contactPhone: "",
    socialLinks: { facebook: "", telegram: "", instagram: "" },
    bakongAccountName: "",
    bakongQrImageUrl: "",
  });

  useEffect(() => {
    fetch("/api/seller/profile")
      .then((res) => res.json())
      .then((data) => {
        if (data.seller) {
          setForm({
            storeName: data.seller.storeName ?? "",
            storeDescription: data.seller.storeDescription ?? "",
            contactEmail: data.seller.contactEmail ?? "",
            contactPhone: data.seller.contactPhone ?? "",
            socialLinks: {
              facebook: data.seller.socialLinks?.facebook ?? "",
              telegram: data.seller.socialLinks?.telegram ?? "",
              instagram: data.seller.socialLinks?.instagram ?? "",
            },
            bakongAccountName: data.seller.bakongAccountName ?? "",
            bakongQrImageUrl: data.seller.bakongQrImageUrl ?? "",
          });
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const result = await updateSellerProfile(form);

    setIsSaving(false);
    if (result.success) {
      toast.success(t("store.profileSaved"));
    } else {
      toast.error(result.error ?? t("store.saveFailed"));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Store Info */}
      <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100">
          <Store className="h-4 w-4" />
          {t("store.storeInfo")}
        </h2>
        <div className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="storeName" className="text-xs">{t("seller.storeName")}</Label>
            <Input
              id="storeName"
              value={form.storeName}
              onChange={(e) => setForm({ ...form, storeName: e.target.value })}
              required
              maxLength={100}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="storeDescription" className="text-xs">{t("seller.storeDescription")}</Label>
            <Textarea
              id="storeDescription"
              value={form.storeDescription}
              onChange={(e) => setForm({ ...form, storeDescription: e.target.value })}
              rows={4}
              maxLength={500}
            />
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
          {t("store.contactInfo")}
        </h2>
        <p className="mt-1 text-xs text-zinc-500">{t("store.contactInfoDesc")}</p>
        <div className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="contactEmail" className="text-xs">{t("store.contactEmail")}</Label>
            <Input
              id="contactEmail"
              type="email"
              value={form.contactEmail}
              onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
              maxLength={200}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="contactPhone" className="text-xs">{t("store.contactPhone")}</Label>
            <Input
              id="contactPhone"
              value={form.contactPhone}
              onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
              maxLength={30}
            />
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
          {t("store.socialLinks")}
        </h2>
        <div className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="facebook" className="text-xs">Facebook</Label>
            <Input
              id="facebook"
              type="url"
              placeholder="https://facebook.com/..."
              value={form.socialLinks.facebook}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, facebook: e.target.value },
                })
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="telegram" className="text-xs">Telegram</Label>
            <Input
              id="telegram"
              placeholder="@username"
              value={form.socialLinks.telegram}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, telegram: e.target.value },
                })
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="instagram" className="text-xs">Instagram</Label>
            <Input
              id="instagram"
              type="url"
              placeholder="https://instagram.com/..."
              value={form.socialLinks.instagram}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, instagram: e.target.value },
                })
              }
            />
          </div>
        </div>
      </section>

      {/* Payment */}
      <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
          {t("store.paymentSettings")}
        </h2>
        <p className="mt-1 text-xs text-zinc-500">{t("store.paymentSettingsDesc")}</p>
        <div className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="bakongAccountName" className="text-xs">{t("seller.bakongAccount")}</Label>
            <Input
              id="bakongAccountName"
              value={form.bakongAccountName}
              onChange={(e) => setForm({ ...form, bakongAccountName: e.target.value })}
              maxLength={120}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="bakongQrImageUrl" className="text-xs">{t("seller.bakongQr")}</Label>
            <Input
              id="bakongQrImageUrl"
              type="url"
              value={form.bakongQrImageUrl}
              onChange={(e) => setForm({ ...form, bakongQrImageUrl: e.target.value })}
              placeholder="https://..."
              maxLength={500}
            />
          </div>
        </div>
      </section>

      {/* Submit */}
      <div className="flex justify-end">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("store.saving")}
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              {t("store.saveProfile")}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

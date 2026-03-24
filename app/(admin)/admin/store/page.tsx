"use client";

import { StoreProfileForm } from "@/components/admin/StoreProfileForm";
import { useTranslation } from "@/lib/i18n/context";

export default function AdminStorePage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          {t("store.profileTitle")}
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {t("store.profileSubtitle")}
        </p>
      </div>
      <StoreProfileForm />
    </div>
  );
}

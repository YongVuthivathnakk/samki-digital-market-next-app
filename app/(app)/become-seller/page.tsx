"use client";

import { SellerRegistrationForm } from "./SellerRegistrationForm";
import { ShieldCheck, TrendingUp, Users, Loader2, Clock, CheckCircle } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";
import { useSellerStatus } from "@/lib/hooks/useSellerStatus";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const benefitKeys = [
  { icon: Users, titleKey: "seller.benefit1Title", descKey: "seller.benefit1Desc" },
  { icon: TrendingUp, titleKey: "seller.benefit2Title", descKey: "seller.benefit2Desc" },
  { icon: ShieldCheck, titleKey: "seller.benefit3Title", descKey: "seller.benefit3Desc" },
];

export default function BecomeSellerPage() {
  const { t } = useTranslation();
  const { isSeller, isApproved, isLoading } = useSellerStatus();

  // Loading state while checking seller status
  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <Loader2 className="h-8 w-8 animate-spin text-zinc-400" />
      </div>
    );
  }

  // Already an approved seller — redirect to dashboard
  if (isSeller && isApproved) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <div className="mx-auto max-w-md px-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50">
            <CheckCircle className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            {t("seller.alreadyApproved")}
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {t("seller.alreadyApprovedDesc")}
          </p>
          <Button asChild className="mt-6">
            <Link href="/admin">{t("seller.goToDashboard")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Seller registered but pending approval
  if (isSeller && !isApproved) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <div className="mx-auto max-w-md px-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/50">
            <Clock className="h-8 w-8 text-amber-600 dark:text-amber-400" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            {t("seller.pendingApproval")}
          </h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {t("seller.pendingApprovalDesc")}
          </p>
          <Button variant="outline" asChild className="mt-6">
            <Link href="/">{t("seller.backToHome")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Not a seller yet — show registration page
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Hero */}
      <div className="border-b border-zinc-200 bg-white px-4 py-16 text-center dark:border-zinc-800 dark:bg-zinc-950 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-2xl font-light uppercase tracking-wide text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            {t("seller.title")}
          </h1>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            {t("seller.subtitle")}
          </p>
        </div>
      </div>

      {/* Benefits */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {benefitKeys.map((benefit) => (
            <div
              key={benefit.titleKey}
              className="border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex h-10 w-10 items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                <benefit.icon className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
              </div>
              <h3 className="mt-4 font-medium text-zinc-900 dark:text-zinc-100">
                {t(benefit.titleKey)}
              </h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                {t(benefit.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Registration Form */}
      <div className="mx-auto max-w-lg px-4 pb-16 sm:px-6 lg:px-8">
        <div className="border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
            {t("seller.registerTitle")}
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {t("seller.registerSubtitle")}
          </p>
          <div className="mt-6">
            <SellerRegistrationForm />
          </div>
        </div>
      </div>
    </div>
  );
}

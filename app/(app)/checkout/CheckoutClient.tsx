"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ShoppingBag, AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckoutButton } from "@/components/app/CheckoutButton";
import { formatPrice } from "@/lib/utils";
import {
  useCartItems,
  useTotalPrice,
  useTotalItems,
} from "@/lib/store/cart-store-provider";
import { useCartStock } from "@/lib/hooks/useCartStock";
import { useTranslation, useCurrency } from "@/lib/i18n/context";

interface ShippingAddress {
  name: string;
  line1: string;
  line2: string;
  city: string;
  postcode: string;
  country: string;
}

export function CheckoutClient() {
  const { t } = useTranslation();
  const { currency } = useCurrency();
  const items = useCartItems();
  const totalPrice = useTotalPrice();
  const totalItems = useTotalItems();
  const { stockMap, isLoading, hasStockIssues } = useCartStock(items);
  const [step, setStep] = useState<1 | 2>(1);
  const [address, setAddress] = useState<ShippingAddress>({
    name: "",
    line1: "",
    line2: "",
    city: "",
    postcode: "",
    country: "Cambodia",
  });

  const isAddressValid =
    address.name.trim() !== "" &&
    address.line1.trim() !== "" &&
    address.city.trim() !== "";

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <ShoppingBag className="mx-auto h-16 w-16 text-zinc-300 dark:text-zinc-600" />
          <h1 className="mt-6 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {t("checkout.emptyCart")}
          </h1>
          <Button asChild className="mt-8">
            <Link href="/">{t("common.continueShopping")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("common.continueShopping")}
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          {t("checkout.title")}
        </h1>
      </div>

      {/* Step Indicator */}
      <div className="mb-8 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`flex items-center gap-2 text-sm font-medium ${
            step === 1
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-zinc-400 dark:text-zinc-500"
          }`}
        >
          <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
            step === 1
              ? "bg-emerald-700 text-white dark:bg-emerald-500"
              : "bg-zinc-200 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400"
          }`}>
            1
          </span>
          {t("checkout.shippingAddress")}
        </button>
        <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
        <div className={`flex items-center gap-2 text-sm font-medium ${
          step === 2
            ? "text-emerald-700 dark:text-emerald-400"
            : "text-zinc-400 dark:text-zinc-500"
        }`}>
          <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
            step === 2
              ? "bg-emerald-700 text-white dark:bg-emerald-500"
              : "bg-zinc-200 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400"
          }`}>
            2
          </span>
          {t("checkout.paymentMethod")}
        </div>
      </div>

      {/* Step 1: Shipping Address */}
      {step === 1 && (
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
                {t("checkout.shippingAddress")}
              </h2>
              <div className="mt-4 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="addr-name" className="text-xs">{t("checkout.name")}</Label>
                  <Input
                    id="addr-name"
                    value={address.name}
                    onChange={(e) => setAddress({ ...address, name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="addr-line1" className="text-xs">{t("checkout.addressLine1")}</Label>
                  <Input
                    id="addr-line1"
                    value={address.line1}
                    onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="addr-line2" className="text-xs">{t("checkout.addressLine2")}</Label>
                  <Input
                    id="addr-line2"
                    value={address.line2}
                    onChange={(e) => setAddress({ ...address, line2: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="addr-city" className="text-xs">{t("checkout.city")}</Label>
                    <Input
                      id="addr-city"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="addr-postcode" className="text-xs">{t("checkout.postcode")}</Label>
                    <Input
                      id="addr-postcode"
                      value={address.postcode}
                      onChange={(e) => setAddress({ ...address, postcode: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="addr-country" className="text-xs">{t("checkout.country")}</Label>
                  <Input
                    id="addr-country"
                    value={address.country}
                    onChange={(e) => setAddress({ ...address, country: e.target.value })}
                  />
                </div>
              </div>
              <div className="mt-6">
                <Button
                  onClick={() => setStep(2)}
                  disabled={!isAddressValid}
                  className="w-full"
                >
                  {t("checkout.orderSummary")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Mini summary sidebar */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {t("checkout.orderSummary")}
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                {totalItems} {t("orders.items")}
              </p>
              <div className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <div className="flex justify-between font-semibold">
                  <span className="text-zinc-900 dark:text-zinc-100">{t("checkout.total")}</span>
                  <span className="text-zinc-900 dark:text-zinc-100">{formatPrice(totalPrice, currency)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Review & Pay */}
      {step === 2 && (
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Cart Items */}
          <div className="lg:col-span-3">
            <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
                <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {t("checkout.orderSummary")} ({totalItems} {t("orders.items")})
                </h2>
              </div>

              {hasStockIssues && !isLoading && (
                <div className="mx-6 mt-4 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                  <AlertTriangle className="h-5 w-5 shrink-0" />
                  <span>{t("cart.stockIssue")}</span>
                </div>
              )}

              {isLoading && (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
                </div>
              )}

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {items.map((item) => {
                  const stockInfo = stockMap.get(item.productId);
                  const hasIssue =
                    stockInfo?.isOutOfStock || stockInfo?.exceedsStock;

                  return (
                    <div
                      key={item.productId}
                      className={`flex gap-4 px-6 py-4 ${
                        hasIssue ? "bg-red-50 dark:bg-red-950/20" : ""
                      }`}
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-zinc-400">
                            No image
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                            {t("cart.quantity")}: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-zinc-900 dark:text-zinc-100">
                          {formatPrice(item.price * item.quantity, currency)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Address summary */}
              <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-400">
                      {t("checkout.shippingAddress")}
                    </p>
                    <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                      {address.name}, {address.line1}
                      {address.city && `, ${address.city}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-zinc-500 underline hover:text-zinc-900 dark:hover:text-zinc-100"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Payment sidebar */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
                {t("checkout.paymentMethod")}
              </h2>
              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500 dark:text-zinc-400">{t("checkout.subtotal")}</span>
                  <span className="text-zinc-900 dark:text-zinc-100">{formatPrice(totalPrice, currency)}</span>
                </div>
                <div className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
                  <div className="flex justify-between text-base font-semibold">
                    <span className="text-zinc-900 dark:text-zinc-100">{t("checkout.total")}</span>
                    <span className="text-zinc-900 dark:text-zinc-100">{formatPrice(totalPrice, currency)}</span>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <CheckoutButton
                  disabled={hasStockIssues || isLoading}
                  address={address}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

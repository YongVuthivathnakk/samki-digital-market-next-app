"use client";

import { Suspense } from "react";
import Link from "next/link";
import { X, Package, Store, LayoutDashboard, MessageCircle } from "lucide-react";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { SearchBar } from "./SearchBar";
import { useTranslation } from "@/lib/i18n/context";
import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isSeller: boolean;
  isApproved: boolean;
  onOpenChat: () => void;
  categories?: ALL_CATEGORIES_QUERYResult;
}

export function MobileMenu({
  isOpen,
  onClose,
  isSeller,
  isApproved,
  onOpenChat,
  categories = [],
}: MobileMenuProps) {
  const { t } = useTranslation();

  const navLinks = [
    { label: t("common.home"), href: "/" },
    { label: t("common.shop"), href: "/products" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Drawer */}
      <div className="absolute inset-y-0 left-0 w-[280px] bg-white shadow-xl dark:bg-zinc-900 animate-in slide-in-from-left duration-300">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
          <Link
            href="/"
            onClick={onClose}
            className="text-sm font-light uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100"
          >
            SAMKI
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search */}
        <div className="border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
          <Suspense>
            <SearchBar />
          </Suspense>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-5 py-4">
          <div className="space-y-1">
            <p className="mb-2 text-[11px] uppercase tracking-wider text-zinc-400">
              {t("common.navigate")}
            </p>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={onClose}
                className="flex items-center px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Categories */}
          {categories.length > 0 && (
            <>
              <div className="my-4 border-t border-zinc-100 dark:border-zinc-800" />
              <div className="space-y-1">
                <p className="mb-2 text-[11px] uppercase tracking-wider text-zinc-400">
                  {t("categories.title")}
                </p>
                {categories.map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/products?category=${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
            </>
          )}

          <div className="my-4 border-t border-zinc-100 dark:border-zinc-800" />

          <div className="space-y-1">
            <p className="mb-2 text-[11px] uppercase tracking-wider text-zinc-400">
              {t("common.account")}
            </p>
            <SignedIn>
              <Link
                href="/orders"
                onClick={onClose}
                className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <Package className="h-4 w-4" />
                {t("common.myOrders")}
              </Link>
              {isSeller && isApproved ? (
                <Link
                  href="/admin"
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  {t("common.sellerDashboard")}
                </Link>
              ) : (
                <Link
                  href="/become-seller"
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  <Store className="h-4 w-4" />
                  {t("common.becomeSeller")}
                </Link>
              )}
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <button
                  type="button"
                  className="flex w-full items-center gap-3 px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  {t("common.signIn")}
                </button>
              </SignInButton>
            </SignedOut>
          </div>

          <div className="my-4 border-t border-zinc-100 dark:border-zinc-800" />

          <button
            type="button"
            onClick={() => {
              onOpenChat();
              onClose();
            }}
            className="flex w-full items-center gap-3 px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <MessageCircle className="h-4 w-4" />
            {t("common.cart")}
          </button>
        </nav>
      </div>
    </div>
  );
}

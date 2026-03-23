"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import {
  Menu,
  Package,
  ShoppingBag,
  MessageCircle,
  Store,
  LayoutDashboard,
  User,
  ChevronDown,
} from "lucide-react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCartActions, useTotalItems } from "@/lib/store/cart-store-provider";
import { useChatActions, useIsChatOpen } from "@/lib/store/chat-store-provider";
import { useSellerStatus } from "@/lib/hooks/useSellerStatus";
import { SearchBar } from "./SearchBar";
import { MobileMenu } from "./MobileMenu";
import { LanguageToggle } from "./LanguageToggle";
import { CurrencyToggle } from "./CurrencyToggle";
import { useTranslation } from "@/lib/i18n/context";
import { usePathname, useSearchParams } from "next/navigation";
import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";

interface HeaderProps {
  categories?: ALL_CATEGORIES_QUERYResult;
}

export function Header({ categories = [] }: HeaderProps) {
  const { openCart } = useCartActions();
  const { openChat } = useChatActions();
  const isChatOpen = useIsChatOpen();
  const totalItems = useTotalItems();
  const { isSeller, isApproved } = useSellerStatus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useTranslation();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile hamburger */}
          <button
            type="button"
            className="rounded p-2 text-zinc-500 hover:text-zinc-900 lg:hidden dark:text-zinc-400 dark:hover:text-zinc-100"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Open menu</span>
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-sm font-light uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100">
              Samki
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 lg:flex">
            <Link
              href="/"
              className={`text-xs uppercase tracking-wide transition-colors ${
                pathname === "/"
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {t("common.home")}
            </Link>
            <Link
              href="/products"
              className={`text-xs uppercase tracking-wide transition-colors ${
                pathname.startsWith("/products")
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {t("common.shop")}
            </Link>
            {categories.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-0.5 text-xs uppercase tracking-wide text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    {t("categories.title")}
                    <ChevronDown className="h-3 w-3" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {categories.map((cat) => (
                    <DropdownMenuItem key={cat._id} asChild>
                      <Link href={`/products?category=${cat.slug}`}>
                        {cat.title}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>

          {/* Search (desktop) */}
          <div className="hidden flex-1 justify-center lg:flex">
            <Suspense>
              <SearchBar />
            </Suspense>
          </div>

          {/* Action icons */}
          <div className="ml-auto flex items-center gap-1">
            <LanguageToggle />
            <CurrencyToggle />

            {/* Chat */}
            {!isChatOpen && (
              <Button
                onClick={openChat}
                variant="ghost"
                size="icon"
                className="hidden text-zinc-500 hover:text-zinc-900 sm:inline-flex dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span className="sr-only">{t("common.help")}</span>
              </Button>
            )}

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              onClick={openCart}
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-[9px] font-medium text-white dark:bg-emerald-500">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
              <span className="sr-only">{t("common.cart")} ({totalItems})</span>
            </Button>

            {/* User */}
            <SignedIn>
              <UserButton
                afterSwitchSessionUrl="/"
                appearance={{ elements: { avatarBox: "h-7 w-7" } }}
              >
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="My Orders"
                    labelIcon={<Package className="h-4 w-4" />}
                    href="/orders"
                  />
                </UserButton.MenuItems>
              </UserButton>
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
                  <User className="h-4.5 w-4.5" />
                  <span className="sr-only">{t("common.signIn")}</span>
                </Button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>

        {/* Desktop secondary links */}
        <div className="hidden border-t border-zinc-100 lg:block dark:border-zinc-800/50">
          <div className="mx-auto flex h-9 max-w-7xl items-center gap-5 px-4 sm:px-6 lg:px-8">
            <SignedIn>
              <Link
                href="/orders"
                className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
              >
                <Package className="h-3 w-3" />
                {t("common.myOrders")}
              </Link>
              {isSeller && isApproved ? (
                <Link
                  href="/admin"
                  className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
                >
                  <LayoutDashboard className="h-3 w-3" />
                  {t("common.sellerDashboard")}
                </Link>
              ) : (
                <Link
                  href="/become-seller"
                  className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
                >
                  <Store className="h-3 w-3" />
                  {t("common.becomeSeller")}
                </Link>
              )}
            </SignedIn>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        isSeller={isSeller}
        isApproved={isApproved}
        onOpenChat={openChat}
        categories={categories}
      />
    </>
  );
}

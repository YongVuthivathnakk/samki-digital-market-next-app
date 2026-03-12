"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Leaf,
  Menu,
  Package,
  ShoppingBag,
  Sparkles,
  Store,
  LayoutDashboard,
  User,
} from "lucide-react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { useCartActions, useTotalItems } from "@/lib/store/cart-store-provider";
import { useChatActions, useIsChatOpen } from "@/lib/store/chat-store-provider";
import { useSellerStatus } from "@/lib/hooks/useSellerStatus";
import { SearchBar } from "./SearchBar";
import { MobileMenu } from "./MobileMenu";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/?q=" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const { openCart } = useCartActions();
  const { openChat } = useChatActions();
  const isChatOpen = useIsChatOpen();
  const totalItems = useTotalItems();
  const { isSeller, isApproved } = useSellerStatus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/90 backdrop-blur-md dark:border-emerald-900/50 dark:bg-zinc-950/90">
        {/* Primary Nav */}
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile hamburger */}
          <button
            type="button"
            className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-800"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Open menu</span>
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600">
              <Leaf className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              Samki
            </span>
          </Link>

          {/* Search (desktop) */}
          <div className="hidden flex-1 justify-center lg:flex">
            <SearchBar />
          </div>

          {/* Action icons */}
          <div className="ml-auto flex items-center gap-1.5">
            {/* AI Button */}
            {!isChatOpen && (
              <Button
                onClick={openChat}
                size="sm"
                className="hidden gap-1.5 bg-linear-to-r from-emerald-500 to-teal-500 text-white shadow-sm transition-all hover:from-emerald-600 hover:to-teal-600 sm:inline-flex"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span className="text-xs font-medium">Ask AI</span>
              </Button>
            )}

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={openCart}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
              <span className="sr-only">Open cart ({totalItems} items)</span>
            </Button>

            {/* User */}
            <SignedIn>
              <UserButton
                afterSwitchSessionUrl="/"
                appearance={{ elements: { avatarBox: "h-8 w-8" } }}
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
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Sign in</span>
                </Button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>

        {/* Secondary Nav (desktop) */}
        <nav className="hidden border-t border-zinc-100/80 lg:block dark:border-zinc-800/40">
          <div className="mx-auto flex h-10 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[13px] transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 ${
                  (link.href === "/" && pathname === "/") ||
                  (link.href === "/?q=" && pathname === "/" && typeof window !== "undefined" && window.location.search.includes("q="))
                    ? "font-medium text-emerald-600 dark:text-emerald-400"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="ml-auto flex items-center gap-4">
              <SignedIn>
                <Link
                  href="/orders"
                  className="flex items-center gap-1.5 text-[13px] text-zinc-500 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400"
                >
                  <Package className="h-3.5 w-3.5" />
                  Orders
                </Link>
                {isSeller && isApproved ? (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 text-[13px] font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    Seller Dashboard
                  </Link>
                ) : (
                  <Link
                    href="/become-seller"
                    className="flex items-center gap-1.5 text-[13px] text-zinc-500 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400"
                  >
                    <Store className="h-3.5 w-3.5" />
                    Become a Seller
                  </Link>
                )}
              </SignedIn>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        isSeller={isSeller}
        isApproved={isApproved}
        onOpenChat={openChat}
      />
    </>
  );
}

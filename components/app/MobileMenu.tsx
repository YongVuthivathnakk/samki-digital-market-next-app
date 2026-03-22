"use client";

import Link from "next/link";
import { X, Package, Store, LayoutDashboard, Sparkles } from "lucide-react";
import { SignedIn, SignedOut, SignInButton } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "./SearchBar";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/?q=" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isSeller: boolean;
  isApproved: boolean;
  onOpenChat: () => void;
}

export function MobileMenu({
  isOpen,
  onClose,
  isSeller,
  isApproved,
  onOpenChat,
}: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer */}
      <div className="absolute inset-y-0 left-0 w-[300px] bg-white shadow-2xl dark:bg-zinc-900 animate-in slide-in-from-left duration-300">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
          <Link href="/" onClick={onClose} className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
            Samki
          </Link>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search */}
        <div className="border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
          <SearchBar />
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-5 py-4">
          <div className="space-y-1">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">Navigate</p>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-600 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-400 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="my-4 border-t border-zinc-100 dark:border-zinc-800" />

          <div className="space-y-1">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">Account</p>
            <SignedIn>
              <Link href="/orders" onClick={onClose} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400">
                <Package className="h-4 w-4" />
                My Orders
              </Link>
              {isSeller && isApproved ? (
                <Link href="/admin" onClick={onClose} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400">
                  <LayoutDashboard className="h-4 w-4" />
                  Seller Dashboard
                </Link>
              ) : (
                <Link href="/become-seller" onClick={onClose} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400">
                  <Store className="h-4 w-4" />
                  Become a Seller
                </Link>
              )}
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <button type="button" className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700 dark:text-zinc-300 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400">
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>
          </div>

          <div className="my-4 border-t border-zinc-100 dark:border-zinc-800" />

          <button
            type="button"
            onClick={() => { onOpenChat(); onClose(); }}
            className="flex w-full items-center gap-3 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 px-3 py-2.5 text-sm font-medium text-white shadow-sm"
          >
            <Sparkles className="h-4 w-4" />
            AI Shopping Assistant
          </button>
        </nav>
      </div>
    </div>
  );
}

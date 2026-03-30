"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Store,
  Menu,
  X,
  ExternalLink,
  Loader2,
  Clock,
  AlertTriangle,
  BarChart3,
  CreditCard,
} from "lucide-react";
import { Providers } from "@/components/providers/Providers";
import { ClerkProvider } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSellerStatus } from "@/lib/hooks/useSellerStatus";
import { SellerProvider } from "@/lib/hooks/useSellerContext";
import { LanguageToggle } from "@/components/app/LanguageToggle";
import { useTranslation, LanguageProvider } from "@/lib/i18n/context";

const navItems = [
  {
    key: "admin.nav.dashboard" as const,
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    key: "admin.nav.analytics" as const,
    href: "/admin/analytics",
    icon: BarChart3,
  },
  {
    key: "admin.nav.myProducts" as const,
    href: "/admin/inventory",
    icon: Package,
  },
  {
    key: "admin.nav.orders" as const,
    href: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    key: "admin.nav.payouts" as const,
    href: "/admin/payouts",
    icon: CreditCard,
  },
  {
    key: "admin.nav.storeProfile" as const,
    href: "/admin/store",
    icon: Store,
  },
];

function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isSeller, isApproved, isLoading, sellerId, sellerName, error } = useSellerStatus();
  const { t } = useTranslation();

  // Loading state
  if (isLoading) {
    return (
      <Providers>
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
          <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-emerald-600" />
            <p className="mt-4 text-sm text-zinc-500">{t("admin.layout.loading")}</p>
          </div>
        </div>
      </Providers>
    );
  }

  // Connection error — show helpful debug info
  if (error) {
    return (
      <Providers>
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
          <div className="mx-auto max-w-md rounded-xl border border-red-200 bg-white p-8 text-center dark:border-red-800 dark:bg-zinc-900">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/50">
              <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.layout.connectionError")}
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              {t("admin.layout.connectionErrorDesc")}
            </p>
            <p className="mt-3 rounded-md bg-zinc-100 px-3 py-2 font-mono text-xs text-red-600 dark:bg-zinc-800 dark:text-red-400">
              {error}
            </p>
            <div className="mt-6 flex gap-3 justify-center">
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
              >
                {t("admin.layout.retry")}
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/")}
              >
                {t("admin.layout.backToStore")}
              </Button>
            </div>
          </div>
        </div>
      </Providers>
    );
  }

  // Not a seller — redirect to become-seller
  if (!isSeller) {
    return (
      <Providers>
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
          <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.layout.sellerRequired")}
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              {t("admin.layout.sellerRequiredDesc")}
            </p>
            <Button
              onClick={() => router.push("/become-seller")}
              className="mt-6"
            >
              {t("admin.layout.becomeSeller")}
            </Button>
          </div>
        </div>
      </Providers>
    );
  }

  // Seller but not approved — show pending message
  if (!isApproved) {
    return (
      <Providers>
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
          <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/50">
              <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.layout.approvalPending")}
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              {t("admin.layout.approvalPendingDesc")}
            </p>
            <Button
              variant="outline"
              onClick={() => router.push("/")}
              className="mt-6"
            >
              {t("admin.layout.backToStore")}
            </Button>
          </div>
        </div>
      </Providers>
    );
  }

  return (
    <Providers>
      <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
        {/* Mobile Header */}
        <div className="fixed left-0 right-0 top-0 z-50 flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4 dark:border-zinc-800 dark:bg-zinc-900 lg:hidden">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 dark:bg-emerald-600">
              <span className="text-xs font-bold text-white">S</span>
            </div>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {t("admin.nav.dashboard")}
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Mobile Overlay */}
        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close sidebar"
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={cn(
            "fixed left-0 top-0 z-50 h-screen w-60 border-r border-zinc-200 bg-white transition-transform dark:border-zinc-800 dark:bg-zinc-900",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
            "lg:translate-x-0",
          )}
        >
          <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-14 items-center border-b border-zinc-200 px-5 dark:border-zinc-800">
              <Link
                href="/admin"
                className="flex items-center gap-2"
                onClick={() => setSidebarOpen(false)}
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 dark:bg-emerald-600">
                  <span className="text-xs font-bold text-white">S</span>
                </div>
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {t("admin.nav.dashboard")}
                </span>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-0.5 px-3 py-3">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-emerald-50 font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>

            {/* Footer */}
            <div className="space-y-2 border-t border-zinc-200 px-3 py-3 dark:border-zinc-800">
              <div className="flex items-center justify-between px-3 py-1">
                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                  {t("admin.layout.language")}
                </span>
                <LanguageToggle />
              </div>
              <Link
                href="/studio"
                target="_blank"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                {t("admin.layout.openStudio")}
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/"
                onClick={() => setSidebarOpen(false)}
                className="block px-3 text-sm text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300"
              >
                ← {t("admin.layout.backToStore")}
              </Link>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 pt-14 lg:ml-60 lg:pt-0">
          <div className="p-4 lg:p-8">
            <SellerProvider sellerId={sellerId!} sellerName={sellerName}>
              {children}
            </SellerProvider>
          </div>
        </main>
      </div>
    </Providers>
  );
}

function AdminLayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <LanguageProvider>
        <AdminLayout>{children}</AdminLayout>
      </LanguageProvider>
    </ClerkProvider>
  );
}

export default AdminLayoutWrapper;

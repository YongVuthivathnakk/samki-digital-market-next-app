"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Menu,
  X,
  ExternalLink,
  Loader2,
  Clock,
} from "lucide-react";
import { Providers } from "@/components/providers/Providers";
import { ClerkProvider } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSellerStatus } from "@/lib/hooks/useSellerStatus";
import { SellerProvider } from "@/lib/hooks/useSellerContext";

const navItems = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "My Products",
    href: "/admin/inventory",
    icon: Package,
  },
  {
    label: "Orders",
    href: "/admin/orders",
    icon: ShoppingCart,
  },
];

function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isSeller, isApproved, isLoading, sellerId } = useSellerStatus();

  // Loading state
  if (isLoading) {
    return (
      <Providers>
        <div className="flex min-h-screen items-center justify-center bg-emerald-50 dark:bg-zinc-950">
          <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-emerald-600" />
            <p className="mt-4 text-sm text-zinc-500">Loading dashboard...</p>
          </div>
        </div>
      </Providers>
    );
  }

  // Not a seller — redirect to become-seller
  if (!isSeller) {
    return (
      <Providers>
        <div className="flex min-h-screen items-center justify-center bg-emerald-50 dark:bg-zinc-950">
          <div className="mx-auto max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              Seller Access Required
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              You need to register as a seller to access the dashboard.
            </p>
            <Button
              onClick={() => router.push("/become-seller")}
              className="mt-6 bg-emerald-600 hover:bg-emerald-700"
            >
              Become a Seller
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
        <div className="flex min-h-screen items-center justify-center bg-emerald-50 dark:bg-zinc-950">
          <div className="mx-auto max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/50">
              <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-zinc-900 dark:text-zinc-100">
              Approval Pending
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Your seller application is being reviewed. You&apos;ll get access
              to the dashboard once approved. This usually takes 1-2 business
              days.
            </p>
            <Button
              variant="outline"
              onClick={() => router.push("/")}
              className="mt-6"
            >
              Back to Store
            </Button>
          </div>
        </div>
      </Providers>
    );
  }

  return (
    <Providers>
      <div className="flex min-h-screen bg-emerald-50 dark:bg-zinc-950">
        {/* Mobile Header */}
        <div className="fixed left-0 right-0 top-0 z-50 flex h-14 items-center justify-between border-b border-emerald-200 bg-white px-4 dark:border-emerald-900 dark:bg-zinc-900 lg:hidden">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 dark:bg-emerald-500">
              <span className="text-sm font-bold text-white">
                S
              </span>
            </div>
            <span className="text-lg font-semibold text-emerald-800 dark:text-emerald-300">
              Seller Dashboard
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
            "fixed left-0 top-0 z-50 h-screen w-64 border-r border-emerald-200 bg-white transition-transform dark:border-emerald-900 dark:bg-zinc-900",
            // Mobile: slide in/out
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
            // Desktop: always visible
            "lg:translate-x-0",
          )}
        >
          <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-16 items-center border-b border-emerald-200 px-6 dark:border-emerald-900">
              <Link
                href="/admin"
                className="flex items-center gap-2"
                onClick={() => setSidebarOpen(false)}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 dark:bg-emerald-500">
                  <span className="text-sm font-bold text-white">
                    S
                  </span>
                </div>
                <span className="text-lg font-semibold text-emerald-800 dark:text-emerald-300">
                  Seller Dashboard
                </span>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-4">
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
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-100"
                        : "text-zinc-600 hover:bg-emerald-50 hover:text-emerald-900 dark:text-zinc-400 dark:hover:bg-emerald-900/20 dark:hover:text-emerald-100",
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Footer */}
            <div className="space-y-3 border-t border-emerald-200 px-3 py-4 dark:border-emerald-900">
              <Link
                href="/studio"
                target="_blank"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center justify-between gap-2 rounded-lg bg-emerald-100 px-3 py-2 text-sm font-medium text-emerald-900 transition-colors hover:bg-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-100 dark:hover:bg-emerald-900/50"
              >
                Open Studio
                <ExternalLink className="h-4 w-4" />
              </Link>
              <Link
                href="/"
                onClick={() => setSidebarOpen(false)}
                className="block px-3 text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
              >
                ← Back to Store
              </Link>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 pt-14 lg:ml-64 lg:pt-0">
          <div className="p-4 lg:p-8">
            <SellerProvider sellerId={sellerId!}>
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
      <AdminLayout>{children}</AdminLayout>
    </ClerkProvider>
  );
}

export default AdminLayoutWrapper;

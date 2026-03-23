"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/i18n/context";

export function Footer() {
  const { t } = useTranslation();

  const footerLinks = {
    shop: [
      { label: t("common.allProducts"), href: "/products" },
      { label: "Cleansers", href: "/products?category=cleansers" },
      { label: "Moisturizers", href: "/products?category=moisturizers" },
      { label: "Serums", href: "/products?category=serums" },
    ],
    account: [
      { label: t("common.myOrders"), href: "/orders" },
      { label: t("common.becomeSeller"), href: "/become-seller" },
      { label: t("common.sellerDashboard"), href: "/admin" },
    ],
    company: [
      { label: t("footer.aboutUs"), href: "/#about" },
      { label: t("footer.contact"), href: "/#contact" },
      { label: t("footer.privacy"), href: "#" },
      { label: t("footer.terms"), href: "#" },
    ],
  };

  return (
    <footer
      id="contact"
      className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-lg font-light uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100"
            >
              SAMKI
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400 dark:text-zinc-500">
              {t("footer.brand")}
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              {t("footer.shopHeading")}
            </h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              {t("footer.accountHeading")}
            </h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.account.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              {t("footer.companyHeading")}
            </h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-100 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-zinc-400 dark:text-zinc-500" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}

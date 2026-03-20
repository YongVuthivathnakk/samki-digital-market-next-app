'use client';

import Link from 'next/link';
import { Leaf } from 'lucide-react';

const footerLinks = {
  shop: [
    { label: 'All Products', href: '/' },
    { label: 'Cleansers', href: '/?category=cleansers' },
    { label: 'Moisturizers', href: '/?category=moisturizers' },
    { label: 'Serums', href: '/?category=serums' },
    { label: 'Sunscreens', href: '/?category=sunscreens' },
    { label: 'Toners', href: '/?category=toners' },
    { label: 'Masks', href: '/?category=masks' },
  ],
  customer: [
    { label: 'My Orders', href: '/orders' },
    { label: 'Become a Seller', href: '/become-seller' },
    { label: 'Seller Dashboard', href: '/admin' },
  ],
  company: [
    { label: 'About Us', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-zinc-200 bg-white dark:bg-zinc-900 dark:bg-blackdark:border-zinc-800 dark:bg-zinc-950">
      {/* Newsletter */}
      <div className="border-b border-zinc-100 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100dark:text-zinc-100">
                Stay in the glow
              </h3>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Get skincare tips and exclusive deals delivered to your inbox.
              </p>
            </div>
            <form className="flex w-full max-w-sm gap-2" action="#">
              <input
                type="email"
                placeholder="Enter your email"
                className="h-10 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-4 text-sm outline-none placeholder:text-zinc-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:placeholder:text-zinc-500 dark:focus:border-emerald-500"
              />
              <button
                type="submit"
                className="h-10 rounded-lg bg-emerald-600 dark:bg-emerald-700 px-5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:bg-emerald-700"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 dark:bg-emerald-700">
                <Leaf className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100dark:text-zinc-100">Samki</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Your trusted marketplace for premium skincare products from verified sellers around the world.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100dark:text-zinc-100">Shop</h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-zinc-500 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100dark:text-zinc-100">Account</h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.customer.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-zinc-500 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100dark:text-zinc-100">Company</h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-zinc-500 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-zinc-100 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-zinc-400 dark:text-zinc-500">
            &copy; {new Date().getFullYear()} Samki Digital Market. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

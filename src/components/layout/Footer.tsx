'use client';

import Link from 'next/link';
import {
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
} from 'lucide-react';
import { useState } from 'react';
import FadeIn from '../ui/FadeIn';

const footerLinks = {
  marketplace: [
    { name: 'Browse Products', href: '/marketplace' },
    { name: 'New Arrivals', href: '/marketplace?sort=newest' },
    { name: 'Best Sellers', href: '/marketplace?sort=best-sellers' },
    { name: 'Organic Collection', href: '/marketplace?filter=organic' },
    { name: 'Gift Sets', href: '/marketplace?category=gift-sets' },
  ],
  sellers: [
    { name: 'Start Selling', href: '/register/seller' },
    { name: 'Seller Dashboard', href: '/seller-dashboard' },
    { name: 'Seller Guidelines', href: '/seller-guidelines' },
    { name: 'Success Stories', href: '/success-stories' },
    { name: 'Seller Resources', href: '/resources' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press Kit', href: '/press' },
    { name: 'Contact Us', href: '/contact' },
  ],
  support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Shipping Info', href: '/shipping' },
    { name: 'Returns & Refunds', href: '/returns' },
    { name: 'Track Order', href: '/track-order' },
    { name: 'FAQs', href: '/faq' },
  ],
};

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) return;

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);

    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer>
      {/* Newsletter */}
      <div className="bg-sage-green/6 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <FadeIn className="mx-auto max-w-md text-center">
            <p className="mb-1 text-xs font-medium uppercase tracking-widest text-sage-green">
              Stay in the loop
            </p>
            <h3 className="text-lg font-semibold text-forest-charcoal">
              Get skincare tips &amp; deals
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Join 25,000+ beauty enthusiasts. No spam, ever.
            </p>

            {subscribed ? (
              <p className="mt-5 text-sm font-medium text-sage-green">
                You&apos;re subscribed! Check your inbox.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex flex-col gap-2"
              >
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="Enter your email"
                    required
                    disabled={loading}
                    className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm text-forest-charcoal outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-sage-green focus:ring-2 focus:ring-sage-green/20 disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-lift inline-flex items-center gap-1.5 rounded-md bg-sage-green px-5 py-2.5 text-sm font-medium text-white hover:bg-sage-dark disabled:opacity-60 disabled:hover:bg-sage-green disabled:translate-y-0 disabled:shadow-none"
                  >
                    {loading ? (
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      <>
                        Subscribe
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
                {error && (
                  <p className="text-xs text-red-500">{error}</p>
                )}
              </form>
            )}
          </FadeIn>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-forest-charcoal">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <Link href="/" className="mb-5 inline-flex items-center gap-2">
                <img
                  src="/images/logo/samki_logo.png"
                  alt="Samki Digital Market"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span className="text-base font-semibold text-white">
                  Samki Digital Market
                </span>
              </Link>
              <p className="mb-5 max-w-xs text-sm leading-relaxed text-white/40">
                The premier marketplace for premium skincare brands and
                conscious beauty seekers.
              </p>

              <div className="mb-5 space-y-2.5">
                <a
                  href="mailto:hello@samkimarket.com"
                  className="flex items-center gap-2 text-sm text-white/40 transition-colors hover:text-white/70"
                >
                  <Mail className="h-3.5 w-3.5" />
                  hello@samkimarket.com
                </a>
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-2 text-sm text-white/40 transition-colors hover:text-white/70"
                >
                  <Phone className="h-3.5 w-3.5" />
                  +1 (234) 567-890
                </a>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <MapPin className="h-3.5 w-3.5" />
                  San Francisco, CA
                </div>
              </div>

              <div className="flex gap-2">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      aria-label={s.name}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-white/40 transition-all duration-300 hover:border-sage-green/30 hover:text-sage-light hover:-translate-y-0.5 hover:shadow-sm hover:shadow-sage-green/10"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
              {(
                Object.entries(footerLinks) as [
                  string,
                  { name: string; href: string }[],
                ][]
              ).map(([category, links]) => (
                <div key={category}>
                  <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/60">
                    {category === 'marketplace'
                      ? 'Marketplace'
                      : category === 'sellers'
                        ? 'For Sellers'
                        : category.charAt(0).toUpperCase() + category.slice(1)}
                  </h4>
                  <ul className="space-y-2.5">
                    {links.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-sm text-white/35 transition-all duration-200 hover:translate-x-0.5 hover:text-white/70"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6">
            <span className="text-xs text-white/25">
              &copy; {new Date().getFullYear()} Samki Digital Market. All
              rights reserved.
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs text-white/25">
              <Link
                href="/privacy"
                className="transition-colors hover:text-white/50"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="transition-colors hover:text-white/50"
              >
                Terms
              </Link>
              <Link
                href="/cookies"
                className="transition-colors hover:text-white/50"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
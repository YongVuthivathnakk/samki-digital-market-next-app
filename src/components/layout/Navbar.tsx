'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, ShoppingBag, Search, ChevronDown } from 'lucide-react';
import { useCart } from '../providers/CartProvider';
import { CATEGORIES } from '../../lib/constants';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/marketplace' },
  { name: 'For Sellers', href: '/seller-dashboard' },
  { name: 'About', href: '/about' },
];

/** Display-friendly category names for the navbar dropdown */
const NAV_CATEGORIES = CATEGORIES.map((cat) => {
  const displayMap: Record<string, string> = {
    Cleanser: 'Cleansers',
    Toner: 'Toners',
    Serum: 'Serums',
    Moisturizer: 'Moisturizers',
    Sunscreen: 'Sunscreens',
    Mask: 'Face Masks',
    'Eye Care': 'Eye Care',
    Treatment: 'Treatments',
    'Body Care': 'Body Care',
  };
  return { display: displayMap[cat] || cat, value: cat.toLowerCase() };
});

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setCatOpen(false);
  }, [pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/marketplace?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? 'bg-white/95 shadow-sm backdrop-blur-md' : 'bg-white'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo/samki_logo.png"
              alt="Samki Digital Market"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover"
              priority
            />
            <span className="hidden text-base font-semibold text-forest-charcoal sm:block">
              Samki Digital Market
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`link-underline rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-sage-green'
                    : 'text-gray-500 hover:text-forest-charcoal'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Categories dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <button
                aria-expanded={catOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  catOpen ? 'text-forest-charcoal' : 'text-gray-500 hover:text-forest-charcoal'
                }`}
              >
                Categories
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`} />
              </button>
              {catOpen && (
                <div className="absolute left-0 top-full pt-1">
                  <div role="menu" className="w-48 origin-top animate-fade-in-down rounded-md border border-gray-100 bg-white py-1 shadow-lg">
                    {NAV_CATEGORIES.map(({ display, value }) => (
                      <Link
                        key={value}
                        href={`/marketplace?category=${value}`}
                        className="block px-4 py-2 text-sm text-gray-600 transition-colors duration-150 hover:bg-gray-50 hover:text-forest-charcoal"
                      >
                        {display}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <form onSubmit={handleSearch} className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                aria-label="Search products"
                className="w-44 rounded-md border border-gray-200 bg-gray-50/80 py-1.5 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 transition-all duration-300 focus:w-56 focus:border-sage-green focus:bg-white focus:outline-none focus:ring-1 focus:ring-sage-green/30"
              />
            </form>

            {/* Cart */}
            <Link
              href="/marketplace/cart"
              className="relative rounded-md p-2 text-gray-500 transition-colors hover:text-forest-charcoal"
              aria-label={`Cart (${totalItems})`}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="pop-in absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sage-green px-1 text-[10px] font-semibold text-white">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            {/* Sign In */}
            <Link
              href="/login"
              className="btn-lift hidden rounded-md bg-sage-green px-4 py-1.5 text-sm font-medium text-white hover:bg-sage-dark sm:block"
            >
              Sign in
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-md p-2 text-gray-500 hover:text-forest-charcoal lg:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Thin accent line */}
        <div className="h-px bg-gray-100" />
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-40 bg-black/30 lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
          <div
            className="fixed left-0 right-0 top-[65px] z-40 border-b border-gray-100 bg-white lg:hidden"
            style={{ animation: 'fade-in-down 0.3s cubic-bezier(0.16, 1, 0.3, 1) both' }}
          >
            <div className="mx-auto max-w-7xl px-4 py-4">
              {/* Mobile search */}
              <form onSubmit={handleSearch} className="mb-4 md:hidden">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full rounded-md border border-gray-200 bg-gray-50 py-2.5 pl-9 pr-3 text-sm focus:border-gray-300 focus:bg-white focus:outline-none"
                  />
                </div>
              </form>

              <div className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                      pathname === link.href
                        ? 'bg-gray-50 text-forest-charcoal'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link href="/login" className="block rounded-md px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 sm:hidden">
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
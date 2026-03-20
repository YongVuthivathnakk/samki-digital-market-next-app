'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, ShoppingBag, Search, ChevronDown, Leaf } from 'lucide-react';
import { useCart } from '../providers/CartProvider';
import { CATEGORIES } from '../../lib/constants';
import { ThemeToggle } from '../ui/ThemeToggle';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop-page' },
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
        router.push(`/shop-page?q=${encodeURIComponent(searchQuery.trim())}`);
        setSearchQuery('');
      }
    };

  return (
    <>
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 border-b border-emerald-100 dark:border-emerald-900/50 ${
          scrolled ? 'bg-white dark:bg-zinc-90090 shadow-sm backdrop-blur-md dark:bg-zinc-950/90' : 'bg-white dark:bg-zinc-900dark:bg-zinc-950'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600">
              <Leaf className="h-4 w-4 text-white" />
            </div>
            <span className="hidden text-lg font-bold text-zinc-900 dark:text-zinc-100dark:text-zinc-100 sm:block">
              Samki
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400'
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
                  catOpen ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400'
                }`}
              >
                Categories
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`} />
              </button>
              {catOpen && (
                <div className="absolute left-0 top-full pt-1">
                  <div role="menu" className="w-48 origin-top animate-fade-in-down rounded-md border border-zinc-200 bg-white dark:bg-zinc-900py-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                    {NAV_CATEGORIES.map(({ display, value }) => (
                      <Link
                        key={value}
                        href={`/shop-page?category=${value}`}
                        className="block px-4 py-2 text-sm text-zinc-600 transition-colors duration-150 hover:bg-zinc-100 hover:text-emerald-600 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-emerald-400"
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
           <div className="flex items-center gap-1.5">
             {/* Search */}
             <form onSubmit={handleSearch} className="relative hidden md:block">
               <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
               <input
                 type="text"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 placeholder="Search..."
                 aria-label="Search products"
                 className="w-44 rounded-md border border-zinc-200 bg-zinc-50/80 py-1.5 pl-9 pr-3 text-sm text-zinc-900 dark:text-zinc-100placeholder:text-zinc-400 transition-all duration-300 focus:w-56 focus:border-emerald-400 focus:bg-white dark:bg-zinc-900focus:outline-none focus:ring-1 focus:ring-emerald-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:placeholder:text-zinc-500 dark:focus:border-emerald-500"
               />
             </form>

             {/* Theme Toggle */}
             <ThemeToggle />

             {/* Cart */}
             <Link
               href="/add-to-cart"
               className="relative rounded-lg p-2 text-zinc-600 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400"
               aria-label={`Cart (${totalItems})`}
             >
               <ShoppingBag className="h-5 w-5" />
               {totalItems > 0 && (
                 <span className="pop-in absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">
                   {totalItems > 99 ? '99+' : totalItems}
                 </span>
               )}
             </Link>

            {/* Sign In */}
            <Link
              href="/login"
              className="hidden rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 sm:block"
            >
              Sign in
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-800"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Thin accent line */}
        <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-40 bg-black/30 lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
          <div
            className="fixed left-0 right-0 top-[65px] z-40 border-b border-zinc-100 bg-white dark:bg-zinc-900lg:hidden dark:border-zinc-800 dark:bg-zinc-950"
            style={{ animation: 'fade-in-down 0.3s cubic-bezier(0.16, 1, 0.3, 1) both' }}
          >
            <div className="mx-auto max-w-7xl px-4 py-4">
              {/* Mobile search */}
              <form onSubmit={handleSearch} className="mb-4 md:hidden">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full rounded-md border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-3 text-sm text-zinc-900 dark:text-zinc-100placeholder:text-zinc-400 focus:border-zinc-300 focus:bg-white dark:bg-zinc-900focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500"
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
                        ? 'bg-zinc-100 text-emerald-600 dark:bg-zinc-800 dark:text-emerald-400'
                        : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link href="/login" className="block rounded-md px-3 py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 sm:hidden">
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
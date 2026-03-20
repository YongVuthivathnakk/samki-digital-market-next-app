import type { Metadata } from 'next';
import Navbar from '../landing-page/components/layout/Navbar';
import Footer from '../landing-page/components/layout/Footer';
import BackToTop from '../landing-page/components/ui/BackToTop';

export const metadata: Metadata = {
  title: 'Shop Skincare - Samki Digital Market',
  description: 'Browse our curated collection of premium skincare products from trusted sellers.',
  openGraph: {
    title: 'Shop Skincare - Samki Digital Market',
    description: 'Browse our curated collection of premium skincare products.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Samki Digital Market',
  },
};

export default function MarketplaceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="min-h-screen">{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}

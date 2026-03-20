import type { Metadata } from 'next';
import Navbar from '../landing-page/components/layout/Navbar';
import Footer from '../landing-page/components/layout/Footer';
import BackToTop from '../landing-page/components/ui/BackToTop';

export const metadata: Metadata = {
  title: 'Shopping Cart - Samki Digital Market',
  description: 'Review and manage your shopping cart items.',
};

export default function CartLayout({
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

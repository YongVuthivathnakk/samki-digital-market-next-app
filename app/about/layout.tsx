import type { Metadata } from 'next';
import Navbar from '../landing-page/components/layout/Navbar';
import Footer from '../landing-page/components/layout/Footer';
import BackToTop from '../landing-page/components/ui/BackToTop';

export const metadata: Metadata = {
  title: 'About Samki Digital Market - Premium Skincare Marketplace',
  description: 'Learn about Samki Digital Market and our mission to connect conscious shoppers with trusted skincare brands.',
  openGraph: {
    title: 'About Samki Digital Market',
    description: 'Learn about our mission to create a thoughtful skincare marketplace.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Samki Digital Market',
  },
};

export default function AboutLayout({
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

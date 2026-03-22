import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackToTop from './components/ui/BackToTop';
import { CartProvider } from './components/providers/CartProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Samki Digital Market - Premium Skincare Marketplace',
  description: 'Samki Digital Market — the platform for premium skincare brands and conscious beauty seekers.',
  openGraph: {
    title: 'Samki Digital Market - Premium Skincare Marketplace',
    description: 'The elegant platform for skincare brands to launch, showcase, and thrive.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Samki Digital Market',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Samki Digital Market - Premium Skincare Marketplace',
    description: 'The elegant platform for skincare brands to launch, showcase, and thrive.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100`}>
        <CartProvider>
          {/* Skip-to-content for keyboard/screen-reader users */}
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
        </CartProvider>
      </body>
    </html>
  );
}
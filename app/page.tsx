import Link from "next/link";
import Navbar from "./landing-page/components/layout/Navbar";
import Footer from "./landing-page/components/layout/Footer";
import BackToTop from "./landing-page/components/ui/BackToTop";
import HeroSection from "./landing-page/components/landing/HeroSection";
import TrustedBrands from "./landing-page/components/landing/TrustedBrands";
import ValueProposition from "./landing-page/components/landing/ValueProposition";
import FeaturedProductsShowcase from "./landing-page/components/landing/FeaturedProductsShowcase";
import HowItWorks from "./landing-page/components/landing/HowItWorks";
import Testimonials from "./landing-page/components/landing/Testimonials";
import FinalCTA from "./landing-page/components/landing/FinalCTA";

const navLinks = [
  { href: "/marketplace", label: "Marketplace" },
  { href: "/add-to-cart", label: "Cart" },
  { href: "/about", label: "About" },
];

export default function Home() {
  return (
    <div className="bg-cream-white text-forest-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-sage-green focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="min-h-screen overflow-hidden">
        <HeroSection />
        <TrustedBrands />
        <ValueProposition />
        <FeaturedProductsShowcase />
        <HowItWorks />
        <Testimonials />
        <FinalCTA />

        <section className="bg-white/80 dark:bg-zinc-900/60 border-t border-emerald-50 dark:border-zinc-800">
           <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
             <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
               <div>
                 <p className="text-sm uppercase tracking-[0.2em] text-sage-dark dark:text-sage-light">Navigation</p>
                 <h2 className="mt-2 text-2xl font-semibold text-forest-charcoal dark:text-zinc-100">Jump to key experiences</h2>
                 <p className="mt-2 text-sm text-forest-charcoal/70 dark:text-zinc-400">
                   Quick links to every major flow so you can explore the app end-to-end.
                 </p>
               </div>
             </div>
             <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
               {navLinks.map((link) => (
                 <Link
                   key={link.href}
                   href={link.href}
                   className="card-lift group flex items-center justify-between rounded-xl border border-sage-light/60 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 text-forest-charcoal dark:text-zinc-100 shadow-sm hover:border-sage-green dark:hover:border-sage-light focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-green dark:focus-visible:ring-sage-light"
                 >
                   <span className="font-medium">{link.label}</span>
                   <span className="text-sm text-sage-dark dark:text-sage-light group-hover:text-forest-charcoal dark:group-hover:text-zinc-100">→</span>
                 </Link>
               ))}
             </div>
           </div>
         </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

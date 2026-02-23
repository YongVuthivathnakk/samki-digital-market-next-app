// src/app/(marketing)/page.tsx
import HeroSection from '../../components/landing/HeroSection';
import TrustedBrands from '../../components/landing/TrustedBrands';
import ValueProposition from '../../components/landing/ValueProposition';
import FeaturedProductsShowcase from '../../components/landing/FeaturedProductsShowcase';
import HowItWorks from '../../components/landing/HowItWorks';
import Testimonials from '../../components/landing/Testimonials';
import FinalCTA from '../../components/landing/FinalCTA';

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <TrustedBrands />
      <ValueProposition />
      <FeaturedProductsShowcase />
      <HowItWorks />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}
import { ArrowRight, Check, Leaf } from 'lucide-react';
import Link from 'next/link';
import FadeIn from '../ui/FadeIn';

const benefits = [
  'No credit card required',
  'Free plan available',
  'Set up in under 5 minutes',
];

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-forest-charcoal py-24">
      {/* Botanical texture on dark bg */}
      <div
        className="pointer-events-none absolute inset-0 opacity-4"
        style={{ backgroundImage: 'url(/images/backgrounds/botanical-pattern.png)', backgroundSize: '500px', backgroundRepeat: 'repeat', filter: 'invert(1)' }}
      />
      {/* Subtle decorative rings — slowly rotating */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 animate-spin-slow rounded-full border border-sage-green/8" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 animate-spin-slow rounded-full border border-sage-green/5" style={{ animationDirection: 'reverse' }} />
      {/* Radial glow accent */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-sage-green/6 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Copy */}
          <FadeIn direction="left" duration={700}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sage-green/30 bg-sage-green/10 px-3.5 py-1.5">
              <Leaf className="h-3.5 w-3.5 text-sage-green" />
              <span className="text-xs font-medium text-sage-light">Join 500+ premium brands</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Ready to grow your{' '}
              <em className="not-italic text-sage-light">skincare brand</em>?
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/50">
              Join Samki Digital Market — trusted by premium skincare brands
              worldwide. Set up your store in minutes.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              {benefits.map((b) => (
                <div key={b} className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-sage-green" />
                  <span className="text-sm text-white/50">{b}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right: CTA buttons */}
          <FadeIn direction="right" delay={180} duration={700}>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <Link
                href="/seller-dashboard"
                className="group btn-lift inline-flex items-center gap-2 rounded-md bg-sage-green px-7 py-3.5 text-sm font-medium text-white hover:bg-sage-dark"
              >
                Start selling free
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/marketplace"
                className="btn-lift inline-flex items-center justify-center rounded-md border border-white/20 px-7 py-3.5 text-sm font-medium text-white/70 transition-colors duration-300 hover:border-white/40 hover:text-white"
              >
                Browse marketplace
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
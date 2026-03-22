'use client';

import { memo } from 'react';
import FadeIn from '../ui/FadeIn';
import { useInView } from '../../lib/hooks/useInView';
import { useAnimatedCounter } from '../../lib/hooks/useAnimatedCounter';

const brands = [
  'Glow Theory',
  'Forest Essence',
  'Pure Botanics',
  'Sage & Bloom',
  'Dermaveil',
  'Luna Naturals',
  'Verdant Skin',
  'Aura Beauty',
  'Nourish Co.',
  'Petal & Root',
  'Clarity Labs',
  'EcoGlow',
];

function BrandCounter({ run }: { run: boolean }) {
  const count = useAnimatedCounter(500, run, 1800);
  return <span className="text-sage-green">{count}+</span>;
}

const BrandItem = memo(function BrandItem({ brand }: { brand: string }) {
  return (
    <div className="group flex shrink-0 items-center gap-2.5 px-6 text-sm text-gray-400 transition-colors duration-300 hover:text-forest-charcoal">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-white text-[10px] font-bold text-forest-charcoal/70 transition-all duration-300 group-hover:bg-sage-green/10 group-hover:text-sage-green">
        {brand.split(' ').map((w) => w[0]).join('')}
      </span>
      <span className="whitespace-nowrap font-medium tracking-tight">{brand}</span>
    </div>
  );
});

export default function TrustedBrands() {
  const { ref, inView } = useInView({ threshold: 0.3 });

  return (
    <section ref={ref} className="border-y border-gray-100/70 bg-white dark:bg-zinc-900 py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeIn>
          <p className="mb-7 text-center text-xs font-medium uppercase tracking-widest text-gray-400">
            Trusted by <BrandCounter run={inView} /> premium brands
          </p>
        </FadeIn>
      </div>

      {/* Marquee — duplicated list for seamless loop */}
      <div className="relative">
        {/* Wider fade edges for a polished look */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-linear-to-r from-white via-white/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-linear-to-l from-white via-white/80 to-transparent" />

        <div className="marquee-track">
          {brands.map((brand) => (
            <BrandItem key={`a-${brand}`} brand={brand} />
          ))}
          {brands.map((brand) => (
            <BrandItem key={`b-${brand}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}

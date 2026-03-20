'use client';

import Link from 'next/link';
import { ArrowRight, Leaf } from 'lucide-react';
import ProductImage from '../ui/ProductImage';
import { useInView } from '../../lib/hooks/useInView';
import { useAnimatedCounter } from '../../lib/hooks/useAnimatedCounter';
import { SPRING_EASE } from '../../lib/constants';

const stats = [
  { value: 500, suffix: '+', label: 'Premium Brands' },
  { value: 50,  suffix: 'K+', label: 'Happy Customers' },
  { value: 98,  suffix: '%', label: 'Satisfaction Rate' },
];

function StatCounter({ end, suffix, run }: { end: number; suffix: string; run: boolean }) {
  const count = useAnimatedCounter(end, run);
  return <>{count}{suffix}</>;
}

export default function HeroSection() {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section ref={ref} className="relative overflow-hidden bg-white dark:bg-zinc-900dark:bg-zinc-950">
      {/* Hero background image */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-7"
        style={{ backgroundImage: 'url(/images/hero/hero-bg.jpg)' }}
      />
      {/* Botanical texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-3"
        style={{ backgroundImage: 'url(/images/backgrounds/botanical-light.png)', backgroundSize: '600px', backgroundRepeat: 'repeat' }}
      />
      {/* Subtle decorative accents */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-600/6 dark:bg-emerald-500/4" />
      <div className="pointer-events-none absolute -left-48 bottom-0 h-80 w-80 rounded-full bg-amber-300/4 dark:bg-amber-200/2" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text */}
          <div className="max-w-xl">
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-600/6 dark:border-emerald-500/20 dark:bg-emerald-500/6 px-3.5 py-1.5"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(18px) scale(0.95)',
                transition: `opacity 0.5s ${SPRING_EASE} 0.1s, transform 0.7s ${SPRING_EASE} 0.1s`,
              }}
            >
              <Leaf className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
              <span className="text-xs font-medium tracking-wide text-emerald-700 dark:text-emerald-400">Clean beauty marketplace</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.15] tracking-tight text-zinc-900 dark:text-zinc-100dark:text-zinc-100 sm:text-5xl lg:text-[3.5rem]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(28px)',
                transition: `opacity 0.6s ${SPRING_EASE} 0.2s, transform 0.8s ${SPRING_EASE} 0.2s`,
              }}
            >
              Where <em className="not-italic text-emerald-600 dark:text-emerald-500">beautiful skin</em> meets business growth
            </h1>

            <p
              className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `opacity 0.5s ${SPRING_EASE} 0.38s, transform 0.7s ${SPRING_EASE} 0.38s`,
              }}
            >
              The curated platform for skincare brands to launch, showcase, and
              thrive. Connect with conscious beauty seekers worldwide.
            </p>

            <div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(18px)',
                transition: `opacity 0.5s ${SPRING_EASE} 0.52s, transform 0.7s ${SPRING_EASE} 0.52s`,
              }}
            >
              <Link
                href="/seller-dashboard"
                className="group btn-lift inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 dark:bg-emerald-600 px-6 py-3 text-sm font-medium text-white hover:bg-emerald-700 dark:hover:bg-emerald-700"
              >
                Start selling
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/marketplace"
                className="btn-lift inline-flex items-center justify-center rounded-md border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-900dark:bg-zinc-900 px-6 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 hover:bg-zinc-50 dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
              >
                Browse products
              </Link>
            </div>

            {/* Animated Stats */}
            <div
              className="mt-12 flex gap-10"
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 0.6s ${SPRING_EASE} 0.7s`,
              }}
            >
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(12px)',
                    transition: `opacity 0.5s ${SPRING_EASE} ${0.75 + i * 0.1}s, transform 0.6s ${SPRING_EASE} ${0.75 + i * 0.1}s`,
                  }}
                >
                  <div className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100dark:text-zinc-100">
                    <StatCounter end={stat.value} suffix={stat.suffix} run={inView} />
                  </div>
                  <div className="mt-0.5 text-sm text-zinc-400 dark:text-zinc-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile hero image — single featured product on small screens */}
          <div
            className="relative mt-8 lg:hidden"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(30px) scale(0.96)',
              transition: `opacity 0.7s ${SPRING_EASE} 0.6s, transform 0.9s ${SPRING_EASE} 0.6s`,
            }}
          >
            <div className="mx-auto grid max-w-sm grid-cols-2 gap-3">
               <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
                 <ProductImage
                   src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=800&fit=crop"
                   alt="Premium Vitamin C Serum"
                   fill
                   priority
                   className="object-cover"
                   sizes="(max-width: 640px) 45vw, 200px"
                 />
                 <div className="absolute bottom-2 left-2 rounded-md bg-white dark:bg-zinc-90090 px-2 py-0.5 backdrop-blur-sm dark:bg-zinc-900/90">
                   <span className="text-[10px] font-medium text-zinc-900 dark:text-zinc-100dark:text-zinc-100">Best Seller</span>
                 </div>
               </div>
               <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
                 <ProductImage
                   src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&h=800&fit=crop"
                   alt="Hyaluronic Acid Serum"
                   fill
                   className="object-cover"
                   sizes="(max-width: 640px) 45vw, 200px"
                 />
                 <div className="absolute bottom-2 left-2 rounded-md bg-white dark:bg-zinc-90090 px-2 py-0.5 backdrop-blur-sm dark:bg-zinc-900/90">
                   <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-500">Organic</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Desktop image grid */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                {/* Top-left image — first to appear */}
                 <div
                   className="relative aspect-3/4 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800"
                   style={{
                     opacity: inView ? 1 : 0,
                     transform: inView ? 'none' : 'translateY(40px) scale(0.94)',
                     transition: `opacity 0.7s ${SPRING_EASE} 0.25s, transform 0.9s ${SPRING_EASE} 0.25s`,
                   }}
                 >
                   <ProductImage
                     src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=800&fit=crop"
                     alt="Premium Vitamin C Serum"
                     fill
                     priority
                     className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                     sizes="280px"
                   />
                   <div className="absolute bottom-3 left-3 rounded-md bg-white dark:bg-zinc-90090 px-2.5 py-1 backdrop-blur-sm dark:bg-zinc-900/90">
                     <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100dark:text-zinc-100">Best Seller</span>
                   </div>
                 </div>
                 {/* Bottom-left */}
                 <div
                   className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800"
                   style={{
                     opacity: inView ? 1 : 0,
                     transform: inView ? 'none' : 'translateY(40px) scale(0.94)',
                     transition: `opacity 0.7s ${SPRING_EASE} 0.55s, transform 0.9s ${SPRING_EASE} 0.55s`,
                   }}
                 >
                   <ProductImage
                     src="https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop"
                     alt="Rose Moisturizer"
                     fill
                     className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                     sizes="280px"
                   />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                {/* Top-right */}
                 <div
                   className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800"
                   style={{
                     opacity: inView ? 1 : 0,
                     transform: inView ? 'none' : 'translateY(40px) scale(0.94)',
                     transition: `opacity 0.7s ${SPRING_EASE} 0.4s, transform 0.9s ${SPRING_EASE} 0.4s`,
                   }}
                 >
                   <ProductImage
                     src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&h=600&fit=crop"
                     alt="Hyaluronic Acid Serum"
                     fill
                     className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                     sizes="280px"
                   />
                   <div className="absolute bottom-3 left-3 rounded-md bg-white dark:bg-zinc-90090 px-2.5 py-1 backdrop-blur-sm dark:bg-zinc-900/90">
                     <span className="text-xs font-medium text-emerald-600 dark:text-emerald-500">Organic</span>
                   </div>
                 </div>
                 {/* Bottom-right */}
                 <div
                   className="relative aspect-3/4 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800"
                   style={{
                     opacity: inView ? 1 : 0,
                     transform: inView ? 'none' : 'translateY(40px) scale(0.94)',
                     transition: `opacity 0.7s ${SPRING_EASE} 0.65s, transform 0.9s ${SPRING_EASE} 0.65s`,
                   }}
                 >
                   <ProductImage
                     src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=800&fit=crop"
                     alt="Rose Hip Facial Oil"
                     fill
                     className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                     sizes="280px"
                   />
                </div>
              </div>
            </div>
            {/* Small accent dot */}
            <div className="absolute -bottom-3 -left-3 h-6 w-6 animate-float-slow rounded-full bg-amber-300/30 dark:bg-amber-200/20" />
            <div className="absolute -right-4 top-16 h-4 w-4 animate-float rounded-full bg-emerald-600/20 dark:bg-emerald-500/15" />
          </div>
        </div>
      </div>
    </section>
  );
}

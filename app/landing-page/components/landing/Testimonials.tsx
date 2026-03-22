'use client';

import { useState, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import FadeIn from '../ui/FadeIn';

const testimonials = [
  {
    quote:
      'Samki Digital Market transformed my indie skincare brand. Sales grew 300% in 6 months! The customer quality is unmatched.',
    author: 'Maya Chen',
    role: 'Founder of Glow Theory',
    rating: 5,
    initials: 'MC',
  },
  {
    quote:
      "Finally, a marketplace that understands skincare. Samki Digital Market's verified seller features gave us instant credibility.",
    author: 'David Park',
    role: 'CEO, Forest Essence',
    rating: 5,
    initials: 'DP',
  },
  {
    quote:
      'Our conversion rate doubled within weeks of joining. The community of conscious beauty seekers is exactly our audience.',
    author: 'Amara Osei',
    role: 'Founder, Glow & Grace',
    rating: 5,
    initials: 'AO',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<'left' | 'right'>('right');

  const goTo = useCallback((i: number) => {
    setSlideDir(i > activeIndex ? 'right' : 'left');
    setActiveIndex(i);
  }, [activeIndex]);

  const goPrev = useCallback(() => {
    setSlideDir('left');
    setActiveIndex((p) => (p === 0 ? testimonials.length - 1 : p - 1));
  }, []);

  const goNext = useCallback(() => {
    setSlideDir('right');
    setActiveIndex((p) => (p === testimonials.length - 1 ? 0 : p + 1));
  }, []);

  return (
    <section className="relative bg-white dark:bg-zinc-900 py-24">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-sage-green/3 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <FadeIn className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-sage-green">
            Success stories
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-forest-charcoal sm:text-4xl">
            Loved by <em className="not-italic text-sage-green">skincare</em> brands
          </h2>
        </FadeIn>

        {/* Desktop grid */}
        <div className="hidden gap-8 md:grid md:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 130} duration={600} scale={0.96}>
              <div className="card-lift group relative h-full rounded-lg border border-gray-100 bg-cream-white p-7 transition-all duration-400 hover:border-sage-green/20 hover:shadow-lg hover:shadow-sage-green/6">
                {/* Decorative quote — scales subtly on card hover */}
                <span className="absolute right-5 top-4 select-none text-5xl leading-none text-sage-green/15 transition-transform duration-500 group-hover:scale-110">
                  &ldquo;
                </span>

                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-3.5 w-3.5 fill-muted-gold text-muted-gold"
                    />
                  ))}
                </div>
                <p className="mb-6 text-base leading-relaxed text-gray-600">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-green text-xs font-semibold text-white transition-transform duration-300 group-hover:scale-105">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-forest-charcoal">
                      {t.author}
                    </div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Mobile carousel with slide animation */}
        <div className="md:hidden">
          <FadeIn>
            <div className="relative overflow-hidden rounded-lg border border-gray-100 bg-cream-white">
              <div
                key={activeIndex}
                className="p-7"
                style={{
                  animation: `${slideDir === 'right' ? 'fade-in-right' : 'fade-in-left'} 0.35s cubic-bezier(0.16, 1, 0.3, 1) both`,
                }}
              >
                <span className="absolute right-5 top-4 select-none text-5xl leading-none text-sage-green/15">
                  &ldquo;
                </span>
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: testimonials[activeIndex].rating }).map(
                    (_, j) => (
                      <Star
                        key={j}
                        className="h-3.5 w-3.5 fill-muted-gold text-muted-gold"
                      />
                    ),
                  )}
                </div>
                <p className="mb-6 text-base leading-relaxed text-gray-600">
                  &ldquo;{testimonials[activeIndex].quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-green text-xs font-semibold text-white">
                    {testimonials[activeIndex].initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-forest-charcoal">
                      {testimonials[activeIndex].author}
                    </div>
                    <div className="text-xs text-gray-400">
                      {testimonials[activeIndex].role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Nav */}
           <div className="mt-5 flex items-center justify-center gap-3">
             <button
               onClick={goPrev}
               className="rounded-md border border-gray-200 bg-white dark:bg-zinc-900 p-1.5 transition-all duration-200 hover:bg-gray-50 hover:shadow-sm active:scale-95"
               aria-label="Previous testimonial"
             >
              <ChevronLeft className="h-4 w-4 text-gray-500" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-400 ${
                    i === activeIndex
                      ? 'w-6 bg-sage-green'
                      : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
             <button
               onClick={goNext}
               className="rounded-md border border-gray-200 bg-white dark:bg-zinc-900 p-1.5 transition-all duration-200 hover:bg-gray-50 hover:shadow-sm active:scale-95"
               aria-label="Next testimonial"
             >
              <ChevronRight className="h-4 w-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
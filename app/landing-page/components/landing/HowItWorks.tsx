import { Upload, Store, TrendingUp } from 'lucide-react';
import FadeIn from '../ui/FadeIn';

const steps = [
  {
    step: '01',
    icon: Upload,
    title: 'Create your store',
    description:
      'Set up your brand profile in minutes with our guided onboarding.',
  },
  {
    step: '02',
    icon: Store,
    title: 'Add your products',
    description:
      'Upload your skincare line with detailed ingredients, images, and benefits.',
  },
  {
    step: '03',
    icon: TrendingUp,
    title: 'Start selling',
    description:
      'Reach thousands of beauty seekers and watch your business grow.',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-cream-white py-24">
      {/* Grid pattern background */}
      <div className="pointer-events-none absolute inset-0 grid-pattern" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <FadeIn className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-sage-green">
            Getting started
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-forest-charcoal sm:text-4xl">
            Three simple steps to <em className="not-italic text-sage-green">launch</em>
          </h2>
        </FadeIn>

        {/* Steps */}
        <div className="relative grid gap-8 md:grid-cols-3 md:gap-6">
          {/* Connecting line — animates on scroll via CSS */}
          <FadeIn className="pointer-events-none absolute top-10 left-[20%] right-[20%] hidden md:block" direction="none" duration={1200} delay={200}>
            <div className="h-px w-full animate-grow-line bg-sage-green/20" />
          </FadeIn>

          {steps.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.step} delay={150 + i * 180} duration={650} scale={0.95}>
                <div className="group relative text-center">
                  {/* Step number with pulse ring on hover */}
                  <div className="hover-pulse-ring relative z-10 mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-sage-green text-sm font-semibold text-white transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-sage-green/25">
                    {item.step}
                  </div>
                  <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center text-sage-green transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-forest-charcoal">
                    {item.title}
                  </h3>
                  <p className="mx-auto max-w-xs text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
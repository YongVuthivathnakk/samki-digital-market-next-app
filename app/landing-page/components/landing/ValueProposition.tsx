import { Shield, TrendingUp, Users, Globe } from 'lucide-react';
import FadeIn from '../ui/FadeIn';

const features = [
  {
    icon: TrendingUp,
    title: 'Grow Your Business',
    description:
      'Access thousands of beauty-conscious shoppers actively looking for premium skincare.',
  },
  {
    icon: Shield,
    title: 'Trust & Security',
    description:
      'Verified buyer system, secure payments, and fraud protection for peace of mind.',
  },
  {
    icon: Users,
    title: 'Community Focused',
    description:
      'Join a curated community of ethical skincare brands and informed consumers.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description:
      'Ship worldwide with our integrated logistics and international payment support.',
  },
];

export default function ValueProposition() {
  return (
    <section className="relative bg-cream-white py-24">
      {/* Subtle botanical background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'url(/images/backgrounds/botanical-pattern.png)', backgroundSize: '500px', backgroundRepeat: 'repeat' }}
      />
      <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-sage-green/4" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <FadeIn className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-sage-green">
            Why choose us
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-forest-charcoal sm:text-4xl">
            Built for <em className="not-italic text-sage-green">skincare</em> excellence
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-500">
            Everything you need to launch and scale your skincare brand in one
            platform.
          </p>
        </FadeIn>

        {/* Feature grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <FadeIn key={feature.title} delay={i * 120} duration={650} scale={0.97}>
                 <div className="card-lift border-hover-accent group h-full rounded-lg bg-white dark:bg-zinc-900 p-6">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sage-green/10 text-sage-green transition-all duration-400 group-hover:bg-sage-green group-hover:text-white group-hover:shadow-md group-hover:shadow-sage-green/20">
                    <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-forest-charcoal">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500">
                    {feature.description}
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
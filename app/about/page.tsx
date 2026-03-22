import Link from 'next/link';
import {
  Leaf,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  Globe,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import FadeIn from '../landing-page/components/ui/FadeIn';

const VALUES = [
  {
    title: 'Ingredient Transparency',
    description:
      'Every product includes clear ingredient context and sourcing details so customers can shop with confidence.',
    icon: Leaf,
  },
  {
    title: 'Trusted Quality',
    description:
      'We partner with verified sellers and thoughtful brands to maintain quality, safety, and consistency.',
    icon: ShieldCheck,
  },
  {
    title: 'Personalized Discovery',
    description:
      'From skin goals to routines, we curate recommendations that fit real lives and real results.',
    icon: Sparkles,
  },
  {
    title: 'Community First',
    description:
      'Samki is built to connect conscious shoppers and independent skincare creators in one ecosystem.',
    icon: HeartHandshake,
  },
];

const TIMELINE = [
  {
    year: '2025',
    title: 'Forming the Idea',
    description:
      'Five teammates at CADT came together with a shared vision: build a skincare marketplace that is honest, curated, and easy to use. This capstone project was born from that conversation.',
  },
  {
    year: 'Year 3 \u00b7 Sem 2',
    title: 'Design, Build & Ship',
    description:
      'Our team of five designed and developed the full platform — product listings, seller onboarding, cart & checkout, and a personalised shopping experience — built to be production-ready from day one.',
  },
  {
    year: 'Live Now',
    title: 'Ready for Real Users',
    description:
      'Samki is live and ready for daily use. As soon as you visit, you can shop, save products, and discover skincare that fits your routine. We keep improving based on real user feedback.',
  },
];

const HIGHLIGHTS = [
  'Curated collections for every skin need',
  'Seller-friendly platform for beauty entrepreneurs',
  'Educational product context beyond marketing claims',
  'Design focused on calm, intentional shopping',
];

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden bg-cream-white">
      <div className="pointer-events-none absolute inset-0 grid-pattern" />

      {/* Hero */}
      <section className="relative border-b border-sage-green/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage-dark">
                About Samki
              </p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight text-forest-charcoal sm:text-5xl">
                Building a more thoughtful skincare marketplace
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
                Samki Digital Market helps people discover quality skincare from trusted sellers,
                while giving independent beauty brands a clear path to grow.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/marketplace"
                  className="btn-lift inline-flex items-center gap-2 rounded-md bg-sage-green px-5 py-2.5 text-sm font-medium text-white hover:bg-sage-dark"
                >
                  Explore Marketplace
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register/seller"
                  className="inline-flex items-center gap-2 rounded-md border border-sage-green/30 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-forest-charcoal transition-colors hover:border-sage-green/50 hover:bg-sage-green/5"
                >
                  Become a Seller
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={120} direction="left">
              <div className="card-lift rounded-2xl border border-sage-green/15 bg-white dark:bg-zinc-900/90 p-7 shadow-sm backdrop-blur-sm sm:p-8">
                <div className="flex items-center gap-2 text-sage-dark">
                  <Globe className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-widest">Our Vision</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                  We believe skincare should feel simple, honest, and empowering. By uniting trusted
                  products, credible information, and community-driven sellers, we help customers build
                  routines that actually work for their skin.
                </p>
                <div className="mt-6 space-y-3 border-t border-gray-100 pt-6">
                  {HIGHLIGHTS.map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-green" />
                      <p className="text-sm text-gray-600">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-18">
          <FadeIn className="mx-auto max-w-2xl text-center" direction="none">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage-dark">What Guides Us</p>
            <h2 className="mt-3 text-2xl font-semibold text-forest-charcoal sm:text-3xl">Our Core Values</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:text-base">
              Every feature in Samki is shaped around trust, transparency, and better outcomes for skin health.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-6">
            {VALUES.map((value, idx) => {
              const Icon = value.icon;
              return (
                <FadeIn key={value.title} delay={idx * 80}>
                  <article className="card-lift h-full rounded-xl border border-sage-green/10 bg-white dark:bg-zinc-900 p-6 shadow-sm">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage-green/12 text-sage-dark">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-forest-charcoal">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{value.description}</p>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="relative border-y border-sage-green/10 bg-white dark:bg-zinc-900/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-18">
          <FadeIn className="max-w-2xl" direction="none">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage-dark">Our Journey</p>
            <h2 className="mt-3 text-2xl font-semibold text-forest-charcoal sm:text-3xl">
              From a CADT capstone to a platform built for daily use
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Built as our final-year capstone — engineered to go straight into the hands of real users.
            </p>
          </FadeIn>

          <div className="mt-8 space-y-4">
            {TIMELINE.map((item, idx) => (
              <FadeIn key={`${item.year}-${item.title}`} delay={idx * 90} direction="right">
                <article className="rounded-xl border border-gray-100 bg-white dark:bg-zinc-900 p-5 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-sage-green/10 px-3 py-1 text-xs font-semibold tracking-wide text-sage-dark">
                      {item.year}
                    </span>
                    <h3 className="text-base font-semibold text-forest-charcoal sm:text-lg">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-18">
          <FadeIn className="rounded-2xl border border-sage-green/15 bg-gradient-to-br from-white via-sage-green/5 to-cream-white p-8 text-center shadow-sm sm:p-10" direction="up">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage-dark">
              Join The Mission
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-forest-charcoal sm:text-3xl">
              Care for your skin, support better brands
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Whether you are discovering your next skincare routine or building your own beauty business,
              Samki is designed to help you grow with confidence.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/marketplace"
                className="btn-lift inline-flex items-center gap-2 rounded-md bg-forest-charcoal px-5 py-2.5 text-sm font-medium text-white hover:bg-sage-dark"
              >
                Start Shopping
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/seller-dashboard"
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-sage-green/40 hover:bg-sage-green/5 hover:text-forest-charcoal"
              >
                Seller Dashboard
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

import { Leaf, Heart, Globe, Shield, Users, Award, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import FadeIn from '../../components/ui/FadeIn';

const VALUES = [
  {
    icon: Leaf,
    title: 'Clean Beauty',
    description:
      'We champion products made with ethically sourced, natural ingredients — free from harmful chemicals and unnecessary fillers.',
  },
  {
    icon: Heart,
    title: 'Cruelty-Free',
    description:
      'Every product on our marketplace meets strict cruelty-free standards. We never compromise on animal welfare.',
  },
  {
    icon: Globe,
    title: 'Sustainability',
    description:
      'From eco-conscious packaging to low-impact shipping, we partner with brands that respect our planet.',
  },
  {
    icon: Shield,
    title: 'Transparency',
    description:
      'Full ingredient lists, honest reviews, and verified sellers — because trust is the foundation of good skincare.',
  },
];

const MILESTONES = [
  { year: '2021', label: 'Founded in Phnom Penh with a mission to democratize clean skincare in Southeast Asia.' },
  { year: '2022', label: 'Onboarded our first 50 independent sellers and launched curated ingredient verification.' },
  { year: '2023', label: 'Expanded to 200+ brands, introduced Skin Profile matching, and hit 10,000 registered buyers.' },
  { year: '2024', label: 'Launched seller analytics dashboard and cross-border shipping support.' },
];

const TEAM = [
  { name: 'Samki Chea', role: 'Founder & CEO', image: '/images/testimonials/reviewer-1.jpg' },
  { name: 'Dara Kim', role: 'Head of Product', image: '/images/testimonials/reviewer-2.jpg' },
  { name: 'Srey Nith', role: 'Lead Designer', image: '/images/testimonials/reviewer-3.jpg' },
  { name: 'Virak Sok', role: 'Engineering Lead', image: '/images/testimonials/reviewer-4.jpg' },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream-white py-24 sm:py-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: 'url(/images/backgrounds/botanical-pattern.png)', backgroundSize: '500px', backgroundRepeat: 'repeat' }}
        />
        <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-sage-green/5" />
        <div className="pointer-events-none absolute -right-24 bottom-20 h-60 w-60 rounded-full bg-muted-gold/5" />

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <FadeIn>
            <span className="mb-4 inline-block rounded-full bg-sage-green/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sage-green">
              Our Story
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-forest-charcoal sm:text-5xl">
              Beauty with <em className="not-italic text-sage-green">purpose</em>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg">
              Samki Digital Market was born from a simple belief: everyone deserves access
              to clean, effective skincare — and every passionate creator deserves a fair
              platform to share it.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn direction="left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-sage-green/20 to-muted-gold/10" />
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{ backgroundImage: 'url(/images/backgrounds/botanical-pattern.png)', backgroundSize: '400px', backgroundRepeat: 'repeat' }}
                />
                <div className="flex h-full flex-col items-center justify-center p-10 text-center">
                  <Leaf className="h-14 w-14 text-sage-green/60" />
                  <p className="mt-4 text-2xl font-semibold text-forest-charcoal">Est. 2021</p>
                  <p className="mt-1 text-sm text-gray-500">Phnom Penh, Cambodia</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right">
              <p className="text-sm font-medium uppercase tracking-widest text-sage-green">Our Mission</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-forest-charcoal sm:text-3xl">
                Connecting creators with conscious consumers
              </h2>
              <p className="mt-5 leading-relaxed text-gray-500">
                We are a curated marketplace built by skincare enthusiasts for skincare enthusiasts.
                Our platform bridges independent brands and informed buyers, providing the
                tools, trust infrastructure, and community to make conscious beauty the new standard.
              </p>
              <p className="mt-4 leading-relaxed text-gray-500">
                We vet every seller, verify ingredient claims, and empower buyers with Skin Profile
                matching — so you can shop with confidence, knowing each product has been thoughtfully
                crafted and honestly represented.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                <div>
                  <p className="text-2xl font-bold text-forest-charcoal">200+</p>
                  <p className="text-sm text-gray-400">Verified brands</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-forest-charcoal">10k+</p>
                  <p className="text-sm text-gray-400">Happy buyers</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-forest-charcoal">100%</p>
                  <p className="text-sm text-gray-400">Cruelty-free</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative bg-cream-white py-20 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: 'url(/images/backgrounds/botanical-pattern.png)', backgroundSize: '500px', backgroundRepeat: 'repeat' }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <FadeIn className="mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-sage-green">What we stand for</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-forest-charcoal sm:text-3xl">
              Our core values
            </h2>
          </FadeIn>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.1}>
                <div className="card-lift rounded-xl border border-gray-100 bg-white p-6 shadow-sm h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sage-green/8">
                    <value.icon className="h-5 w-5 text-sage-green" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-gray-900">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">{value.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <FadeIn className="mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-sage-green">Our Journey</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-forest-charcoal sm:text-3xl">
              Building something meaningful
            </h2>
          </FadeIn>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 h-full w-px bg-gray-200 sm:left-1/2 sm:-translate-x-px" />

            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <FadeIn key={m.year} delay={i * 0.12}>
                  <div className="relative flex items-start gap-4 sm:gap-0">
                    {/* Year badge (left on sm) */}
                    <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-sage-green bg-white text-xs font-bold text-sage-green sm:absolute sm:left-1/2 sm:-translate-x-1/2`}>
                      {m.year.slice(-2)}
                    </div>
                    {/* Content */}
                    <div className={`flex-1 sm:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'sm:pr-16 sm:text-right' : 'sm:ml-auto sm:pl-16'}`}>
                      <p className="text-sm font-semibold text-forest-charcoal">{m.year}</p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-500">{m.label}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative bg-cream-white py-20 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: 'url(/images/backgrounds/botanical-pattern.png)', backgroundSize: '500px', backgroundRepeat: 'repeat' }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <FadeIn className="mb-14 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-sage-green">The people behind Samki</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-forest-charcoal sm:text-3xl">
              Meet our team
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {TEAM.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.1}>
                <div className="text-center">
                  <div className="mx-auto h-28 w-28 overflow-hidden rounded-full bg-gray-100 ring-4 ring-white shadow-sm sm:h-32 sm:w-32">
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sage-green/15 to-muted-gold/10">
                      <Users className="h-8 w-8 text-sage-green/50" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-xs text-gray-400">{member.role}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <FadeIn>
            <div className="flex items-center justify-center gap-2">
              <Award className="h-5 w-5 text-muted-gold" />
              <span className="text-sm font-medium text-muted-gold">Join Our Community</span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-forest-charcoal sm:text-3xl">
              Ready to discover clean beauty?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-gray-500">
              Whether you are a buyer seeking premium skincare or a brand looking for the right
              audience, Samki is built for you.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/marketplace"
                className="btn-lift inline-flex items-center gap-2 rounded-lg bg-sage-green px-6 py-3 text-sm font-semibold text-white hover:bg-sage-dark"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/register/seller"
                className="btn-lift inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-forest-charcoal hover:border-sage-green/30"
              >
                Become a Seller
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}

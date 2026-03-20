import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-emerald-50/80 via-white to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      {/* Subtle decorative blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-1/4 h-125 w-125 rounded-full bg-emerald-100/40 blur-[100px] dark:bg-emerald-900/15" />
        <div className="absolute bottom-0 -left-20 h-100 w-100 rounded-full bg-teal-100/30 blur-[80px] dark:bg-teal-900/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-130 items-center gap-8 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          {/* Left — Copy */}
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-4 py-1.5 text-[13px] font-medium text-emerald-700 shadow-sm backdrop-blur dark:border-emerald-800/60 dark:bg-zinc-900/70 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Skincare Marketplace
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] dark:text-white">
              Glow with{" "}
              <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-400">
                Confidence
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              Discover premium skincare from verified sellers. Serums, moisturizers,
              sunscreens and more — curated for every skin type and powered by
              intelligent recommendations.
            </p>

            {/* Trust indicators */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Verified Sellers
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                4.9/5 Average Rating
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 transition-shadow hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/25 dark:bg-emerald-500 dark:shadow-emerald-500/15 dark:hover:bg-emerald-600"
              >
                <Link href="/?category=">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-zinc-300 dark:border-zinc-700"
              >
                <Link href="/become-seller">Start Selling</Link>
              </Button>
            </div>
          </div>

          {/* Right — Hero image */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-4/3 w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl shadow-emerald-900/10">
              <Image
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80"
                alt="Premium skincare products"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 0px, 50vw"
              />
              {/* Glass overlay card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-white/70 p-4 backdrop-blur-md dark:border-zinc-700/40 dark:bg-zinc-900/70">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Trending Now
                </p>
                <p className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Vitamin C Serums &bull; Barrier Repair &bull; SPF Essentials
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

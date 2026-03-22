import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Skincare Enthusiast",
    quote:
      "Samki helped me find the perfect serum for my skin type. The AI assistant is incredibly helpful — it's like having a personal skincare consultant!",
    rating: 5,
  },
  {
    name: "Jessica L.",
    role: "Loyal Customer",
    quote:
      "I love that all sellers are verified. It gives me confidence that I'm getting authentic products every time I shop here.",
    rating: 5,
  },
  {
    name: "Amara K.",
    role: "Beauty Blogger",
    quote:
      "The product range is amazing. From affordable cleansers to luxury serums, Samki has everything. Fast delivery too!",
    rating: 4,
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-zinc-50/50 py-16 dark:bg-zinc-900/50 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Testimonials
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Loved by Skincare Fans
          </h2>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Real reviews from real skincare lovers
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={`star-${testimonial.name}-${i}`}
                    className={`h-4 w-4 ${
                      i < testimonial.rating
                        ? "fill-emerald-500 text-emerald-500"
                        : "fill-zinc-200 text-zinc-200 dark:fill-zinc-700 dark:text-zinc-700"
                    }`}
                  />
                ))}
              </div>
              <blockquote className="mt-4 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

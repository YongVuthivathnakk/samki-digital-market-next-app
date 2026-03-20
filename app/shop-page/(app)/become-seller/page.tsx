import { Metadata } from "next";
import { SellerRegistrationForm } from "./SellerRegistrationForm";
import { ShieldCheck, TrendingUp, Users, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "Become a Seller | Samki Digital Market",
  description:
    "Start selling your skincare products on Samki Digital Market. Join our trusted community of verified sellers.",
};

const benefits = [
  {
    icon: Users,
    title: "Reach More Customers",
    description:
      "Access thousands of skincare enthusiasts actively looking for quality products.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description:
      "Powerful tools and analytics to help you scale your skincare business.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Platform",
    description:
      "Join a verified marketplace that customers trust for authentic products.",
  },
];

export default function BecomeSellerPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Hero */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-4 py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
            <Leaf className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Sell on Samki Digital Market
          </h1>
          <p className="mt-4 text-lg text-emerald-100">
            Join our community of trusted skincare sellers and grow your
            business with our powerful marketplace platform.
          </p>
        </div>
      </div>

      {/* Benefits */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-950/50">
                <benefit.icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="mt-4 font-semibold text-zinc-900 dark:text-zinc-100">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Registration Form */}
      <div className="mx-auto max-w-lg px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Register as a Seller
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Fill out the form below. Your application will be reviewed by our
            team.
          </p>
          <div className="mt-6">
            <SellerRegistrationForm />
          </div>
        </div>
      </div>
    </div>
  );
}

import { Metadata } from "next";
import { SellerRegistrationForm } from "./SellerRegistrationForm";
import { ShieldCheck, TrendingUp, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Become a Seller | Samki",
  description:
    "Start selling your skincare products on Samki. Join our trusted community of verified sellers.",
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
      <div className="border-b border-zinc-200 bg-white px-4 py-16 text-center dark:border-zinc-800 dark:bg-zinc-950 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-2xl font-light uppercase tracking-wide text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            Sell on Samki
          </h1>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            Join our community of trusted skincare sellers and grow your
            business with our marketplace platform.
          </p>
        </div>
      </div>

      {/* Benefits */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex h-10 w-10 items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                <benefit.icon className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
              </div>
              <h3 className="mt-4 font-medium text-zinc-900 dark:text-zinc-100">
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
        <div className="border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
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

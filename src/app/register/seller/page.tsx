'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Store, Upload, ArrowLeft, ArrowRight } from 'lucide-react';

const STEPS = ['Account', 'Brand Details', 'Policies'];

export default function SellerRegisterPage() {
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    storeName: '',
    storeDescription: '',
    category: '',
    returnPolicy: '30-day return policy on unopened products',
    shippingPolicy: 'Free shipping on orders over $50',
  });

  const update = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-16">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-sage-green/6 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-muted-gold/4 blur-3xl" />

      <div className="relative w-full max-w-lg">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest-charcoal">
            <Store className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-semibold text-forest-charcoal">
            Sell on Samki
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Launch your skincare brand on our marketplace
          </p>
        </div>

        {/* Step indicator */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <button
                onClick={() => setStep(i)}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                  i <= step
                    ? 'bg-sage-green text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {i + 1}
              </button>
              <span
                className={`hidden text-xs font-medium sm:block ${
                  i <= step ? 'text-forest-charcoal' : 'text-gray-400'
                }`}
              >
                {s}
              </span>
              {i < STEPS.length - 1 && (
                <div className={`h-px w-8 sm:w-12 transition-colors ${i < step ? 'bg-sage-green' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Account */}
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Business email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="hello@yourbrand.com"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={(e) => update('password', e.target.value)}
                      placeholder="Create a strong password"
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 pr-10 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Brand Details */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="storeName" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Brand / Store name
                  </label>
                  <input
                    id="storeName"
                    type="text"
                    value={form.storeName}
                    onChange={(e) => update('storeName', e.target.value)}
                    placeholder="e.g. Glow Theory"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                  />
                </div>
                <div>
                  <label htmlFor="storeDescription" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Brand description
                  </label>
                  <textarea
                    id="storeDescription"
                    rows={3}
                    value={form.storeDescription}
                    onChange={(e) => update('storeDescription', e.target.value)}
                    placeholder="Tell customers what makes your brand special..."
                    className="w-full resize-none rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                  />
                </div>
                <div>
                  <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Primary category
                  </label>
                  <select
                    id="category"
                    value={form.category}
                    onChange={(e) => update('category', e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                  >
                    <option value="">Select a category</option>
                    <option value="skincare">Skincare</option>
                    <option value="organic">Organic Beauty</option>
                    <option value="clinical">Clinical / Dermatologist</option>
                    <option value="natural">Natural / Botanical</option>
                    <option value="kbeauty">K-Beauty</option>
                  </select>
                </div>
                {/* Logo upload placeholder */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Brand logo
                  </label>
                  <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-200 px-6 py-8 transition-colors hover:border-sage-green/40">
                    <div className="text-center">
                      <Upload className="mx-auto h-8 w-8 text-gray-300" />
                      <p className="mt-2 text-sm text-gray-500">
                        <span className="font-medium text-sage-green">Upload a file</span> or drag and drop
                      </p>
                      <p className="mt-1 text-xs text-gray-400">PNG, JPG up to 2MB</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Policies */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="rounded-lg bg-sage-green/6 p-4">
                  <p className="text-sm font-medium text-forest-charcoal">Almost there!</p>
                  <p className="mt-1 text-xs text-gray-600">
                    Set up your store policies. You can always update these later from your dashboard.
                  </p>
                </div>
                <div>
                  <label htmlFor="returnPolicy" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Return policy
                  </label>
                  <textarea
                    id="returnPolicy"
                    rows={2}
                    value={form.returnPolicy}
                    onChange={(e) => update('returnPolicy', e.target.value)}
                    className="w-full resize-none rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                  />
                </div>
                <div>
                  <label htmlFor="shippingPolicy" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Shipping policy
                  </label>
                  <textarea
                    id="shippingPolicy"
                    rows={2}
                    value={form.shippingPolicy}
                    onChange={(e) => update('shippingPolicy', e.target.value)}
                    className="w-full resize-none rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                  />
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2">
                  <input
                    id="sellerTerms"
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-sage-green focus:ring-sage-green/30"
                  />
                  <label htmlFor="sellerTerms" className="text-xs leading-relaxed text-gray-500">
                    I agree to the{' '}
                    <Link href="/terms" className="text-sage-green hover:text-sage-dark">Seller Agreement</Link>,{' '}
                    <Link href="/terms" className="text-sage-green hover:text-sage-dark">Commission Structure</Link>{' '}
                    and{' '}
                    <Link href="/terms" className="text-sage-green hover:text-sage-dark">Marketplace Guidelines</Link>
                  </label>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-forest-charcoal transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <span />
              )}
              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="btn-lift flex items-center gap-1.5 rounded-lg bg-sage-green px-6 py-2.5 text-sm font-medium text-white hover:bg-sage-dark"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn-lift rounded-lg bg-forest-charcoal px-6 py-2.5 text-sm font-medium text-white hover:bg-forest-charcoal/90"
                >
                  Create seller account
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Already selling on Samki?{' '}
          <Link href="/login" className="font-medium text-sage-green hover:text-sage-dark transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

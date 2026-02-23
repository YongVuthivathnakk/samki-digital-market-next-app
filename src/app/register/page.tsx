'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Leaf, Check } from 'lucide-react';

const SKIN_TYPES = ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'];

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    skinType: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const passwordChecks = [
    { label: 'At least 8 characters', met: form.password.length >= 8 },
    { label: 'Contains a number', met: /\d/.test(form.password) },
    { label: 'Contains a letter', met: /[a-zA-Z]/.test(form.password) },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-16">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-sage-green/6 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-1/3 h-96 w-96 rounded-full bg-muted-gold/4 blur-3xl" />

      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage-green">
            <Leaf className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-semibold text-forest-charcoal">Create your account</h1>
          <p className="mt-2 text-sm text-gray-500">
            Join the community of conscious beauty seekers
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                required
              />
            </div>

            {/* Password */}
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
                  required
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
              {form.password && (
                <div className="mt-2 space-y-1">
                  {passwordChecks.map((check) => (
                    <div key={check.label} className="flex items-center gap-1.5">
                      <Check
                        className={`h-3 w-3 ${
                          check.met ? 'text-sage-green' : 'text-gray-300'
                        }`}
                      />
                      <span
                        className={`text-xs ${
                          check.met ? 'text-sage-green' : 'text-gray-400'
                        }`}
                      >
                        {check.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Skin Type */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Your skin type <span className="text-gray-400">(optional)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {SKIN_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => update('skinType', form.skinType === type ? '' : type)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                      form.skinType === type
                        ? 'border-sage-green bg-sage-green/10 text-sage-green'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                id="terms"
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-sage-green focus:ring-sage-green/30"
                required
              />
              <label htmlFor="terms" className="text-xs leading-relaxed text-gray-500">
                I agree to the{' '}
                <span className="text-sage-green cursor-pointer hover:text-sage-dark">Terms of Service</span>{' '}
                and{' '}
                <span className="text-sage-green cursor-pointer hover:text-sage-dark">Privacy Policy</span>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-lift w-full rounded-lg bg-sage-green py-2.5 text-sm font-medium text-white hover:bg-sage-dark"
            >
              Create account
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-sage-green hover:text-sage-dark transition-colors">
            Sign in
          </Link>
        </p>
        <p className="mt-2 text-center text-xs text-gray-400">
          Want to sell on Samki?{' '}
          <Link href="/register/seller" className="text-sage-green hover:text-sage-dark transition-colors">
            Register as a seller
          </Link>
        </p>
      </div>
    </div>
  );
}

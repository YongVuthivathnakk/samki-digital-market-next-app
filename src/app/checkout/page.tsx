'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CreditCard, Truck, ShieldCheck, Lock, ArrowLeft, Check } from 'lucide-react';
import { useCart } from '../../components/providers/CartProvider';
import { formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_COST, TAX_RATE } from '../../lib/constants';
import FadeIn from '../../components/ui/FadeIn';
import ProductImage from '../../components/ui/ProductImage';

const CHECKOUT_STEPS = ['Shipping', 'Payment', 'Review'];

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');

  const updateShipping = (field: keyof typeof shipping, value: string) =>
    setShipping((prev) => ({ ...prev, [field]: value }));

  const shippingCost = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = Math.round(totalPrice * TAX_RATE);
  const total = totalPrice + shippingCost + tax;

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <p className="text-lg font-medium text-gray-900">Nothing to checkout</p>
          <p className="mt-2 text-sm text-gray-500">Add some items to your bag first.</p>
          <Link
            href="/marketplace"
            className="mt-4 inline-block rounded-lg bg-sage-green px-6 py-2.5 text-sm font-medium text-white hover:bg-sage-dark transition-colors"
          >
            Browse marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Header */}
      <FadeIn>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-forest-charcoal">Checkout</h1>
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Lock className="h-3.5 w-3.5" />
            Secure checkout
          </div>
        </div>
      </FadeIn>

      {/* Steps */}
      <div className="mt-6 mb-10 flex items-center justify-center gap-2">
        {CHECKOUT_STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                i < step
                  ? 'bg-sage-green text-white'
                  : i === step
                    ? 'bg-forest-charcoal text-white'
                    : 'bg-gray-100 text-gray-400'
              }`}
            >
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <span className={`hidden text-xs font-medium sm:block ${i <= step ? 'text-forest-charcoal' : 'text-gray-400'}`}>
              {s}
            </span>
            {i < CHECKOUT_STEPS.length - 1 && (
              <div className={`h-px w-8 sm:w-16 ${i < step ? 'bg-sage-green' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-5">
        {/* Form */}
        <div className="lg:col-span-3">
          {/* Step 1: Shipping */}
          {step === 0 && (
            <FadeIn direction="none">
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                  <Truck className="h-5 w-5 text-sage-green" />
                  <h2 className="text-base font-semibold text-gray-900">Shipping address</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="mb-1.5 block text-xs font-medium text-gray-600">First name</label>
                    <input
                      id="firstName"
                      type="text"
                      value={shipping.firstName}
                      onChange={(e) => updateShipping('firstName', e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="mb-1.5 block text-xs font-medium text-gray-600">Last name</label>
                    <input
                      id="lastName"
                      type="text"
                      value={shipping.lastName}
                      onChange={(e) => updateShipping('lastName', e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      placeholder="Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-gray-600">Email</label>
                    <input
                      id="email"
                      type="email"
                      value={shipping.email}
                      onChange={(e) => updateShipping('email', e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-gray-600">Phone</label>
                    <input
                      id="phone"
                      type="tel"
                      value={shipping.phone}
                      onChange={(e) => updateShipping('phone', e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="mb-1.5 block text-xs font-medium text-gray-600">Street address</label>
                    <input
                      id="address"
                      type="text"
                      value={shipping.address}
                      onChange={(e) => updateShipping('address', e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      placeholder="123 Bloom Street"
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className="mb-1.5 block text-xs font-medium text-gray-600">City</label>
                    <input
                      id="city"
                      type="text"
                      value={shipping.city}
                      onChange={(e) => updateShipping('city', e.target.value)}
                      className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      placeholder="Los Angeles"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="state" className="mb-1.5 block text-xs font-medium text-gray-600">State</label>
                      <input
                        id="state"
                        type="text"
                        value={shipping.state}
                        onChange={(e) => updateShipping('state', e.target.value)}
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                        placeholder="CA"
                      />
                    </div>
                    <div>
                      <label htmlFor="zipCode" className="mb-1.5 block text-xs font-medium text-gray-600">ZIP</label>
                      <input
                        id="zipCode"
                        type="text"
                        value={shipping.zipCode}
                        onChange={(e) => updateShipping('zipCode', e.target.value)}
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                        placeholder="90001"
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="btn-lift mt-6 w-full rounded-lg bg-sage-green py-2.5 text-sm font-medium text-white hover:bg-sage-dark"
                >
                  Continue to payment
                </button>
              </div>
            </FadeIn>
          )}

          {/* Step 2: Payment */}
          {step === 1 && (
            <FadeIn direction="none">
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                  <CreditCard className="h-5 w-5 text-sage-green" />
                  <h2 className="text-base font-semibold text-gray-900">Payment method</h2>
                </div>

                <div className="space-y-3">
                  <label
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors ${
                      paymentMethod === 'card' ? 'border-sage-green bg-sage-green/4' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="h-4 w-4 text-sage-green focus:ring-sage-green/30"
                    />
                    <CreditCard className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">Credit / Debit card</span>
                  </label>

                  <label
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors ${
                      paymentMethod === 'paypal' ? 'border-sage-green bg-sage-green/4' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'paypal'}
                      onChange={() => setPaymentMethod('paypal')}
                      className="h-4 w-4 text-sage-green focus:ring-sage-green/30"
                    />
                    <span className="text-sm font-bold text-[#003087]">Pay</span>
                    <span className="text-sm font-bold text-[#009cde]">Pal</span>
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="cardNumber" className="mb-1.5 block text-xs font-medium text-gray-600">Card number</label>
                      <input
                        id="cardNumber"
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiry" className="mb-1.5 block text-xs font-medium text-gray-600">Expiry date</label>
                        <input
                          id="expiry"
                          type="text"
                          placeholder="MM / YY"
                          className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                        />
                      </div>
                      <div>
                        <label htmlFor="cvc" className="mb-1.5 block text-xs font-medium text-gray-600">CVC</label>
                        <input
                          id="cvc"
                          type="text"
                          placeholder="123"
                          className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex items-center gap-3">
                  <button
                    onClick={() => setStep(0)}
                    className="text-sm font-medium text-gray-500 hover:text-forest-charcoal transition-colors"
                  >
                    <ArrowLeft className="mr-1 inline h-4 w-4" />
                    Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    className="btn-lift flex-1 rounded-lg bg-sage-green py-2.5 text-sm font-medium text-white hover:bg-sage-dark"
                  >
                    Review order
                  </button>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Step 3: Review */}
          {step === 2 && (
            <FadeIn direction="none">
              <div className="space-y-4">
                {/* Shipping summary */}
                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900">Shipping to</h3>
                    <button onClick={() => setStep(0)} className="text-xs text-sage-green hover:text-sage-dark">Edit</button>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    {shipping.firstName} {shipping.lastName}<br />
                    {shipping.address || '123 Bloom Street'}<br />
                    {shipping.city || 'Los Angeles'}, {shipping.state || 'CA'} {shipping.zipCode || '90001'}
                  </p>
                </div>

                {/* Payment summary */}
                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900">Payment</h3>
                    <button onClick={() => setStep(1)} className="text-xs text-sage-green hover:text-sage-dark">Edit</button>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    {paymentMethod === 'card' ? 'Credit / Debit card ending in ****' : 'PayPal'}
                  </p>
                </div>

                {/* Items */}
                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Items ({items.reduce((s, i) => s + i.quantity, 0)})
                  </h3>
                  <div className="mt-3 divide-y divide-gray-50">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md bg-gray-50">
                          <ProductImage
                            src={item.product.imageUrls[0] || 'https://placehold.co/100x100/F5F7F2/9CAF88?text=Item'}
                            alt={item.product.name}
                            width={48}
                            height={48}
                            fill={false}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800 line-clamp-1">{item.product.name}</p>
                          <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="text-sm font-medium text-gray-500 hover:text-forest-charcoal transition-colors"
                  >
                    <ArrowLeft className="mr-1 inline h-4 w-4" />
                    Back
                  </button>
                  <button className="btn-lift flex-1 rounded-lg bg-forest-charcoal py-3 text-sm font-medium text-white hover:bg-forest-charcoal/90">
                    Place order — {formatPrice(total)}
                  </button>
                </div>
              </div>
            </FadeIn>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-gray-900">Order summary</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={shippingCost === 0 ? 'font-medium text-sage-green' : ''}>
                  {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="border-t border-gray-100 pt-3">
                <div className="flex justify-between font-semibold text-gray-900">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-lg bg-sage-green/6 p-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-sage-green" />
              <p className="text-xs text-gray-600">
                Your payment information is encrypted and secure. We never store your card details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

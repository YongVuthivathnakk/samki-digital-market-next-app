'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../../../components/providers/CartProvider';
import ProductImage from '../../../components/ui/ProductImage';
import { formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_COST, TAX_RATE } from '../../../lib/constants';
import FadeIn from '../../../components/ui/FadeIn';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <FadeIn className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-50">
            <ShoppingBag className="h-7 w-7 text-gray-300" />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Your bag is empty</h1>
          <p className="mt-2 text-sm text-gray-500">
            Looks like you haven&apos;t added anything to your bag yet.
          </p>
          <Link
            href="/marketplace"
            className="btn-lift mt-6 inline-flex items-center gap-2 rounded-lg bg-sage-green px-6 py-2.5 text-sm font-medium text-white hover:bg-sage-dark"
          >
            Start shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <FadeIn>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-forest-charcoal">Shopping bag</h1>
          <button
            onClick={clearCart}
            className="text-xs font-medium text-gray-400 hover:text-red-500 transition-colors"
          >
            Clear all
          </button>
        </div>
      </FadeIn>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        {/* Cart items */}
        <div className="lg:col-span-2">
          <div className="divide-y divide-gray-100">
            {items.map((item) => (
              <FadeIn key={item.product.id} direction="none">
                <div className="flex gap-4 py-6 first:pt-0 sm:gap-6">
                  {/* Image */}
                  <Link href={`/product/${item.product.id}`} className="shrink-0">
                    <div className="relative h-24 w-24 overflow-hidden rounded-lg bg-gray-50 sm:h-32 sm:w-32">
                      <ProductImage
                        src={item.product.imageUrls[0] || `https://placehold.co/200x200/F5F7F2/9CAF88?text=Product`}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <Link href={`/product/${item.product.id}`}>
                        <h3 className="text-sm font-medium text-gray-900 hover:text-forest-charcoal line-clamp-1 sm:text-base">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="mt-0.5 text-xs text-gray-400">{item.product.category}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center rounded-md border border-gray-200">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1.5 text-gray-400 hover:text-gray-600 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1.5 text-gray-400 hover:text-gray-600 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-gray-900">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <Link
            href="/marketplace"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-forest-charcoal transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue shopping
          </Link>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <FadeIn delay={100}>
            <div className="sticky top-24 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-gray-900">Order summary</h2>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className={totalPrice >= FREE_SHIPPING_THRESHOLD ? 'text-sage-green font-medium' : ''}>
                    {totalPrice >= FREE_SHIPPING_THRESHOLD ? 'Free' : formatPrice(SHIPPING_COST)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>{formatPrice(Math.round(totalPrice * TAX_RATE))}</span>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <div className="flex justify-between font-semibold text-gray-900">
                    <span>Total</span>
                    <span>
                      {formatPrice(
                        totalPrice +
                        (totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST) +
                        Math.round(totalPrice * TAX_RATE)
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {totalPrice < FREE_SHIPPING_THRESHOLD && (
                <p className="mt-4 text-xs text-gray-400">
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - totalPrice)} more for free shipping
                </p>
              )}

              <Link
                href="/checkout"
                className="btn-lift mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-forest-charcoal py-3 text-sm font-medium text-white hover:bg-forest-charcoal/90"
              >
                Proceed to checkout
                <ArrowRight className="h-4 w-4" />
              </Link>

              {/* Trust */}
              <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-gray-400">
                <span>Secure checkout</span>
                <span>&middot;</span>
                <span>SSL encrypted</span>
                <span>&middot;</span>
                <span>Easy returns</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

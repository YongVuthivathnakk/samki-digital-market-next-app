'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  User,
  Package,
  Heart,
  Settings,
  MapPin,
  CreditCard,
  LogOut,
  ChevronRight,
  Star,
  Truck,
  Check,
} from 'lucide-react';
import ProductImage from '../../components/ui/ProductImage';
import FadeIn from '../../components/ui/FadeIn';
import { formatPrice, SKIN_TYPES } from '../../lib/constants';
import { mockUser, mockOrders, getProductById } from '../../lib/data/mockData';

type Tab = 'orders' | 'wishlist' | 'settings';

const ORDER_STATUS_ICONS: Record<string, { icon: typeof Check; color: string }> = {
  Processing: { icon: Package, color: 'text-amber-500' },
  Shipped: { icon: Truck, color: 'text-blue-500' },
  Delivered: { icon: Check, color: 'text-emerald-500' },
};

export default function AccountPage() {
  const [tab, setTab] = useState<Tab>('orders');
  const user = mockUser;
  const orders = mockOrders;

  const savedProducts = user.savedProducts
    .map((id) => getProductById(id))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <FadeIn>
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              {/* Avatar */}
              <div className="text-center">
                <div className="mx-auto h-20 w-20 overflow-hidden rounded-full bg-gray-100">
                  <ProductImage
                    src={user.avatarUrl || `https://placehold.co/80x80/F5F7F2/9CAF88?text=${user.name.charAt(0)}`}
                    alt={user.name}
                    width={80}
                    height={80}
                    fill={false}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h2 className="mt-3 text-base font-semibold text-gray-900">{user.name}</h2>
                <p className="text-xs text-gray-400">{user.email}</p>
                {user.skinType && (
                  <span className="mt-2 inline-block rounded-full bg-sage-green/10 px-3 py-0.5 text-xs font-medium text-sage-green">
                    {user.skinType} skin
                  </span>
                )}
              </div>

              {/* Stats */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-5">
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-900">{orders.length}</p>
                  <p className="text-[11px] text-gray-400">Orders</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-900">{savedProducts.length}</p>
                  <p className="text-[11px] text-gray-400">Saved</p>
                </div>
              </div>

              {/* Nav */}
              <nav className="mt-5 space-y-1 border-t border-gray-100 pt-5">
                {[
                  { key: 'orders' as Tab, label: 'My Orders', icon: Package },
                  { key: 'wishlist' as Tab, label: 'Wishlist', icon: Heart },
                  { key: 'settings' as Tab, label: 'Settings', icon: Settings },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setTab(item.key)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      tab === item.key
                        ? 'bg-sage-green/8 text-forest-charcoal'
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
                <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-400 hover:text-red-500 transition-colors mt-2">
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </nav>
            </div>
          </FadeIn>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {/* Orders */}
          {tab === 'orders' && (
            <FadeIn direction="none">
              <h1 className="text-xl font-semibold text-forest-charcoal">My Orders</h1>
              <p className="mt-1 text-sm text-gray-500">Track and manage your recent orders.</p>

              <div className="mt-6 space-y-4">
                {orders.map((order) => {
                  const statusInfo = ORDER_STATUS_ICONS[order.status] || { icon: Package, color: 'text-gray-400' };
                  const StatusIcon = statusInfo.icon;

                  return (
                    <div key={order.id} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-900">#{order.id}</span>
                            <span className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700' :
                              order.status === 'Shipped' ? 'bg-blue-50 text-blue-700' :
                              order.status === 'Processing' ? 'bg-amber-50 text-amber-700' :
                              'bg-gray-50 text-gray-600'
                            }`}>
                              <StatusIcon className={`h-3 w-3 ${statusInfo.color}`} />
                              {order.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-gray-400">
                            Placed {order.createdAt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{formatPrice(order.totalAmount)}</span>
                      </div>

                      {/* Items */}
                      <div className="mt-4 divide-y divide-gray-50">
                        {order.items.map((item) => {
                          const product = getProductById(item.productId);
                          return (
                            <div key={item.productId} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                                <ProductImage
                                  src={product?.imageUrls[0] || 'https://placehold.co/56x56/F5F7F2/9CAF88?text=Item'}
                                  alt={product?.name || 'Product'}
                                  width={56}
                                  height={56}
                                  fill={false}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <Link
                                  href={`/product/${item.productId}`}
                                  className="text-sm font-medium text-gray-800 hover:text-forest-charcoal truncate block"
                                >
                                  {product?.name || 'Product'}
                                </Link>
                                <p className="text-xs text-gray-400">Qty: {item.quantity} &middot; {formatPrice(item.priceAtTime)}</p>
                              </div>
                              <ChevronRight className="h-4 w-4 shrink-0 text-gray-300" />
                            </div>
                          );
                        })}
                      </div>

                      {order.estimatedDelivery && order.status !== 'Delivered' && (
                        <p className="mt-3 text-xs text-gray-400 border-t border-gray-50 pt-3">
                          Estimated delivery:{' '}
                          <span className="font-medium text-gray-600">
                            {order.estimatedDelivery.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                          </span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          )}

          {/* Wishlist */}
          {tab === 'wishlist' && (
            <FadeIn direction="none">
              <h1 className="text-xl font-semibold text-forest-charcoal">Wishlist</h1>
              <p className="mt-1 text-sm text-gray-500">Products you&apos;ve saved for later.</p>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
                {savedProducts.map((product) => product && (
                  <Link key={product.id} href={`/product/${product.id}`} className="group">
                    <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-50">
                      <ProductImage
                        src={product.imageUrls[0] || `https://placehold.co/400x400/F5F7F2/9CAF88?text=${encodeURIComponent(product.name.split(' ').slice(0, 2).join('+'))}`}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 50vw, 33vw"
                      />
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm">
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-medium text-gray-900 group-hover:text-forest-charcoal line-clamp-1">{product.name}</h3>
                    {product.rating != null && (
                      <div className="mt-1 flex items-center gap-1">
                        <Star className="h-3 w-3 fill-muted-gold text-muted-gold" />
                        <span className="text-xs text-gray-500">{product.rating}</span>
                      </div>
                    )}
                    <p className="mt-1 text-sm font-semibold text-gray-900">{formatPrice(product.price)}</p>
                  </Link>
                ))}
              </div>

              {savedProducts.length === 0 && (
                <div className="mt-12 text-center">
                  <Heart className="mx-auto h-10 w-10 text-gray-200" />
                  <p className="mt-3 text-sm text-gray-500">No saved items yet.</p>
                  <Link href="/marketplace" className="mt-2 inline-block text-sm font-medium text-sage-green hover:text-sage-dark">
                    Browse marketplace
                  </Link>
                </div>
              )}
            </FadeIn>
          )}

          {/* Settings */}
          {tab === 'settings' && (
            <FadeIn direction="none">
              <h1 className="text-xl font-semibold text-forest-charcoal">Account Settings</h1>
              <p className="mt-1 text-sm text-gray-500">Manage your profile and preferences.</p>

              <div className="mt-6 space-y-6">
                {/* Profile */}
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-5">
                    <User className="h-4 w-4 text-sage-green" />
                    <h2 className="text-sm font-semibold text-gray-900">Personal information</h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="settingsName" className="mb-1.5 block text-xs font-medium text-gray-600">Full name</label>
                      <input
                        id="settingsName"
                        type="text"
                        defaultValue={user.name}
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      />
                    </div>
                    <div>
                      <label htmlFor="settingsEmail" className="mb-1.5 block text-xs font-medium text-gray-600">Email</label>
                      <input
                        id="settingsEmail"
                        type="email"
                        defaultValue={user.email}
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 focus:border-sage-green focus:outline-none focus:ring-1 focus:ring-sage-green/30"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-medium text-gray-600">Skin type</label>
                      <div className="flex flex-wrap gap-2">
                        {SKIN_TYPES.map((type) => (
                          <button
                            key={type}
                            type="button"
                            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                              user.skinType === type
                                ? 'border-sage-green bg-sage-green/10 text-sage-green'
                                : 'border-gray-200 text-gray-400 hover:border-gray-300'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button className="btn-lift mt-5 rounded-lg bg-sage-green px-5 py-2 text-sm font-medium text-white hover:bg-sage-dark">
                    Save changes
                  </button>
                </div>

                {/* Address */}
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-5">
                    <MapPin className="h-4 w-4 text-sage-green" />
                    <h2 className="text-sm font-semibold text-gray-900">Saved addresses</h2>
                  </div>
                  <div className="rounded-lg border border-gray-100 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-800">Home</p>
                        <p className="mt-1 text-sm text-gray-500">
                          123 Bloom Street<br />
                          Los Angeles, CA 90001
                        </p>
                      </div>
                      <span className="rounded-full bg-sage-green/10 px-2 py-0.5 text-[10px] font-medium text-sage-green">
                        Default
                      </span>
                    </div>
                  </div>
                  <button className="mt-3 text-sm font-medium text-sage-green hover:text-sage-dark transition-colors">
                    + Add new address
                  </button>
                </div>

                {/* Payment */}
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-5">
                    <CreditCard className="h-4 w-4 text-sage-green" />
                    <h2 className="text-sm font-semibold text-gray-900">Payment methods</h2>
                  </div>
                  <div className="rounded-lg border border-gray-100 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-14 items-center justify-center rounded-md bg-gray-50 text-xs font-bold text-gray-500">
                        VISA
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">Visa ending in 4242</p>
                        <p className="text-xs text-gray-400">Expires 12/27</p>
                      </div>
                    </div>
                  </div>
                  <button className="mt-3 text-sm font-medium text-sage-green hover:text-sage-dark transition-colors">
                    + Add payment method
                  </button>
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </div>
  );
}

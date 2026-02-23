'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  DollarSign,
  Package,
  ShoppingCart,
  Star,
  TrendingUp,
  TrendingDown,
  Eye,
  MoreHorizontal,
  Plus,
  ArrowUpRight,
  BarChart3,
  Settings,
  LogOut,
  Store,
  Bell,
  Search,
} from 'lucide-react';
import FadeIn from '../../components/ui/FadeIn';
import { formatPrice } from '../../lib/constants';
import { mockDashboardStats } from '../../lib/data/mockData';

const SIDEBAR_LINKS = [
  { label: 'Overview', icon: BarChart3, active: true },
  { label: 'Products', icon: Package },
  { label: 'Orders', icon: ShoppingCart },
  { label: 'Analytics', icon: TrendingUp },
  { label: 'Store', icon: Store },
  { label: 'Settings', icon: Settings },
];

const STATUS_COLORS: Record<string, string> = {
  Processing: 'bg-amber-50 text-amber-700',
  Shipped: 'bg-blue-50 text-blue-700',
  Delivered: 'bg-emerald-50 text-emerald-700',
  Cancelled: 'bg-red-50 text-red-600',
};

export default function SellerDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const stats = mockDashboardStats;

  const cards = [
    {
      label: 'Total Revenue',
      value: formatPrice(stats.totalRevenue),
      change: stats.revenueChange,
      icon: DollarSign,
      color: 'bg-sage-green/10 text-sage-green',
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders.toString(),
      change: stats.ordersChange,
      icon: ShoppingCart,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Products',
      value: stats.totalProducts.toString(),
      change: null,
      icon: Package,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Avg Rating',
      value: stats.averageRating.toFixed(1),
      change: null,
      icon: Star,
      color: 'bg-muted-gold/10 text-muted-gold',
    },
  ];

  // Simple bar chart using relative heights
  const maxRevenue = Math.max(...stats.monthlyRevenue.map((m) => m.revenue));

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar — desktop */}
      <aside className="hidden w-60 shrink-0 border-r border-gray-100 bg-white lg:block">
        <div className="flex h-full flex-col px-4 py-6">
          <div className="mb-8 flex items-center gap-2.5 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-charcoal text-xs font-bold text-white">
              GT
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Glow Theory</p>
              <p className="text-[11px] text-gray-400">Seller Dashboard</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {SIDEBAR_LINKS.map((link) => (
              <button
                key={link.label}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  link.active
                    ? 'bg-sage-green/8 text-forest-charcoal'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </button>
            ))}
          </nav>

          <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-red-500 transition-colors">
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile sidebar toggle */}
      {sidebarOpen && (
        <div className="fixed inset-0 top-[65px] z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <div className="absolute inset-0 bg-black/30" />
          <aside className="absolute left-0 top-0 h-full w-60 border-r border-gray-100 bg-white shadow-xl">
            <div className="flex h-full flex-col px-4 py-6">
              <div className="mb-8 flex items-center gap-2.5 px-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-charcoal text-xs font-bold text-white">GT</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Glow Theory</p>
                  <p className="text-[11px] text-gray-400">Seller Dashboard</p>
                </div>
              </div>
              <nav className="flex-1 space-y-1">
                {SIDEBAR_LINKS.map((link) => (
                  <button
                    key={link.label}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      link.active ? 'bg-sage-green/8 text-forest-charcoal' : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-[65px] z-10 flex items-center justify-between border-b border-gray-100 bg-white/95 px-4 py-3 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-md p-1.5 text-gray-400 hover:text-gray-600 lg:hidden"
              aria-label="Open sidebar"
            >
              <BarChart3 className="h-5 w-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders, products..."
                className="w-56 rounded-lg border border-gray-200 bg-gray-50/80 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sage-green focus:bg-white focus:outline-none focus:ring-1 focus:ring-sage-green/30"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative rounded-lg p-2 text-gray-400 hover:text-gray-600 transition-colors" aria-label="Notifications">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-sage-green" />
            </button>
            <Link
              href="/seller/seller_001"
              className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:text-forest-charcoal transition-colors"
            >
              <Eye className="h-4 w-4" />
              <span className="hidden sm:inline">View store</span>
            </Link>
          </div>
        </div>

        <div className="px-4 py-6 sm:px-6 lg:py-8">
          {/* Welcome */}
          <FadeIn>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-xl font-semibold text-forest-charcoal sm:text-2xl">
                  Good afternoon, Glow Theory
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Here&apos;s what&apos;s happening with your store today.
                </p>
              </div>
              <button className="btn-lift flex items-center gap-2 self-start rounded-lg bg-sage-green px-4 py-2.5 text-sm font-medium text-white hover:bg-sage-dark">
                <Plus className="h-4 w-4" />
                Add product
              </button>
            </div>
          </FadeIn>

          {/* Stat cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card, i) => (
              <FadeIn key={card.label} delay={i * 80}>
                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                      {card.label}
                    </span>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.color}`}>
                      <card.icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 text-2xl font-semibold text-gray-900">{card.value}</p>
                  {card.change != null && (
                    <div className="mt-1 flex items-center gap-1 text-xs">
                      {card.change >= 0 ? (
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                      )}
                      <span className={card.change >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                        {card.change > 0 ? '+' : ''}{card.change}%
                      </span>
                      <span className="text-gray-400">vs last month</span>
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-5">
            {/* Revenue chart */}
            <FadeIn className="xl:col-span-3">
              <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-gray-900">Revenue</h2>
                  <span className="text-xs text-gray-400">Last 6 months</span>
                </div>
                <div className="mt-6 flex items-end gap-3" style={{ height: '180px' }}>
                  {stats.monthlyRevenue.map((m) => (
                    <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t-md bg-sage-green/20 transition-all hover:bg-sage-green/40"
                        style={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                      />
                      <span className="text-[11px] text-gray-400">{m.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Top products */}
            <FadeIn className="xl:col-span-2" delay={100}>
              <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <h2 className="text-sm font-semibold text-gray-900">Top products</h2>
                <div className="mt-4 space-y-4">
                  {stats.topProducts.map((p, i) => (
                    <div key={p.name} className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-50 text-xs font-semibold text-gray-500">
                        {i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.sales} sold</p>
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {formatPrice(p.revenue)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Recent orders */}
          <FadeIn className="mt-6">
            <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
              <div className="flex items-center justify-between p-5 pb-0">
                <h2 className="text-sm font-semibold text-gray-900">Recent orders</h2>
                <button className="flex items-center gap-1 text-xs font-medium text-sage-green hover:text-sage-dark transition-colors">
                  View all
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-left">
                      <th className="px-5 pb-3 text-xs font-medium text-gray-400">Order</th>
                      <th className="px-5 pb-3 text-xs font-medium text-gray-400">Customer</th>
                      <th className="hidden px-5 pb-3 text-xs font-medium text-gray-400 sm:table-cell">Product</th>
                      <th className="px-5 pb-3 text-xs font-medium text-gray-400">Amount</th>
                      <th className="px-5 pb-3 text-xs font-medium text-gray-400">Status</th>
                      <th className="px-5 pb-3 text-xs font-medium text-gray-400"><span className="sr-only">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {stats.recentOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-5 py-3.5 font-medium text-gray-800">{order.id}</td>
                        <td className="px-5 py-3.5 text-gray-600">{order.customer}</td>
                        <td className="hidden px-5 py-3.5 text-gray-600 sm:table-cell">
                          <span className="truncate block max-w-40">{order.product}</span>
                        </td>
                        <td className="px-5 py-3.5 font-medium text-gray-800">{formatPrice(order.amount)}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[order.status] || 'bg-gray-50 text-gray-600'}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <button className="text-gray-300 hover:text-gray-500 transition-colors" aria-label={`More options for ${order.id}`}>
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

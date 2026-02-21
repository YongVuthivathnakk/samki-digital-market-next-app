"use client";
import { useState } from "react";
import {
  ChartNoAxesCombined,
  Package,
  ShoppingCart,
  Users, 
  CreditCard, 
  Settings, 
  ChartBar, 
  Search, 
  Bell, 
  DollarSign,
  Plus,
  Eye,
  TrendingUp,
  Megaphone,
} from 'lucide-react';
import SidebarCard from './component/SidebarCard';
import StatCard from './component/StatCard';
import QuickActionsCard from './component/QuickActionsCard';
import RecentOrderContainer from './component/RecentOrderContainer';
import TopProductContainer from './component/TopProductContainer';

export default function Home() {

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <aside className="w-64 bg-[#00725B] text-white transition-all duration-300 flex flex-col">
        {/* Logo Header*/}
        <div className="p-6 flex items-center gap-3 border-t border-teal-600">
          <img src="./favicon.ico" alt="" className="w-10 h-10" />
          <div>
            <h1 className="text-lg font-bold">Samaki DG</h1>
            <p className="text-xs text-teal-200">Market</p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1">
          <div className="ml-3 p-3 rounded-lg bg-teal-700 hover:ml-3 transition cursor-pointer flex items-center gap-3">
            <ChartNoAxesCombined />
            <span>Dashboard</span>
          </div>
          <SidebarCard icon={<Package />} label="Products" />
          <SidebarCard icon={<ShoppingCart />} label="Orders" />
          <SidebarCard icon={<Users />} label="Customers" />
          <SidebarCard icon={<ChartBar />} label="Analytics" />
          <SidebarCard icon={<CreditCard />} label="Payments" />
          <SidebarCard icon={<Settings />} label="Settings" />
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-teal-700">
          <div className="bg-teal-700 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <img src="./favicon.ico" alt="" className="w-10 h-10 rounded-full" />
              <div>
                <p className="text-sm font-semibold">Vathanak</p>
                <p className="text-xs text-teal-200">Seller Account</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-gray-50 overflow-y-auto flex flex-col">
        {/* Top Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Welcome back, Vathanak!</h2>
            <p className="text-gray-600 text-sm">Here's what's happening with your store today</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products, orders..."
                className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-teal-600"
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            </div>
            <button className="relative p-2 rounded-lg hover:bg-gray-200 transition">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<DollarSign className="w-8 h-8" />}
            title="Total Revenue"
            value="$0"
            change="↑ last 30 from last month"
            changeType="positive"
            bgColor="bg-green-100"
            iconColor="text-green-600"
          />
          <StatCard
            icon={<ShoppingCart className="w-8 h-8" />}
            title="Total Orders"
            value="1"
            change="↑ +100% from last month"
            changeType="positive"
            bgColor="bg-blue-100"
            iconColor="text-blue-600"
          />
          <StatCard
            icon={<Package className="w-8 h-8" />}
            title="Active Products"
            value="-10"
            change="↓ -21% from last month"
            changeType="negative"
            bgColor="bg-orange-100"
            iconColor="text-orange-600"
          />
          <StatCard
            icon={<ChartBar className="w-8 h-8" />}
            title="Avg. Rating"
            value="2.8"
            change="↑ +0.3 from last month"
            changeType="positive"
            bgColor="bg-purple-100"
            iconColor="text-purple-600"
          />
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-4">
            <QuickActionsCard
              icon={<Plus className="w-6 h-6" />}
              label="Add Product"
              bgColor="bg-teal-500"
            />
            <QuickActionsCard
              icon={<Eye className="w-6 h-6" />}
              label="View Orders"
              bgColor="bg-teal-700"
            />
            <QuickActionsCard
              icon={<TrendingUp className="w-6 h-6" />}
              label="Analytics"
              bgColor="bg-blue-600"
            />
            <QuickActionsCard
              icon={<Megaphone className="w-6 h-6" />}
              label="Promote"
              bgColor="bg-purple-600"
            />
          </div>
        </div>

        {/* Recent Orders and Top Products */}
        <div className="grid grid-cols-3 gap-8 flex-1 min-h-0">
          <div className="col-span-2 min-h-0 overflow-hidden">
            <RecentOrderContainer />
          </div>
          <div className="min-h-0 overflow-hidden">
            <TopProductContainer />
          </div>
        </div>
      </main>
    </div>
  );
}

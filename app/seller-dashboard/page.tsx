"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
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
  LogOut,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import SidebarCard from "./components/SidebarCard";
import StatCard from "./components/StatCard";
import QuickActionsCard from "./components/QuickActionsCard";
import RecentOrderContainer from "./components/RecentOrderContainer";
import TopProductContainer from "./components/TopProductContainer";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
};

export default function SellerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const router = useRouter();

  return (
    <div className="flex h-screen bg-cream-white dark:bg-zinc-950 text-forest-charcoal dark:text-zinc-100">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="w-64 bg-gradient-to-b from-[#00725B] to-[#005447] text-white overflow-hidden flex flex-col shadow-lg"
      >
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-4 border-b border-white/10"
        >
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.back()}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-white font-medium focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <ArrowLeft size={18} />
            Back
          </motion.button>
        </motion.div>

        {/* Logo Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 flex items-center gap-3 border-b border-white/10"
        >
          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
            <ShoppingCart size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Samki DG</h1>
            <p className="text-xs text-white/70">Market</p>
          </div>
        </motion.div>

        {/* Navigation Items */}
        <motion.nav
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 p-4 space-y-2"
        >
          <motion.div
            variants={itemVariants}
            className="p-3 rounded-lg bg-white/20 hover:bg-white/30 transition-colors cursor-pointer flex items-center gap-3 font-medium"
          >
            <ChartNoAxesCombined size={20} />
            <span>Dashboard</span>
          </motion.div>
          <motion.div variants={itemVariants}>
            <SidebarCard icon={<Package size={20} />} label="Products" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SidebarCard icon={<ShoppingCart size={20} />} label="Orders" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SidebarCard icon={<Users size={20} />} label="Customers" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SidebarCard icon={<ChartBar size={20} />} label="Analytics" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SidebarCard icon={<CreditCard size={20} />} label="Payments" />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SidebarCard icon={<Settings size={20} />} label="Settings" />
          </motion.div>
        </motion.nav>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-4 border-t border-white/20"
        >
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 hover:bg-white/30 transition-colors cursor-pointer">
            <div className="flex items-center gap-3 justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center">
                  <span className="text-sm font-bold">V</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">Vathanak</p>
                  <p className="text-xs text-white/80 truncate">Seller</p>
                </div>
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full mt-3 flex items-center justify-center gap-2 py-2 text-xs font-medium text-white/80 hover:text-white transition-colors"
          >
            <LogOut size={16} />
            Logout
          </motion.button>
        </motion.div>
      </motion.aside>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
         className="flex-1 p-6 sm:p-8 bg-cream-white dark:bg-zinc-950 overflow-y-auto flex flex-col"
      >
        {/* Top Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between mb-8"
        >
          <motion.div variants={itemVariants}>
             <h2 className="text-3xl sm:text-4xl font-bold text-forest-charcoal dark:text-zinc-100">
              Welcome back, Vathanak!
             </h2>
             <p className="text-forest-charcoal/60 dark:text-zinc-400 text-sm mt-1">
              Here's what's happening with your store today
            </p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3"
          >
            <div className="relative hidden sm:block">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-forest-charcoal/40 dark:text-zinc-400" />
              <input
                type="text"
                placeholder="Search products, orders..."
                 className="pl-10 pr-4 py-2 rounded-xl border border-sage-light dark:border-zinc-700 bg-white dark:bg-zinc-800 text-forest-charcoal dark:text-zinc-100 placeholder-forest-charcoal/40 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-sage-green dark:focus:ring-sage-light focus:border-transparent transition-all"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
               className="relative p-2.5 rounded-xl hover:bg-sage-light/50 dark:hover:bg-zinc-800 transition-colors"
            >
               <Bell className="w-5 h-5 text-forest-charcoal dark:text-zinc-100" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <motion.div variants={itemVariants}>
            <StatCard
              icon={<DollarSign className="w-8 h-8" />}
              title="Total Revenue"
              value="$0"
              change="↑ last 30 from last month"
              changeType="positive"
              bgColor="bg-green-100"
              iconColor="text-green-600"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              icon={<ShoppingCart className="w-8 h-8" />}
              title="Total Orders"
              value="1"
              change="↑ +100% from last month"
              changeType="positive"
              bgColor="bg-blue-100"
              iconColor="text-blue-600"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              icon={<Package className="w-8 h-8" />}
              title="Active Products"
              value="-10"
              change="↓ -21% from last month"
              changeType="negative"
              bgColor="bg-orange-100"
              iconColor="text-orange-600"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatCard
              icon={<ChartBar className="w-8 h-8" />}
              title="Avg. Rating"
              value="2.8"
              change="↑ +0.3 from last month"
              changeType="positive"
              bgColor="bg-purple-100"
              iconColor="text-purple-600"
            />
          </motion.div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
           <motion.h3 variants={itemVariants} className="text-xl font-bold text-forest-charcoal dark:text-zinc-100 mb-4">
            Quick Actions
          </motion.h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
             <motion.div variants={itemVariants}>
               <QuickActionsCard
                 icon={<Plus className="w-6 h-6" />}
                 label="Add Product"
                 bgColor="bg-[#2ECC71]"
               />
             </motion.div>
             <motion.div variants={itemVariants}>
               <QuickActionsCard
                 icon={<Eye className="w-6 h-6" />}
                 label="View Orders"
                 bgColor="bg-[#1ABC9C]"
               />
             </motion.div>
             <motion.div variants={itemVariants}>
               <QuickActionsCard
                 icon={<TrendingUp className="w-6 h-6" />}
                 label="Analytics"
                 bgColor="bg-[#E74C3C]"
               />
             </motion.div>
             <motion.div variants={itemVariants}>
               <QuickActionsCard
                 icon={<Megaphone className="w-6 h-6" />}
                 label="Promote"
                 bgColor="bg-[#3498DB]"
               />
             </motion.div>
           </div>
        </motion.div>

        {/* Recent Orders and Top Products */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0"
        >
          <motion.div variants={itemVariants} className="lg:col-span-2 min-h-0 overflow-hidden">
            <RecentOrderContainer />
          </motion.div>
          <motion.div variants={itemVariants} className="min-h-0 overflow-hidden">
            <TopProductContainer />
          </motion.div>
        </motion.div>
      </motion.main>
    </div>
  );
}

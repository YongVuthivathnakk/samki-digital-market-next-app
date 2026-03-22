"use client";

import { motion } from "framer-motion";
import {
    ShoppingCart,
    Search,
    ChevronDown,
    Grid3X3,
    Store,
    Gift,
    Heart,
    Headphones,
    User,
    Languages
} from "lucide-react";
import Image from "next/image";
import { useCartStore } from "../store/cart-store";
import { AnimatedNumber } from "./animated-number";

const navItems = [
    { icon: Grid3X3, label: "Browse", labelKh: "ប្រភេទទំនិញ" },
    { icon: Store, label: "Food", labelKh: "អាហារសម្រន់" },
    { icon: Gift, label: "Drinks", labelKh: "ភេសជ្ជៈ" },
    { icon: Heart, label: "Clothes", labelKh: "សម្លៀកបំពាក់" },
    { icon: Headphones, label: "Others", labelKh: "គ្រឿងទេស" },
];

export function CartHeader() {
    const { getItemCount } = useCartStore();
    const itemCount = getItemCount();

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="sticky top-0 z-50 bg-white dark:bg-zinc-900/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800"
        >
            {/* Top Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 sm:h-18 gap-4">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 250, damping: 25 }}
                        className="flex items-center gap-3 flex-shrink-0"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            className="cursor-pointer"
                        >
                            <Image
                                src="/SamkiLogo.svg"
                                alt="Samki"
                                width={130}
                                height={40}
                                className="h-8 sm:h-9 w-auto"
                                priority
                            />
                        </motion.div>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex-1 max-w-xl hidden sm:flex items-center"
                    >
                        <div className="relative flex-1 flex items-center">
                            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden 
                              bg-gray-50 dark:bg-zinc-800 focus-within:border-emerald-600/50 focus-within:bg-white dark:bg-zinc-900 
                              focus-within:ring-2 focus-within:ring-emerald-600/20 transition-all duration-200 w-full">
                                <button className="flex items-center gap-1 px-3 py-2.5 text-xs font-medium text-gray-600 dark:text-zinc-400 
                                   bg-white dark:bg-zinc-900 border-r border-gray-200 hover:bg-gray-50 dark:bg-zinc-800 transition-colors flex-shrink-0">
                                    <span className="hidden md:inline">All</span>
                                    <ChevronDown size={12} />
                                </button>
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    className="flex-1 px-3 py-2.5 text-sm bg-transparent outline-none placeholder:text-gray-400 min-w-0"
                                />
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.92 }}
                                    className="p-2.5 bg-emerald-600 text-white hover:bg-emerald-700 
                             transition-colors flex-shrink-0 focus:outline-none 
                             focus-visible:ring-2 focus-visible:ring-emerald-600/50"
                                >
                                    <Search size={16} />
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Actions */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex items-center gap-2 sm:gap-3 flex-shrink-0"
                    >
                        {/* Language Selector */}
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.95 }}
                            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium 
                         text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:text-zinc-100 rounded-lg hover:bg-gray-50 dark:bg-zinc-800 
                         transition-all duration-200 focus:outline-none focus-visible:ring-2 
                         focus-visible:ring-emerald-600/50"
                        >
                            <span className="text-sm"><Languages /></span>
                            <span>ភាសាខ្មែរ</span>
                            <ChevronDown size={12} />
                        </motion.button>

                        {/* Cart Icon */}
                        <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            className="relative p-2 text-gray-600 dark:text-zinc-400 hover:text-emerald-600 transition-colors 
                         rounded-xl hover:bg-emerald-700/5 focus:outline-none focus-visible:ring-2 
                         focus-visible:ring-emerald-600/50"
                        >
                            <ShoppingCart size={22} />
                            {itemCount > 0 && (
                                <motion.span
                                    key={itemCount}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-emerald-600 text-white 
                             rounded-full text-[10px] font-bold flex items-center justify-center 
                             shadow-sm"
                                >
                                    {itemCount > 9 ? "9+" : itemCount}
                                </motion.span>
                            )}
                        </motion.button>

                        {/* User Icon */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 text-gray-500 dark:text-zinc-500 hover:text-gray-700 rounded-xl hover:bg-gray-50 dark:bg-zinc-800 
                         transition-all duration-200 focus:outline-none focus-visible:ring-2 
                         focus-visible:ring-emerald-600/50"
                        >
                            <User size={22} />
                        </motion.button>
                    </motion.div>
                </div>
            </div>

            {/* Category Nav */}
            <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bg-emerald-600 overflow-hidden"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center items-center gap-1 overflow-x-auto scrollbar-hide py-1">
                        {navItems.map((item, i) => (
                            <motion.button
                                key={item.label}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + i * 0.05 }}
                                whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-1.5 px-5 py-2 text-white/90 hover:text-white 
                           text-s font-medium rounded-lg transition-colors whitespace-nowrap
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                            >
                                <item.icon size={14} strokeWidth={1.8} />
                                <span className="hidden sm:inline">{item.labelKh}</span>
                                <span className="sm:hidden">{item.label}</span>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.header>
    );
}

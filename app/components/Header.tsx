"use client";

import Image from 'next/image';
import { Search, ShoppingCart, User, Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { label: 'ទំព័រដើម', href: '#' },
        { label: 'អង្ករ', href: '#' },
        { label: 'គ្រឿងទេស', href: '#' },
        { label: 'ភេសជ្ជៈ', href: '#' }
    ];

    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
            <div className="max-w-[1600px] mx-auto px-4 lg:px-12">
                <div className="flex items-center justify-between py-4 gap-6">
                    {/* Logo */}
                    <motion.a
                        href="#"
                        className="flex items-center gap-3 group flex-shrink-0"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Image 
                            src="/Group5.svg" 
                            alt="Logo" 
                            width={80} 
                            height={80}
                            className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24"
                            sizes="(max-width: 768px) 64px, (max-width: 1024px) 80px, 96px"
                            priority
                        />
                        {/* <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                            ស
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900">Samki</div>
                            <div className="text-xs text-emerald-700 font-medium">Premium Store</div>
                        </div> */}
                    </motion.a>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navItems.map((item) => (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-emerald-700 rounded-lg transition-colors relative"
                                whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.05)' }}
                            >
                                {item.label}
                            </motion.a>
                        ))}
                    </nav>

                    {/* Search */}
                    <div className="hidden md:block flex-1 max-w-xl">
                        <motion.div className="relative" whileFocus={{ scale: 1.02 }}>
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="ស្វែងរក..."
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                            />
                        </motion.div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2">
                        <motion.button
                            className="hidden md:flex items-center justify-center w-11 h-11 hover:bg-gray-100 rounded-xl transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Heart className="w-5 h-5 text-gray-700" />
                        </motion.button>
                        <motion.button
                            className="relative flex items-center justify-center w-11 h-11 hover:bg-gray-100 rounded-xl transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ShoppingCart className="w-5 h-5 text-gray-700" />
                            <motion.span
                                className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                            >
                                0
                            </motion.span>
                        </motion.button>
                        <motion.button
                            className="hidden md:flex items-center justify-center w-11 h-11 hover:bg-gray-100 rounded-xl transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <User className="w-5 h-5 text-gray-700" />
                        </motion.button>
                        <motion.button
                            className="lg:hidden flex items-center justify-center w-11 h-11 hover:bg-gray-100 rounded-xl transition-colors"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </motion.button>
                    </div>
                </div>

                {/* Mobile Search */}
                <AnimatePresence>
                    {!isMenuOpen && (
                        <motion.div
                            className="md:hidden pb-4"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="ស្វែងរក..."
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}

"use client";

import { ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export function StickyCartBar() {
    return (
        <motion.div
            className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200 shadow-2xl z-50"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
            <div className="px-4 py-4">
                <motion.div
                    className="flex items-center justify-between gap-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500 font-medium">Total Price</span>
                        <motion.div
                            className="flex items-baseline gap-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <span className="text-2xl font-bold text-emerald-700">
                                152,900<span className="text-lg">៛</span>
                            </span>
                            <span className="text-sm text-gray-500">/ $37.30</span>
                        </motion.div>
                    </div>
                    <div className="flex gap-2">
                        <motion.button
                            className="p-3 border-2 border-gray-300 rounded-xl hover:border-red-400 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Heart className="w-5 h-5 text-gray-600" />
                        </motion.button>
                        <motion.button
                            className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ShoppingCart className="w-5 h-5" />
                            <span className="whitespace-nowrap">Add to Cart</span>
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

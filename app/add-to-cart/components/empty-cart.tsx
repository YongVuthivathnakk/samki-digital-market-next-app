"use client";

import { motion } from "framer-motion";
import { ShoppingCart, ArrowRight, Package } from "lucide-react";

export function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="flex flex-col items-center justify-center py-16 sm:py-24 px-6"
    >
      {/* Animated Cart Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 15,
          delay: 0.1,
        }}
        className="relative mb-8"
      >
        <motion.div
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative"
        >
          <div className="w-28 h-28 rounded-full bg-emerald-600/8 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-emerald-600/12 flex items-center justify-center">
              <ShoppingCart size={36} className="text-emerald-600/60" strokeWidth={1.5} />
            </div>
          </div>

          {/* Floating particles */}
          <motion.div
            animate={{
              y: [-2, -12, -2],
              opacity: [0.4, 0.8, 0.4],
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3,
            }}
            className="absolute -top-1 -right-1"
          >
            <Package size={14} className="text-emerald-600/30" />
          </motion.div>
          <motion.div
            animate={{
              y: [-2, -10, -2],
              opacity: [0.3, 0.7, 0.3],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            }}
            className="absolute top-2 -left-3"
          >
            <Package size={10} className="text-emerald-600/25" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Text */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-zinc-100 mb-2"
      >
        Your cart is empty
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="text-sm text-gray-500 dark:text-zinc-500 text-center max-w-xs mb-8 leading-relaxed"
      >
        Looks like you haven&apos;t added any products yet. Discover our amazing
        products and start shopping!
      </motion.p>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, type: "spring", stiffness: 200, damping: 20 }}
        whileHover={{
          scale: 1.04,
          y: -2,
          boxShadow: "0 10px 30px -5px rgba(80, 180, 152, 0.35)",
        }}
        whileTap={{ scale: 0.96, y: 0 }}
        className="group px-8 py-3.5 bg-emerald-600 text-white 
                   font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/20 
                   hover:shadow-xl hover:shadow-emerald-600/30 transition-shadow duration-300
                   flex items-center gap-2 focus:outline-none focus-visible:ring-2 
                   focus-visible:ring-emerald-600/50 focus-visible:ring-offset-2"
      >
        Continue Shopping
        <motion.div
          className="inline-flex"
          animate={{ x: [0, 4, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowRight size={16} />
        </motion.div>
      </motion.button>
    </motion.div>
  );
}

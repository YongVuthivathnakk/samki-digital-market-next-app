"use client";

import { motion } from "framer-motion";

export function CartItemSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex gap-4 p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm"
    >
      <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
        <div className="skeleton-shimmer w-full h-full" />
      </div>
      <div className="flex-1 space-y-3 py-1">
        <div className="skeleton-shimmer h-4 w-3/4 rounded-lg" />
        <div className="skeleton-shimmer h-3 w-1/2 rounded-lg" />
        <div className="flex items-center justify-between mt-2">
          <div className="skeleton-shimmer h-8 w-24 rounded-lg" />
          <div className="skeleton-shimmer h-5 w-16 rounded-lg" />
        </div>
      </div>
    </motion.div>
  );
}

export function CartSummarySkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm p-6 space-y-4"
    >
      <div className="skeleton-shimmer h-6 w-1/2 rounded-lg" />
      <div className="space-y-3">
        <div className="flex justify-between">
          <div className="skeleton-shimmer h-4 w-20 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-16 rounded-lg" />
        </div>
        <div className="flex justify-between">
          <div className="skeleton-shimmer h-4 w-28 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-16 rounded-lg" />
        </div>
        <div className="flex justify-between">
          <div className="skeleton-shimmer h-4 w-16 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-16 rounded-lg" />
        </div>
      </div>
      <div className="skeleton-shimmer h-px w-full rounded" />
      <div className="flex justify-between">
        <div className="skeleton-shimmer h-6 w-24 rounded-lg" />
        <div className="skeleton-shimmer h-6 w-20 rounded-lg" />
      </div>
      <div className="skeleton-shimmer h-12 w-full rounded-xl" />
    </motion.div>
  );
}

"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Trash2,
  Check,
  ChevronLeft,
  Store,
  MapPin,
  Truck,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { useCart } from "@/app/landing-page/components/providers/CartProvider";
import { CartHeader } from "./components/cart-header";
import { CartItemCard } from "./components/cart-item-card";
import { CartSummary } from "./components/cart-summary";
import { EmptyCart } from "./components/empty-cart";
import { RecommendedProducts } from "./components/recommended-products";
import { CartFooter } from "./components/cart-footer";
import { CartItemSkeleton, CartSummarySkeleton } from "./components/skeleton-loader";
import { toast } from "sonner";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice } =
    useCart();
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Auto-select all items on load
  useEffect(() => {
    if (!isLoading && items.length > 0) {
      setSelectedItems(new Set(items.map((i) => i.product.id)));
    }
  }, [isLoading, items]);

  const toggleSelectItem = useCallback((id: string) => {
    setSelectedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(items.map((i) => i.product.id)));
    }
  }, [items, selectedItems.size]);

  const handleDeleteSelected = useCallback(() => {
    const count = selectedItems.size;
    if (count === 0) return;
    selectedItems.forEach((id) => removeFromCart(id));
    setSelectedItems(new Set());
    toast.success(`Removed ${count} ${count === 1 ? "item" : "items"}`, {
      icon: <Trash2 size={16} />,
    });
  }, [selectedItems, removeFromCart]);

  if (!mounted) return null;

  const allSelected = items.length > 0 && selectedItems.size === items.length;

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 dark:bg-zinc-950">
      <CartHeader />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumb & Title */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <motion.button
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 hover:text-emerald-600 transition-colors 
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 rounded-lg px-1 py-0.5"
            >
              <ChevronLeft size={14} />
              <span>Back</span>
            </motion.button>
            <span className="text-gray-300">/</span>
            <span className="text-gray-400">Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-emerald-600 font-medium">Cart</span>
          </div>

          <div className="flex items-center justify-between">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 250, damping: 25 }}
              className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-3"
            >
              <ShoppingCart
                size={28}
                className="text-emerald-600"
                strokeWidth={2}
              />
              Shopping Cart
              <AnimatePresence mode="wait">
                {!isLoading && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="text-sm font-medium text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-full"
                  >
                    {totalItems} {totalItems === 1 ? "item" : "items"}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.h1>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            /* Loading State */
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2 space-y-3">
                {[1, 2, 3].map((i) => (
                  <CartItemSkeleton key={i} />
                ))}
              </div>
              <div className="lg:col-span-1">
                <CartSummarySkeleton />
              </div>
            </motion.div>
          ) : items.length === 0 ? (
            /* Empty State */
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmptyCart />
            </motion.div>
          ) : (
            /* Cart Content */
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Cart Items Column */}
              <div className="lg:col-span-2 space-y-4">
                {/* Seller Group Header */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 overflow-hidden"
                >
                  {/* Select All & Seller Info */}
                  <div className="px-4 sm:px-5 py-3 border-b border-gray-50 dark:border-zinc-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={toggleSelectAll}
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 focus-visible:ring-offset-2
                        ${
                          allSelected
                            ? "bg-emerald-600 border-emerald-600"
                            : "border-gray-300 dark:border-zinc-600 hover:border-emerald-600/60"
                        }`}
                        aria-label={allSelected ? "Deselect all" : "Select all"}
                      >
                        <AnimatePresence mode="wait">
                          {allSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 25,
                              }}
                            >
                              <Check
                                size={12}
                                className="text-white"
                                strokeWidth={3}
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>

                      <div className="flex items-center gap-2">
                        <Store size={16} className="text-emerald-600" />
                        <span className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
                          SamkiDGMarket
                        </span>
                      </div>
                    </div>

                    <AnimatePresence>
                      {selectedItems.size > 0 && (
                        <motion.button
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={handleDeleteSelected}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-500 
                                   bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-950/50 rounded-lg transition-colors
                                   focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50"
                        >
                          <Trash2 size={12} />
                          Delete ({selectedItems.size})
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Cart Items List */}
                  <div className="divide-y divide-gray-50 dark:divide-zinc-800">
                    <AnimatePresence mode="popLayout">
                      {items.map((item, index) => (
                        <CartItemCard
                          key={item.product.id}
                          item={item}
                          index={index}
                          isSelected={selectedItems.has(item.product.id)}
                          onToggleSelect={toggleSelectItem}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* Shipping Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 p-4 sm:p-5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={16} className="text-emerald-600" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
                      Delivery Address
                    </h3>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-emerald-600/5 dark:bg-emerald-950/20 rounded-xl border border-emerald-600/10 dark:border-emerald-900/30">
                    <Truck
                      size={18}
                      className="text-emerald-600 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Phnom Penh, Cambodia
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <Clock
                          size={12}
                          className="text-emerald-600/60"
                        />
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Estimated delivery: 2-4 business days
                        </span>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      className="ml-auto px-3 py-1.5 text-xs font-medium text-emerald-600 border border-emerald-600/30 
                               rounded-lg hover:bg-emerald-700/5 dark:hover:bg-emerald-950/20 transition-colors flex-shrink-0
                               focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50"
                    >
                      Change
                    </motion.button>
                  </div>
                </motion.div>

                {/* Recommended Products */}
                <RecommendedProducts />
              </div>

              {/* Summary Column */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-32 space-y-4">
                  <CartSummary />

                  {/* Trust Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 }}
                    className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 p-4 space-y-3"
                  >
                    {[
                      {
                        icon: CheckCircle2,
                        title: "Genuine Products",
                        desc: "100% authentic quality guarantee",
                      },
                      {
                        icon: Truck,
                        title: "Fast Delivery",
                        desc: "Express shipping available",
                      },
                      {
                        icon: MapPin,
                        title: "Nationwide Coverage",
                        desc: "We deliver across Cambodia",
                      },
                    ].map((info, i) => (
                      <motion.div
                        key={info.title}
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.08 }}
                        className="flex items-start gap-3 group"
                      >
                        <div className="p-1.5 bg-emerald-600/8 dark:bg-emerald-950/20 rounded-lg flex-shrink-0 group-hover:bg-emerald-700/15 dark:group-hover:bg-emerald-950/30 transition-colors">
                          <info.icon size={15} className="text-emerald-600" />
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                            {info.title}
                          </h4>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                            {info.desc}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <CartFooter />

      {/* Mobile Sticky Bottom Bar */}
      <AnimatePresence>
        {!isLoading && items.length > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="lg:hidden fixed bottom-0 left-0 right-0 bg-white  dark:bg-zinc-900/95 backdrop-blur-md 
                      border-t border-gray-100 dark:border-zinc-800 px-4 py-3 z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Total ({totalItems} items)
                </p>
                <p className="text-lg font-bold text-emerald-600">
                  ${totalPrice.toFixed(2)}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="flex-1 max-w-[200px] py-3 px-6 bg-emerald-600
                           text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/25 
                           flex items-center justify-center gap-2
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50"
              >
                Checkout
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

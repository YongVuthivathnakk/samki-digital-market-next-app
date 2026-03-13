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
import { useCartStore } from "@/store/cart-store";
import { CartHeader } from "@/components/cart-header";
import { CartItemCard } from "@/components/cart-item-card";
import { CartSummary } from "@/components/cart-summary";
import { EmptyCart } from "@/components/empty-cart";
import { RecommendedProducts } from "@/components/recommended-products";
import { CartFooter } from "@/components/cart-footer";
import { CartItemSkeleton, CartSummarySkeleton } from "@/components/skeleton-loader";
import { toast } from "sonner";

export default function CartPage() {
  const { items, isLoading, setLoading, removeItem, getItemCount } = useCartStore();
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [setLoading]);

  // Auto-select all items on load
  useEffect(() => {
    if (!isLoading && items.length > 0) {
      setSelectedItems(new Set(items.map((i) => i.id)));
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
      setSelectedItems(new Set(items.map((i) => i.id)));
    }
  }, [items, selectedItems.size]);

  const handleDeleteSelected = useCallback(() => {
    const count = selectedItems.size;
    if (count === 0) return;
    selectedItems.forEach((id) => removeItem(id));
    setSelectedItems(new Set());
    toast.success(`Removed ${count} ${count === 1 ? "item" : "items"}`, {
      icon: <Trash2 size={16} />,
    });
  }, [selectedItems, removeItem]);

  if (!mounted) return null;

  const itemCount = getItemCount();
  const allSelected = items.length > 0 && selectedItems.size === items.length;

  return (
    <div className="min-h-screen bg-background">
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
              className="flex items-center gap-1 hover:text-primary transition-colors 
                         focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-lg px-1 py-0.5"
            >
              <ChevronLeft size={14} />
              <span>Back</span>
            </motion.button>
            <span className="text-gray-300">/</span>
            <span className="text-gray-400">Home</span>
            <span className="text-gray-300">/</span>
            <span className="text-primary font-medium">Cart</span>
          </div>

          <div className="flex items-center justify-between">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 250, damping: 25 }}
              className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3"
            >
              <ShoppingCart size={28} className="text-primary" strokeWidth={2} />
              Shopping Cart
              <AnimatePresence mode="wait">
                {!isLoading && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="text-sm font-medium text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full"
                  >
                    {itemCount} {itemCount === 1 ? "item" : "items"}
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
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                >
                  {/* Select All & Seller Info */}
                  <div className="px-4 sm:px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={toggleSelectAll}
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2
                          ${
                            allSelected
                              ? "bg-primary border-primary"
                              : "border-gray-300 hover:border-primary/60"
                          }`}
                        aria-label={allSelected ? "Deselect all" : "Select all"}
                      >
                        <AnimatePresence mode="wait">
                          {allSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              transition={{ type: "spring", stiffness: 500, damping: 25 }}
                            >
                              <Check size={12} className="text-white" strokeWidth={3} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>

                      <div className="flex items-center gap-2">
                        <Store size={16} className="text-primary" />
                        <span className="text-sm font-semibold text-gray-900">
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
                                     bg-red-50 hover:bg-red-100 rounded-lg transition-colors
                                     focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50"
                        >
                          <Trash2 size={12} />
                          Delete ({selectedItems.size})
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Cart Items List */}
                  <div className="divide-y divide-gray-50">
                    <AnimatePresence mode="popLayout">
                      {items.map((item, index) => (
                        <CartItemCard
                          key={item.id}
                          item={item}
                          index={index}
                          isSelected={selectedItems.has(item.id)}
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
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={16} className="text-primary" />
                    <h3 className="text-sm font-semibold text-gray-900">
                      Delivery Address
                    </h3>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-xl border border-primary/10">
                    <Truck size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-700">
                        ចុះន៌ន្រោមរាងចូវត្ល
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <Clock size={12} className="text-primary/60" />
                        <span className="text-xs text-gray-500">
                          Estimated delivery: 2-4 business days
                        </span>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      className="ml-auto px-3 py-1.5 text-xs font-medium text-primary border border-primary/30 
                                 rounded-lg hover:bg-primary/5 transition-colors flex-shrink-0
                                 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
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
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 space-y-3"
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
                        <div className="p-1.5 bg-primary/8 rounded-lg flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                          <info.icon size={15} className="text-primary" />
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-gray-900">
                            {info.title}
                          </h4>
                          <p className="text-[11px] text-gray-500 mt-0.5">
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
            className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md 
                       border-t border-gray-100 px-4 py-3 z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-gray-500">
                  Total ({itemCount} items)
                </p>
                <p className="text-lg font-bold text-primary">
                  ${useCartStore.getState().getTotal().toFixed(2)}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="flex-1 max-w-[200px] py-3 px-6 bg-gradient-to-r from-primary to-primary-dark 
                           text-white font-semibold text-sm rounded-xl shadow-lg shadow-primary/25 
                           flex items-center justify-center gap-2
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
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

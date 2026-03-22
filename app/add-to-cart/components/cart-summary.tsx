"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Loader2,
  Tag,
  Truck,
  ShieldCheck,
  CreditCard,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useCart } from "../../landing-page/components/providers/CartProvider";
import { formatPrice } from "../../landing-page/lib/constants";
import { AnimatedNumber } from "./animated-number";
import { toast } from "sonner";

export function CartSummary() {
  const {
    items,
    totalPrice,
  } = useCart();

  const [showCoupon, setShowCoupon] = useState(false);
  const [couponError, setCouponError] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponCode, setCouponCodeValue] = useState("");
  const [isCheckingOut, setCheckingOut] = useState(false);

  // Calculate totals (prices are in cents)
  const subtotal = totalPrice;
  const shipping = subtotal >= 5000 ? 0 : 599; // FREE_SHIPPING_THRESHOLD & SHIPPING_COST
  const discountAmount = (subtotal * couponDiscount) / 100;
  const total = subtotal - discountAmount + shipping;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase();
    if (code === "SAMKI10") {
      setCouponDiscount(10);
      setCouponError(false);
      toast.success("Coupon applied!", {
        description: "10% discount applied",
        icon: <Tag size={16} />,
      });
    } else if (code === "SAMKI20") {
      setCouponDiscount(20);
      setCouponError(false);
      toast.success("Coupon applied!", {
        description: "20% discount applied",
        icon: <Tag size={16} />,
      });
    } else if (couponCode.length > 0) {
      setCouponError(true);
      toast.error("Invalid coupon code", {
        description: "Please check your coupon and try again",
        icon: <AlertCircle size={16} />,
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 25 }}
      className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 dark:border-zinc-800">
        <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
          <CreditCard size={20} className="text-emerald-600" />
          Order Summary
        </h2>
        <p className="text-xs text-gray-500 dark:text-zinc-500 mt-1">
          {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      <div className="p-6 space-y-4">
        {/* Coupon Section */}
        <div>
          <motion.button
            onClick={() => setShowCoupon(!showCoupon)}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 text-sm text-emerald-600 font-medium 
                       hover:text-emerald-600 transition-colors focus:outline-none 
                       focus-visible:ring-2 focus-visible:ring-emerald-600/50 rounded-lg px-1 py-0.5"
          >
            <Tag size={14} />
            <span>{showCoupon ? "Hide coupon" : "Have a coupon?"}</span>
            <motion.div
              animate={{ rotate: showCoupon ? 90 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ChevronRight size={14} />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {showCoupon && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="overflow-hidden"
              >
                <div className="flex gap-2 mt-3">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCodeValue(e.target.value);
                        setCouponError(false);
                      }}
                      placeholder="Enter coupon code"
                      className={`w-full px-3 py-2.5 text-sm border rounded-xl bg-gray-50 dark:bg-zinc-800 
                                  transition-all duration-200 focus:outline-none focus:ring-2 
                                  focus:bg-white dark:bg-zinc-900 placeholder:text-gray-400
                                  ${
                                    couponError
                                      ? "border-red-300 focus:ring-red-500/30"
                                      : couponDiscount > 0
                                      ? "border-green-300 focus:ring-green-500/30"
                                      : "border-gray-200 focus:ring-emerald-600/30 focus:border-emerald-600/50"
                                  }`}
                    />
                    <AnimatePresence>
                      {couponDiscount > 0 && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          className="absolute right-3 top-1/2 -translate-y-1/2"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-green-500"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    onClick={handleApplyCoupon}
                    className="px-4 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-xl 
                               hover:bg-emerald-700 transition-colors focus:outline-none 
                               focus-visible:ring-2 focus-visible:ring-emerald-600/50 focus-visible:ring-offset-2
                               shadow-sm hover:shadow-md"
                  >
                    Apply
                  </motion.button>
                </div>
                {couponError && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-500 mt-1.5 flex items-center gap-1"
                  >
                    <AlertCircle size={12} />
                    Invalid coupon code
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Price Breakdown */}
        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600 dark:text-zinc-400">Subtotal</span>
            <span className="font-medium text-gray-900 dark:text-zinc-100">
              <AnimatedNumber value={subtotal / 100} prefix="$" decimals={2} />
            </span>
          </div>

          <AnimatePresence>
            {couponDiscount > 0 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="flex justify-between items-center text-sm overflow-hidden"
              >
                <span className="text-green-600 flex items-center gap-1">
                  <Tag size={12} />
                  Discount ({couponDiscount}%)
                </span>
                <span className="font-medium text-green-600">
                  -<AnimatedNumber value={discountAmount / 100} prefix="$" decimals={2} />
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600 dark:text-zinc-400 flex items-center gap-1.5">
              <Truck size={14} className="text-gray-400" />
              Shipping
            </span>
            <span className="font-medium text-gray-900 dark:text-zinc-100">
              {shipping === 0 ? (
                <span className="text-green-600 text-xs font-semibold">
                  FREE
                </span>
              ) : (
                <AnimatedNumber value={shipping / 100} prefix="$" decimals={2} />
              )}
            </span>
          </div>

          {shipping > 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[11px] text-gray-400 flex items-center gap-1"
            >
              <Truck size={11} />
              Free shipping on orders over $500
            </motion.p>
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        {/* Total */}
        <div className="flex justify-between items-center pt-1">
          <span className="text-base font-bold text-gray-900 dark:text-zinc-100">Total</span>
          <motion.div
            key={total}
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <span className="text-xl sm:text-2xl font-bold text-emerald-600">
              <AnimatedNumber value={total / 100} prefix="$" decimals={2} />
            </span>
          </motion.div>
        </div>

        {/* Checkout Button */}
        <motion.button
          whileHover={{
            scale: 1.015,
            y: -2,
            boxShadow: "0 8px 25px -5px rgba(80, 180, 152, 0.4)",
          }}
          whileTap={{ scale: 0.97, y: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          onClick={() => {
            if (items.length === 0) return;
            setCheckingOut(true);
            toast.loading("Processing your order...", { id: "checkout" });
            setTimeout(() => {
              setCheckingOut(false);
              toast.success("Order placed successfully!", {
                id: "checkout",
                description: "Your items are on their way!",
                icon: <CheckCircle2 size={16} />,
              });
            }, 2500);
          }}
          disabled={isCheckingOut || items.length === 0}
          className={`w-full py-3.5 px-6 rounded-xl font-semibold text-white text-sm
                     flex items-center justify-center gap-2 transition-all duration-300
                     focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 focus-visible:ring-offset-2
                      ${
                        isCheckingOut || items.length === 0
                          ? "bg-gray-300 cursor-not-allowed shadow-none"
                          : "bg-emerald-600 shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-600/30"
                      }`}
        >
          <AnimatePresence mode="wait">
            {isCheckingOut ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2"
              >
                <Loader2 size={18} className="animate-spin" />
                <span>Processing...</span>
              </motion.div>
            ) : (
              <motion.div
                key="checkout"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ChevronRight size={16} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-4 pt-3"
        >
          <div className="flex items-center gap-1 text-[11px] text-gray-400">
            <ShieldCheck size={13} className="text-emerald-600/50" />
            Secure Checkout
          </div>
          <div className="w-px h-3 bg-gray-200 dark:bg-zinc-600" />
          <div className="flex items-center gap-1 text-[11px] text-gray-400">
            <Truck size={13} className="text-emerald-600/50" />
            Fast Delivery
          </div>
        </motion.div>

        {/* Payment Methods */}
        <div className="flex items-center justify-center gap-3 pt-1">
          {["Visa", "PayPal", "KHQR", "Master"].map((method, i) => (
            <motion.div
              key={method}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="px-2.5 py-1 bg-gray-50 dark:bg-zinc-800 rounded-md text-[10px] font-medium text-gray-500 dark:text-zinc-500 border border-gray-100 dark:border-zinc-800"
            >
              {method}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

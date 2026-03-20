"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trash2,
  Minus,
  Plus,
  Check,
  Store,
} from "lucide-react";
import { useCart } from "@/app/landing-page/components/providers/CartProvider";
import type { CartItem as CartItemType } from "@/app/landing-page/components/providers/CartProvider";
import { formatPrice } from "@/app/landing-page/lib/constants";
import { AnimatedNumber } from "./animated-number";
import { toast } from "sonner";
import Image from "next/image";

interface CartItemCardProps {
  item: CartItemType;
  index: number;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
}

export function CartItemCard({
  item,
  index,
  isSelected,
  onToggleSelect,
}: CartItemCardProps) {
  const { removeFromCart, updateQuantity } = useCart();
  const [isRemoving, setIsRemoving] = useState(false);
  const [imageHovered, setImageHovered] = useState(false);
  const [incrementPulse, setIncrementPulse] = useState(false);
  const [decrementPulse, setDecrementPulse] = useState(false);
  const [quantityDirection, setQuantityDirection] = useState(0);

  const handleRemove = useCallback(() => {
    setIsRemoving(true);
    setTimeout(() => {
      removeFromCart(item.product.id);
      toast.success("Item removed from cart", {
        description: `${item.product.name} has been removed`,
        icon: <Trash2 size={16} />,
      });
    }, 300);
  }, [item.product.id, item.product.name, removeFromCart]);

  const handleIncrement = useCallback(() => {
    setQuantityDirection(1);
    setIncrementPulse(true);
    updateQuantity(item.product.id, item.quantity + 1);
    setTimeout(() => setIncrementPulse(false), 200);
    toast.success("Quantity updated", {
      description: `${item.product.name} × ${item.quantity + 1}`,
      duration: 1500,
    });
  }, [item.product.id, item.product.name, item.quantity, updateQuantity]);

  const handleDecrement = useCallback(() => {
    if (item.quantity <= 1) return;
    setQuantityDirection(-1);
    setDecrementPulse(true);
    updateQuantity(item.product.id, item.quantity - 1);
    setTimeout(() => setDecrementPulse(false), 200);
    toast.success("Quantity updated", {
      description: `${item.product.name} × ${item.quantity - 1}`,
      duration: 1500,
    });
  }, [item.product.id, item.product.name, item.quantity, updateQuantity]);

  const lineTotal = item.product.price * item.quantity;
  const savings =
    ((item.product.originalPrice || item.product.price) - item.product.price) *
    item.quantity;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{
        opacity: isRemoving ? 0 : 1,
        y: isRemoving ? -20 : 0,
        scale: isRemoving ? 0.8 : 1,
        height: isRemoving ? 0 : "auto",
      }}
      exit={{
        opacity: 0,
        scale: 0.8,
        y: -20,
        height: 0,
        marginBottom: 0,
        padding: 0,
      }}
      transition={{
        layout: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { type: "spring", stiffness: 400, damping: 25 },
        height: { duration: 0.3, delay: 0.1 },
      }}
      className="group relative bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 
                 hover:shadow-md hover:border-gray-200 transition-shadow duration-300 overflow-hidden"
    >
      {/* Selection & Content */}
      <div className="flex items-start gap-3 p-4 sm:p-5">
        {/* Checkbox */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => onToggleSelect(item.product.id)}
          className={`mt-1 flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 focus-visible:ring-offset-2
             ${
               isSelected
                 ? "bg-emerald-600 border-emerald-600"
                 : "border-gray-300 hover:border-emerald-600/60"
             }`}
          aria-label={isSelected ? "Deselect item" : "Select item"}
        >
          <AnimatePresence mode="wait">
            {isSelected && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
              >
                <Check size={12} className="text-white" strokeWidth={3} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Product Image */}
        <motion.div
          className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 dark:bg-zinc-800 cursor-pointer"
          onHoverStart={() => setImageHovered(true)}
          onHoverEnd={() => setImageHovered(false)}
        >
          {item.product.imageUrls && item.product.imageUrls[0] ? (
            <Image
              src={item.product.imageUrls[0]}
              alt={item.product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-emerald-600/5">
              <span className="text-xs text-gray-400">No image</span>
            </div>
          )}
          {savings > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-1 left-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md"
            >
              -
              {Math.round(
                (((item.product.originalPrice || item.product.price) -
                  item.product.price) /
                  (item.product.originalPrice || item.product.price)) *
                  100
              )}
              %
            </motion.div>
          )}
        </motion.div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 dark:text-zinc-100 text-sm sm:text-base truncate leading-tight">
                {item.product.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-1">
                <Store size={12} className="text-emerald-600/60 flex-shrink-0" />
                <span className="text-xs text-gray-500 dark:text-zinc-500 truncate">
                  SamkiDGMarket
                </span>
              </div>
            </div>

            {/* Remove Button */}
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "rgba(239, 68, 68, 0.08)" }}
              whileTap={{ scale: 0.85 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              onClick={handleRemove}
              className="flex-shrink-0 p-2 rounded-xl text-gray-400 hover:text-red-500 
                         transition-colors duration-200 focus:outline-none focus-visible:ring-2 
                         focus-visible:ring-red-500/50 focus-visible:ring-offset-2"
              aria-label="Remove item"
            >
              <Trash2 size={16} />
            </motion.button>
          </div>

          {/* Price & Quantity Row */}
          <div className="flex items-end justify-between mt-3 gap-2">
            {/* Pricing */}
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="text-lg sm:text-xl font-bold text-emerald-600">
                  <AnimatedNumber value={lineTotal / 100} prefix="$" decimals={2} />
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-500 dark:text-zinc-500">
                  {formatPrice(item.product.price)} each
                </span>
                {item.product.originalPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    {formatPrice(item.product.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-0 bg-gray-50 dark:bg-zinc-800 rounded-xl border border-gray-200 overflow-hidden">
              <motion.button
                animate={decrementPulse ? { scale: [1, 1.15, 1] } : {}}
                whileHover={{ backgroundColor: "rgba(80, 180, 152, 0.08)" }}
                whileTap={{ scale: 0.88 }}
                transition={
                  decrementPulse
                    ? { duration: 0.2, ease: "easeInOut" }
                    : { type: "spring", stiffness: 500, damping: 20 }
                }
                onClick={handleDecrement}
                disabled={item.quantity <= 1}
                className={`p-2 sm:p-2.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50
                  ${
                    item.quantity <= 1
                      ? "text-gray-300 cursor-not-allowed opacity-50"
                      : "text-gray-600 dark:text-zinc-400 hover:text-emerald-600"
                  }`}
                aria-label="Decrease quantity"
              >
                <Minus size={14} strokeWidth={2.5} />
              </motion.button>

              <div className="relative w-8 sm:w-10 h-8 flex items-center justify-center overflow-hidden border-x border-gray-200 bg-white dark:bg-zinc-900">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={item.quantity}
                    initial={{
                      y: quantityDirection * 18,
                      opacity: 0,
                      filter: "blur(2px)",
                    }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      y: -quantityDirection * 18,
                      opacity: 0,
                      filter: "blur(2px)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 25,
                    }}
                    className="absolute text-sm font-semibold text-gray-900 dark:text-zinc-100 select-none"
                  >
                    {item.quantity}
                  </motion.span>
                </AnimatePresence>
              </div>

              <motion.button
                animate={incrementPulse ? { scale: [1, 1.15, 1] } : {}}
                whileHover={{ backgroundColor: "rgba(80, 180, 152, 0.08)" }}
                whileTap={{ scale: 0.88 }}
                transition={
                  incrementPulse
                    ? { duration: 0.2, ease: "easeInOut" }
                    : { type: "spring", stiffness: 500, damping: 20 }
                }
                onClick={handleIncrement}
                disabled={item.quantity >= 99}
                className={`p-2 sm:p-2.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50
                  ${
                    item.quantity >= 99
                      ? "text-gray-300 cursor-not-allowed opacity-50"
                      : "text-gray-600 dark:text-zinc-400 hover:text-emerald-600"
                  }`}
                aria-label="Increase quantity"
              >
                <Plus size={14} strokeWidth={2.5} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

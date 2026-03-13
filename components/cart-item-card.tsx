"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trash2,
  Minus,
  Plus,
  Check,
  Store,
  Package,
} from "lucide-react";
import { useCartStore, CartItem } from "@/store/cart-store";
import { AnimatedNumber } from "./animated-number";
import { toast } from "sonner";

interface CartItemCardProps {
  item: CartItem;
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
  const { removeItem, incrementQuantity, decrementQuantity } = useCartStore();
  const [isRemoving, setIsRemoving] = useState(false);
  const [imageHovered, setImageHovered] = useState(false);
  const [incrementPulse, setIncrementPulse] = useState(false);
  const [decrementPulse, setDecrementPulse] = useState(false);
  const [quantityDirection, setQuantityDirection] = useState(0);

  const handleRemove = useCallback(() => {
    setIsRemoving(true);
    setTimeout(() => {
      removeItem(item.id);
      toast.success("Item removed from cart", {
        description: `${item.name} has been removed`,
        icon: <Trash2 size={16} />,
      });
    }, 300);
  }, [item.id, item.name, removeItem]);

  const handleIncrement = useCallback(() => {
    setQuantityDirection(1);
    setIncrementPulse(true);
    incrementQuantity(item.id);
    setTimeout(() => setIncrementPulse(false), 200);
    toast.success("Quantity updated", {
      description: `${item.name} × ${item.quantity + 1}`,
      duration: 1500,
    });
  }, [item.id, item.name, item.quantity, incrementQuantity]);

  const handleDecrement = useCallback(() => {
    if (item.quantity <= 1) return;
    setQuantityDirection(-1);
    setDecrementPulse(true);
    decrementQuantity(item.id);
    setTimeout(() => setDecrementPulse(false), 200);
    toast.success("Quantity updated", {
      description: `${item.name} × ${item.quantity - 1}`,
      duration: 1500,
    });
  }, [item.id, item.name, item.quantity, decrementQuantity]);

  const lineTotal = item.price * item.quantity;
  const savings = (item.originalPrice - item.price) * item.quantity;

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
      className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 
                 hover:shadow-md hover:border-gray-200 transition-shadow duration-300 overflow-hidden"
    >
      {/* Selection & Content */}
      <div className="flex items-start gap-3 p-4 sm:p-5">
        {/* Checkbox */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => onToggleSelect(item.id)}
          className={`mt-1 flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2
            ${
              isSelected
                ? "bg-primary border-primary"
                : "border-gray-300 hover:border-primary/60"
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
          className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 cursor-pointer"
          onHoverStart={() => setImageHovered(true)}
          onHoverEnd={() => setImageHovered(false)}
        >
          <motion.div
            animate={{ scale: imageHovered ? 1.08 : 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10"
          >
            <Package size={32} className="text-primary/40" />
          </motion.div>
          {savings > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-1 left-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md"
            >
              -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
            </motion.div>
          )}
        </motion.div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate leading-tight">
                {item.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-1">
                <Store size={12} className="text-primary/60 flex-shrink-0" />
                <span className="text-xs text-gray-500 truncate">
                  {item.seller}
                </span>
              </div>
              <span className="text-[11px] text-gray-400 mt-0.5 block">
                {item.nameKh} • {item.weight}
              </span>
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
                <span className="text-lg sm:text-xl font-bold text-primary">
                  <AnimatedNumber value={lineTotal} prefix="$" decimals={2} />
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-500">
                  ${item.price.toFixed(2)} each
                </span>
                {item.originalPrice > item.price && (
                  <span className="text-xs text-gray-400 line-through">
                    ${item.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-0 bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
              <motion.button
                animate={decrementPulse ? { scale: [1, 1.15, 1] } : {}}
                whileHover={{ backgroundColor: "rgba(80, 180, 152, 0.08)" }}
                whileTap={{ scale: 0.88 }}
                transition={decrementPulse ? { duration: 0.2, ease: "easeInOut" } : { type: "spring", stiffness: 500, damping: 20 }}
                onClick={handleDecrement}
                disabled={item.quantity <= 1}
                className={`p-2 sm:p-2.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
                  ${
                    item.quantity <= 1
                      ? "text-gray-300 cursor-not-allowed opacity-50"
                      : "text-gray-600 hover:text-primary"
                  }`}
                aria-label="Decrease quantity"
              >
                <Minus size={14} strokeWidth={2.5} />
              </motion.button>

              <div className="relative w-8 sm:w-10 h-8 flex items-center justify-center overflow-hidden border-x border-gray-200 bg-white">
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
                    className="absolute text-sm font-semibold text-gray-900 select-none"
                  >
                    {item.quantity}
                  </motion.span>
                </AnimatePresence>
              </div>

              <motion.button
                animate={incrementPulse ? { scale: [1, 1.15, 1] } : {}}
                whileHover={{ backgroundColor: "rgba(80, 180, 152, 0.08)" }}
                whileTap={{ scale: 0.88 }}
                transition={incrementPulse ? { duration: 0.2, ease: "easeInOut" } : { type: "spring", stiffness: 500, damping: 20 }}
                onClick={handleIncrement}
                disabled={item.quantity >= 99}
                className={`p-2 sm:p-2.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
                  ${
                    item.quantity >= 99
                      ? "text-gray-300 cursor-not-allowed opacity-50"
                      : "text-gray-600 hover:text-primary"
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

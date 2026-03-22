"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShoppingCart, Heart, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/app/landing-page/components/providers/CartProvider";
import { formatPrice } from "@/app/landing-page/lib/constants";
import { mockProducts } from "@/app/landing-page/lib/data/mockData";
import type { Product } from "@/app/landing-page/lib/types/marketplace";
import Image from "next/image";

const tabs = ["Recommended", "Viewed"];

export function RecommendedProducts() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState("Recommended");
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  // Get random products from marketplace data
  const recommendedProducts = useMemo(() => {
    // Shuffle and get 5 random products
    const shuffled = [...mockProducts].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 5);
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    toast.success("Added to cart!", {
      description: product.name,
      icon: <ShoppingCart size={14} />,
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 25 }}
      className="mt-8"
    >
      {/* Tabs */}
      <div className="flex items-center gap-2 mb-5">
        {tabs.map((tab) => (
          <motion.button
            key={tab}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setActiveTab(tab)}
             className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50
                        ${
                          activeTab === tab
                            ? "text-white"
                            : "text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-150 dark:hover:bg-zinc-700"
                        }`}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-emerald-600 rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
            <span className="relative z-10">{tab}</span>
          </motion.button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="relative">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {recommendedProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              onHoverStart={() => setHoveredProduct(product.id)}
              onHoverEnd={() => setHoveredProduct(null)}
              className="snap-start flex-shrink-0 w-[160px] sm:w-[180px]"
            >
              <motion.div
                whileHover={{
                  y: -4,
                  boxShadow: "0 8px 25px -5px rgba(0,0,0,0.1)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 overflow-hidden cursor-pointer group"
              >
                {/* Image */}
                <div className="relative aspect-square bg-emerald-600/5 overflow-hidden">
                  {product.imageUrls && product.imageUrls[0] ? (
                    <motion.div
                      animate={{
                        scale: hoveredProduct === product.id ? 1.05 : 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                      }}
                      className="w-full h-full relative"
                    >
                      <Image
                        src={product.imageUrls[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <span className="text-xs">No image</span>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <AnimatePresence>
                    {hoveredProduct === product.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/5 flex items-center justify-center gap-2"
                      >
                        <motion.button
                          initial={{ scale: 0, y: 10 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0, y: 10 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                          }}
                          whileTap={{ scale: 0.85 }}
                          className="p-2 bg-white dark:bg-zinc-800 rounded-full shadow-md text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                        >
                          <Eye size={14} />
                        </motion.button>
                        <motion.button
                          initial={{ scale: 0, y: 10 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0, y: 10 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                            delay: 0.05,
                          }}
                          whileTap={{ scale: 0.85 }}
                          className="p-2 bg-white dark:bg-zinc-800 rounded-full shadow-md text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                        >
                          <Heart size={14} />
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Discount badge */}
                  {product.originalPrice && product.originalPrice > product.price && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                      -
                      {Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100
                      )}
                      %
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3">
                  <h4 className="text-xs font-medium text-gray-900 dark:text-zinc-100 truncate">
                    {product.name}
                  </h4>
                  {product.rating && (
                    <div className="flex items-center gap-1 mt-1">
                      <Star
                        size={11}
                        className="text-amber-400 fill-amber-400"
                      />
                      <span className="text-[11px] text-gray-600 dark:text-zinc-400 font-medium">
                        {product.rating}
                      </span>
                      {product.reviewCount && (
                        <span className="text-[10px] text-gray-400 dark:text-zinc-500">
                          ({product.reviewCount})
                        </span>
                      )}
                    </div>
                  )}
                  <div className="flex items-baseline gap-1.5 mt-1.5">
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 dark:text-zinc-500 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                    <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {formatPrice(product.price)}
                    </span>
                  </div>

                  {/* Add to cart button */}
                  <motion.button
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    onClick={() => handleAddToCart(product)}
                    className="mt-2.5 w-full py-2 bg-emerald-600/10 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold 
                               rounded-lg hover:bg-emerald-700 dark:hover:bg-emerald-700 hover:text-white dark:hover:text-white transition-all duration-200
                               flex items-center justify-center gap-1.5 focus:outline-none 
                               focus-visible:ring-2 focus-visible:ring-emerald-600/50"
                  >
                    <ShoppingCart size={12} />
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

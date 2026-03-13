"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShoppingCart, Heart, Package, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
}

const RECOMMENDED: Product[] = [
  { id: "r1", name: "GINGER RICE, 5KG", price: 17.99, originalPrice: 22.99, rating: 4.5, reviews: 128, image: "/globe.svg" },
  { id: "r2", name: "GINGER RICE, 5KG", price: 17.99, originalPrice: 22.99, rating: 4.3, reviews: 95, image: "/globe.svg" },
  { id: "r3", name: "GINGER RICE, 5KG", price: 17.99, originalPrice: 22.99, rating: 4.7, reviews: 201, image: "/globe.svg" },
  { id: "r4", name: "GINGER RICE, 5KG", price: 17.99, originalPrice: 22.99, rating: 4.4, reviews: 67, image: "/globe.svg" },
  { id: "r5", name: "GINGER RICE, 5KG", price: 17.99, originalPrice: 22.99, rating: 4.6, reviews: 143, image: "/globe.svg" },
];

const tabs = ["Recommended", "Viewed"];

export function RecommendedProducts() {
  const [activeTab, setActiveTab] = useState("Recommended");
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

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
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
                       ${
                         activeTab === tab
                           ? "text-white"
                           : "text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-150"
                       }`}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary rounded-full"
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
          {RECOMMENDED.map((product, i) => (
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
                whileHover={{ y: -4, boxShadow: "0 8px 25px -5px rgba(0,0,0,0.1)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden cursor-pointer group"
              >
                {/* Image */}
                <div className="relative aspect-square bg-gradient-to-br from-primary/5 to-primary/10 overflow-hidden">
                  <motion.div
                    animate={{
                      scale: hoveredProduct === product.id ? 1.05 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <Package
                      size={40}
                      className="text-primary/30"
                      strokeWidth={1}
                    />
                  </motion.div>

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
                          transition={{ type: "spring", stiffness: 400, damping: 20 }}
                          whileTap={{ scale: 0.85 }}
                          className="p-2 bg-white rounded-full shadow-md text-gray-700 hover:text-primary transition-colors"
                        >
                          <Eye size={14} />
                        </motion.button>
                        <motion.button
                          initial={{ scale: 0, y: 10 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0, y: 10 }}
                          transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.05 }}
                          whileTap={{ scale: 0.85 }}
                          className="p-2 bg-white rounded-full shadow-md text-gray-700 hover:text-red-500 transition-colors"
                        >
                          <Heart size={14} />
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Discount badge */}
                  {product.originalPrice > product.price && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3">
                  <h4 className="text-xs font-medium text-gray-900 truncate">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-1 mt-1">
                    <Star
                      size={11}
                      className="text-amber-400 fill-amber-400"
                    />
                    <span className="text-[11px] text-gray-600 font-medium">
                      {product.rating}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-1.5">
                    <span className="text-xs text-gray-400 line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="text-sm font-bold text-primary">
                      ${product.price}
                    </span>
                  </div>

                  {/* Add to cart button */}
                  <motion.button
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    onClick={() => {
                      toast.success("Added to cart!", {
                        description: product.name,
                        icon: <ShoppingCart size={14} />,
                      });
                    }}
                    className="mt-2.5 w-full py-2 bg-primary/10 text-primary text-xs font-semibold 
                               rounded-lg hover:bg-primary hover:text-white transition-all duration-200
                               flex items-center justify-center gap-1.5 focus:outline-none 
                               focus-visible:ring-2 focus-visible:ring-primary/50"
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

'use client';

import { memo, useState } from 'react';
import { Product } from '../../lib/types/marketplace';
import { Star, Heart, ShoppingBag, Check } from 'lucide-react';
import ProductImage from '../ui/ProductImage';
import { useCart } from '../providers/CartProvider';
import { formatPrice, getDiscountPercent } from '../../lib/constants';
import { getSellerById } from '../../lib/data/mockData';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default memo(function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const seller = getSellerById(product.sellerId);

  const handleAdd = () => {
    if (product.stock === 0) return;
    addToCart(product);
    setAdded(true);
    const id = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(id);
  };

  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="group flex flex-col">
      {/* Image */}
      <div
        className="relative aspect-square cursor-pointer overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-800"
        onClick={() => onQuickView?.(product)}
      >
        <ProductImage
          src={
            product.imageUrls[0] ||
            'https://placehold.co/600x600/F5F7F2/9CAF88?text=No+Image'
          }
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSaved(!saved);
          }}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-zinc-900/90 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`h-4 w-4 ${
              saved
                ? 'fill-red-500 text-red-500'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          />
        </button>

        {/* Sale badge — only badge we show */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded bg-zinc-900 dark:bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-white dark:text-zinc-900">
            -{discount}%
          </span>
        )}

        {/* Out of stock overlay */}
        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 dark:bg-zinc-900/60">
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Sold out</span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col pt-3">
        {/* Brand */}
        {seller && (
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {seller.storeName}
          </p>
        )}

        {/* Name */}
        <h3
          className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-500 cursor-pointer"
          onClick={() => onQuickView?.(product)}
        >
          {product.name}
        </h3>

        {/* Rating */}
        {product.rating != null && (
          <div className="mt-1 flex items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-xs text-zinc-600 dark:text-zinc-400">{product.rating}</span>
            {product.reviewCount != null && product.reviewCount > 0 && (
              <span className="text-xs text-zinc-400 dark:text-zinc-500">
                ({product.reviewCount})
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="mt-1.5 flex items-baseline gap-1.5">
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-zinc-400 dark:text-zinc-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAdd}
          disabled={product.stock === 0}
          className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-md border py-2 text-xs font-medium transition-all duration-300 ${
            product.stock === 0
              ? 'cursor-not-allowed border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-300 dark:text-zinc-600'
              : added
                ? 'border-emerald-600 dark:border-emerald-600 bg-emerald-600 dark:bg-emerald-600 text-white'
                : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-500'
          }`}
        >
          {added ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added to bag
            </>
          ) : product.stock === 0 ? (
            'Sold out'
          ) : (
            <>
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to bag
            </>
          )}
        </button>
      </div>
    </article>
  );
});
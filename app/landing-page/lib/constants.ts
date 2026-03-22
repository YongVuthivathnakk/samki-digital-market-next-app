// File: src/lib/constants.ts
// Shared constants used across multiple components

import type { FilterState } from './types/filters';
import type { SkincareCategory } from './types/marketplace';

/** Spring-like easing used throughout the app */
export const SPRING_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

/** Skincare categories — single source of truth for Navbar + FilterSidebar */
export const CATEGORIES: SkincareCategory[] = [
  'Cleanser', 'Toner', 'Serum', 'Moisturizer',
  'Sunscreen', 'Mask', 'Eye Care', 'Treatment', 'Body Care',
];

export const DEFAULT_FILTERS: FilterState = {
  categories: [],
  skinTypes: [],
  concerns: [],
  priceRange: [0, 10000],
  organicOnly: false,
  crueltyFreeOnly: false,
  inStockOnly: true,
};

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Reviews' },
  { value: 'newest', label: 'Newest Arrivals' },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]['value'];

/** Format price from cents to display string */
export function formatPrice(cents: number): string {
  return `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Count active filters (shared by marketplace page + FilterSidebar) */
export function getActiveFilterCount(filters: FilterState): number {
  return (
    filters.categories.length +
    filters.skinTypes.length +
    filters.concerns.length +
    (filters.organicOnly ? 1 : 0) +
    (filters.crueltyFreeOnly ? 1 : 0) +
    (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 10000 ? 1 : 0)
  );
}

/** Skin types — single source of truth */
export const SKIN_TYPES = ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'] as const;

/** Order / cart pricing constants (in cents) */
export const FREE_SHIPPING_THRESHOLD = 5000;
export const SHIPPING_COST = 599;
export const TAX_RATE = 0.08;

/** Calculate discount percentage */
export function getDiscountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

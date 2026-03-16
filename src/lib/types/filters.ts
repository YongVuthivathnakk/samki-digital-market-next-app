// File: src/lib/types/filters.ts

import type { SkincareCategory, SkinType, SkinConcern } from './marketplace';

export interface FilterState {
  categories: SkincareCategory[];
  skinTypes: SkinType[];
  concerns: SkinConcern[];
  priceRange: [number, number];
  organicOnly: boolean;
  crueltyFreeOnly: boolean;
  inStockOnly: boolean;
}
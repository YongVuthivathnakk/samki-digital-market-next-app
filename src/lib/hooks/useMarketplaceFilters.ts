'use client';

import { useState, useMemo, useCallback } from 'react';
import { mockProducts } from '../data/mockData';
import { DEFAULT_FILTERS, getActiveFilterCount, type SortOption } from '../constants';
import { useDebounce } from './useDebounce';
import type { FilterState } from '../types/filters';
import type { Product } from '../types/marketplace';

interface FilterLabel {
  key: string;
  label: string;
  onRemove: () => void;
}

/**
 * Encapsulates all marketplace filtering, sorting, and search logic.
 * Keeps the marketplace page focused on rendering.
 */
export function useMarketplaceFilters() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 250);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeFilters, setActiveFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
  });

  // --- Filtered + sorted products ---
  const filteredProducts = useMemo(() => {
    let results = mockProducts.filter((product) => {
      if (debouncedSearch.trim()) {
        const q = debouncedSearch.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.mainIngredients.some((i) => i.toLowerCase().includes(q)) ||
          product.concerns.some((c) => c.toLowerCase().includes(q));
        if (!matchesSearch) return false;
      }

      if (
        activeFilters.categories.length > 0 &&
        !activeFilters.categories.includes(product.category)
      )
        return false;

      if (
        activeFilters.skinTypes.length > 0 &&
        !product.skinType.some((type) => activeFilters.skinTypes.includes(type))
      )
        return false;

      if (
        activeFilters.concerns.length > 0 &&
        !product.concerns.some((concern) =>
          activeFilters.concerns.includes(concern)
        )
      )
        return false;

      if (
        product.price < activeFilters.priceRange[0] ||
        product.price > activeFilters.priceRange[1]
      )
        return false;

      if (activeFilters.organicOnly && !product.isOrganic) return false;
      if (activeFilters.crueltyFreeOnly && !product.isCrueltyFree) return false;
      if (activeFilters.inStockOnly && product.stock === 0) return false;

      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        results = [...results].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        results = [...results].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        results = [...results].sort(
          (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
        );
        break;
      case 'newest':
        results = [...results].sort(
          (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
        );
        break;
      case 'featured':
      default:
        results = [...results].sort(
          (a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)
        );
        break;
    }

    return results;
  }, [activeFilters, debouncedSearch, sortBy]);

  // --- Actions ---
  const handleQuickView = useCallback((_product: Product) => {
    // TODO: implement quick view modal
  }, []);

  const handleResetAll = useCallback(() => {
    setActiveFilters({ ...DEFAULT_FILTERS });
    setSearchQuery('');
    setSortBy('featured');
  }, []);

  // --- Derived state ---
  const activeFilterCount = getActiveFilterCount(activeFilters);

  const activeFilterLabels = useMemo((): FilterLabel[] => {
    const labels: FilterLabel[] = [];

    if (searchQuery) {
      labels.push({
        key: 'search',
        label: `"${searchQuery}"`,
        onRemove: () => setSearchQuery(''),
      });
    }

    activeFilters.categories.forEach((cat) =>
      labels.push({
        key: `cat-${cat}`,
        label: cat,
        onRemove: () =>
          setActiveFilters((f) => ({
            ...f,
            categories: f.categories.filter((c) => c !== cat),
          })),
      })
    );

    activeFilters.skinTypes.forEach((type) =>
      labels.push({
        key: `skin-${type}`,
        label: type,
        onRemove: () =>
          setActiveFilters((f) => ({
            ...f,
            skinTypes: f.skinTypes.filter((t) => t !== type),
          })),
      })
    );

    activeFilters.concerns.forEach((concern) =>
      labels.push({
        key: `concern-${concern}`,
        label: concern,
        onRemove: () =>
          setActiveFilters((f) => ({
            ...f,
            concerns: f.concerns.filter((c) => c !== concern),
          })),
      })
    );

    if (activeFilters.organicOnly)
      labels.push({
        key: 'organic',
        label: 'Organic',
        onRemove: () =>
          setActiveFilters((f) => ({ ...f, organicOnly: false })),
      });

    if (activeFilters.crueltyFreeOnly)
      labels.push({
        key: 'cruelty-free',
        label: 'Cruelty-Free',
        onRemove: () =>
          setActiveFilters((f) => ({ ...f, crueltyFreeOnly: false })),
      });

    return labels;
  }, [searchQuery, activeFilters]);

  return {
    // State
    isFilterOpen,
    searchQuery,
    sortBy,
    activeFilters,
    filteredProducts,
    activeFilterCount,
    activeFilterLabels,

    // Setters
    setIsFilterOpen,
    setSearchQuery,
    setSortBy,
    setActiveFilters,

    // Actions
    handleQuickView,
    handleResetAll,
  };
}

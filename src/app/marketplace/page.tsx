'use client';

import { Search, X, SlidersHorizontal, ChevronRight, PackageSearch } from 'lucide-react';
import Link from 'next/link';
import ProductGrid from '../../components/marketplace/ProductGrid';
import FilterSidebar from '../../components/marketplace/FilterSidebar';
import { SORT_OPTIONS, type SortOption } from '../../lib/constants';
import { useMarketplaceFilters } from '../../lib/hooks/useMarketplaceFilters';

export default function MarketplacePage() {
  const {
    isFilterOpen,
    searchQuery,
    sortBy,
    activeFilters,
    filteredProducts,
    activeFilterCount,
    activeFilterLabels,
    setIsFilterOpen,
    setSearchQuery,
    setSortBy,
    setActiveFilters,
    handleQuickView,
    handleResetAll,
  } = useMarketplaceFilters();

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <nav className="flex items-center gap-1.5 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-forest-charcoal">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-forest-charcoal">Shop All</span>
          </nav>
        </div>
      </div>

      {/* Page Header */}
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-forest-charcoal sm:text-3xl">
          Shop Skincare
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          {searchQuery && (
            <>
              {' '}matching &ldquo;{searchQuery}&rdquo;
            </>
          )}
        </p>
      </div>

      {/* Search + Sort Toolbar */}
      <div className="sticky top-16 z-20 border-b border-t border-gray-100 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-1.5 rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-forest-charcoal text-[10px] font-semibold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Search */}
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-md border border-gray-200 bg-gray-50/80 py-2 pl-9 pr-8 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-gray-300 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="ml-auto flex items-center gap-2">
            <label htmlFor="sort-select" className="hidden text-sm text-gray-500 sm:block">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-md border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 focus:border-gray-300 focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {activeFilterLabels.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 py-3">
            {activeFilterLabels.map((filter) => (
              <button
                key={filter.key}
                onClick={filter.onRemove}
                className="group inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-50"
              >
                {filter.label}
                <X className="h-3 w-3 text-gray-400 group-hover:text-gray-600" />
              </button>
            ))}
            <button
              onClick={handleResetAll}
              className="text-xs font-medium text-gray-400 underline underline-offset-2 hover:text-gray-600"
            >
              Clear all
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={activeFilters}
            onFilterChange={setActiveFilters}
            isMobileOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            resultCount={filteredProducts.length}
          />

          {/* Product Grid */}
          <div className="min-w-0 flex-1">
            <ProductGrid
              products={filteredProducts}
              onQuickView={handleQuickView}
            />

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="py-20 text-center">
                <PackageSearch className="mx-auto mb-4 h-12 w-12 text-gray-300" />
                <p className="text-lg font-medium text-gray-600">
                  No products found
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Try adjusting your filters or search to find what you&apos;re looking for.
                </p>
                <button
                  onClick={handleResetAll}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-forest-charcoal px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-sage-green"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
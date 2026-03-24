"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState, useEffect } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { SKIN_TYPES, CONCERNS } from "@/lib/constants/filters";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";

interface ProductFiltersProps {
  categories: ALL_CATEGORIES_QUERYResult;
}

export function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentSearch = searchParams.get("q") ?? "";
  const currentCategory = searchParams.get("category") ?? "";
  const currentSkinType = searchParams.get("skinType") ?? "";
  const currentConcern = searchParams.get("concern") ?? "";
  const urlMinPrice = Number(searchParams.get("minPrice")) || 0;
  const urlMaxPrice = Number(searchParams.get("maxPrice")) || 5000;
  const currentInStock = searchParams.get("inStock") === "true";

  const [priceRange, setPriceRange] = useState<[number, number]>([
    urlMinPrice,
    urlMaxPrice,
  ]);

  useEffect(() => {
    setPriceRange([urlMinPrice, urlMaxPrice]);
  }, [urlMinPrice, urlMaxPrice]);

  const hasActiveFilters =
    !!currentSearch ||
    !!currentCategory ||
    !!currentSkinType ||
    !!currentConcern ||
    urlMinPrice > 0 ||
    urlMaxPrice < 5000 ||
    currentInStock;

  const activeFilterCount = [
    !!currentSearch,
    !!currentCategory,
    !!currentSkinType,
    !!currentConcern,
    urlMinPrice > 0 || urlMaxPrice < 5000,
    currentInStock,
  ].filter(Boolean).length;

  const updateParams = useCallback(
    (updates: Record<string, string | number | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === "" || value === 0) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      }
      router.push(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams],
  );

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchQuery = formData.get("search") as string;
    updateParams({ q: searchQuery || null });
  };

  const handleClearFilters = () => {
    router.push("/products", { scroll: false });
  };

  return (
    <div className="space-y-1 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      {/* Search — always visible */}
      <div className="p-4">
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            name="search"
            placeholder="Search products..."
            defaultValue={currentSearch}
            className="h-9 pl-9 text-sm"
          />
        </form>
      </div>

      <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

      {/* Category */}
      <FilterSection title="Category" defaultOpen isActive={!!currentCategory}>
        <Select
          value={currentCategory || "all"}
          onValueChange={(value) =>
            updateParams({ category: value === "all" ? null : value })
          }
        >
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category._id} value={category.slug ?? ""}>
                {category.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterSection>

      {/* Skin Type */}
      <FilterSection title="Skin Type" isActive={!!currentSkinType}>
        <Select
          value={currentSkinType || "all"}
          onValueChange={(value) =>
            updateParams({ skinType: value === "all" ? null : value })
          }
        >
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="All Skin Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Skin Types</SelectItem>
            {SKIN_TYPES.map((skinType) => (
              <SelectItem key={skinType.value} value={skinType.value}>
                {skinType.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterSection>

      {/* Concern */}
      <FilterSection title="Concern" isActive={!!currentConcern}>
        <Select
          value={currentConcern || "all"}
          onValueChange={(value) =>
            updateParams({ concern: value === "all" ? null : value })
          }
        >
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="All Concerns" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Concerns</SelectItem>
            {CONCERNS.map((concern) => (
              <SelectItem key={concern.value} value={concern.value}>
                {concern.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterSection>

      {/* Price Range */}
      <FilterSection
        title={`Price: ${formatPrice(priceRange[0])} – ${formatPrice(priceRange[1])}`}
        isActive={urlMinPrice > 0 || urlMaxPrice < 5000}
      >
        <Slider
          min={0}
          max={5000}
          step={100}
          value={priceRange}
          onValueChange={(value) => setPriceRange(value as [number, number])}
          onValueCommit={([min, max]) =>
            updateParams({
              minPrice: min > 0 ? min : null,
              maxPrice: max < 5000 ? max : null,
            })
          }
          className="mt-1"
        />
        <div className="mt-2 flex justify-between text-xs text-zinc-400">
          <span>$0</span>
          <span>$5,000</span>
        </div>
      </FilterSection>

      {/* In Stock */}
      <div className="px-4 py-3">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={currentInStock}
            onChange={(e) =>
              updateParams({ inStock: e.target.checked ? "true" : null })
            }
            className="h-4 w-4 rounded border-zinc-300 text-emerald-700 focus:ring-emerald-500 dark:border-zinc-600 dark:bg-zinc-800"
          />
          <span className="text-sm text-zinc-700 dark:text-zinc-300">
            In stock only
          </span>
        </label>
      </div>

      {/* Clear filters */}
      {hasActiveFilters && (
        <>
          <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
          <div className="p-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearFilters}
              className="w-full text-sm"
            >
              <X className="mr-1.5 h-3.5 w-3.5" />
              Clear {activeFilterCount} {activeFilterCount === 1 ? "filter" : "filters"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

function FilterSection({
  title,
  children,
  defaultOpen = false,
  isActive = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  isActive?: boolean;
}) {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <CollapsibleTrigger className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100">
        <span className="flex items-center gap-2">
          {title}
          {isActive && (
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          )}
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 [[data-state=open]>&]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="px-4 pb-4">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

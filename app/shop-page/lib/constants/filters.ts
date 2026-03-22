// ============================================
// Product Attribute Constants
// Shared between frontend filters and Sanity schema
// ============================================

export const SKIN_TYPES = [
  { value: "oily", label: "Oily" },
  { value: "dry", label: "Dry" },
  { value: "combination", label: "Combination" },
  { value: "sensitive", label: "Sensitive" },
  { value: "normal", label: "Normal" },
  { value: "all", label: "All Skin Types" },
] as const;

export const CONCERNS = [
  { value: "acne", label: "Acne" },
  { value: "aging", label: "Anti-Aging" },
  { value: "dark-spots", label: "Dark Spots" },
  { value: "dryness", label: "Dryness" },
  { value: "dullness", label: "Dullness" },
  { value: "pores", label: "Pores" },
  { value: "redness", label: "Redness" },
  { value: "sun-protection", label: "Sun Protection" },
  { value: "hydration", label: "Hydration" },
] as const;

export const SORT_OPTIONS = [
  { value: "name", label: "Name (A-Z)" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "relevance", label: "Relevance" },
] as const;

// Type exports
export type SkinTypeValue = (typeof SKIN_TYPES)[number]["value"];
export type ConcernValue = (typeof CONCERNS)[number]["value"];
export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

// ============================================
// Sanity Schema Format Exports
// Format compatible with Sanity's options.list
// ============================================

/** Skin types formatted for Sanity schema options.list */
export const SKIN_TYPES_SANITY_LIST = SKIN_TYPES.map(({ value, label }) => ({
  title: label,
  value,
}));

/** Concerns formatted for Sanity schema options.list */
export const CONCERNS_SANITY_LIST = CONCERNS.map(({ value, label }) => ({
  title: label,
  value,
}));

/** Skin type values array for zod enums or validation */
export const SKIN_TYPE_VALUES = SKIN_TYPES.map((s) => s.value) as [
  SkinTypeValue,
  ...SkinTypeValue[],
];

/** Concern values array for zod enums or validation */
export const CONCERN_VALUES = CONCERNS.map((c) => c.value) as [
  ConcernValue,
  ...ConcernValue[],
];

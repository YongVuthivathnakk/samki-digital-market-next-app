  'use client';

import { useState, useCallback } from 'react';
import { X, ChevronDown } from 'lucide-react';
import {
  SkinType,
  SkinConcern,
} from '../../lib/types/marketplace';
import type { FilterState } from '../../lib/types/filters';
import { DEFAULT_FILTERS, CATEGORIES, getActiveFilterCount } from '../../lib/constants';

const SKIN_TYPES: SkinType[] = [
  'Normal', 'Dry', 'Oily', 'Combination', 'Sensitive', 'All',
];

const CONCERNS: SkinConcern[] = [
  'Acne', 'Aging', 'Dark Spots', 'Dryness',
  'Redness', 'Dullness', 'Pores', 'Sensitivity',
];

const PRICE_RANGES = [
  { label: 'All prices', range: [0, 10000] as [number, number] },
  { label: 'Under $25', range: [0, 2500] as [number, number] },
  { label: '$25 – $50', range: [2500, 5000] as [number, number] },
  { label: '$50 – $100', range: [5000, 10000] as [number, number] },
];

/* ── Collapsible section ─────────────────────────────────── */
function Section({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-zinc-200 dark:border-zinc-700 py-4 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {title}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

/* ── Checkbox row ────────────────────────────────────────── */
function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-zinc-700 dark:text-zinc-300 select-none hover:text-emerald-600 dark:hover:text-emerald-500">
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
          checked
            ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-600 dark:bg-emerald-600'
            : 'border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-900dark:bg-zinc-900'
        }`}
      >
        {checked && (
          <svg
            className="h-3 w-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </span>
      {label}
    </label>
  );
}

/* ── Radio row ───────────────────────────────────────────── */
function Radio({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-zinc-700 dark:text-zinc-300 select-none hover:text-emerald-600 dark:hover:text-emerald-500">
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
          checked ? 'border-emerald-600 dark:border-emerald-500' : 'border-zinc-300 dark:border-zinc-600'
        }`}
      >
        {checked && (
          <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-500" />
        )}
      </span>
      {label}
    </label>
  );
}

/* ── Sidebar ─────────────────────────────────────────────── */
interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  isMobileOpen?: boolean;
  onClose?: () => void;
  /** Number of products matching filters (shown on mobile) */
  resultCount?: number;
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  isMobileOpen = false,
  onClose,
  resultCount,
}: FilterSidebarProps) {
  const toggle = useCallback(
    (key: keyof FilterState, value: string) => {
      const current = filters[key] as string[];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      onFilterChange({ ...filters, [key]: next });
    },
    [filters, onFilterChange]
  );

  const toggleBool = useCallback(
    (key: keyof FilterState) => {
      onFilterChange({ ...filters, [key]: !(filters[key] as boolean) });
    },
    [filters, onFilterChange]
  );

  const setPrice = useCallback(
    (range: [number, number]) => {
      onFilterChange({ ...filters, priceRange: range });
    },
    [filters, onFilterChange]
  );

  const activeCount = getActiveFilterCount(filters);

  const sidebarContent = (
    <>
      {/* Header (mobile only has close button) */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-700 px-5 py-4 lg:px-0 lg:pb-4 lg:pt-0">
        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-500">
          Filters
          {activeCount > 0 && (
            <span className="ml-1.5 text-xs font-normal text-zinc-400 dark:text-zinc-500">
              ({activeCount})
            </span>
          )}
        </span>
        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button
              onClick={() => onFilterChange({ ...DEFAULT_FILTERS })}
              className="text-xs text-zinc-400 dark:text-zinc-500 underline underline-offset-2 hover:text-zinc-600 dark:hover:text-zinc-400"
            >
              Reset
            </button>
          )}
          <button
            onClick={onClose}
            className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden"
            aria-label="Close filters"
          >
            <X className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
          </button>
        </div>
      </div>

      <div className="px-5 lg:px-0">
        {/* Category */}
        <Section title="Category">
          <div className="space-y-0.5">
            {CATEGORIES.map((cat) => (
              <Checkbox
                key={cat}
                label={cat}
                checked={filters.categories.includes(cat)}
                onChange={() => toggle('categories', cat)}
              />
            ))}
          </div>
        </Section>

        {/* Price */}
        <Section title="Price">
          <div className="space-y-0.5">
            {PRICE_RANGES.map((preset) => {
              const isActive =
                filters.priceRange[0] === preset.range[0] &&
                filters.priceRange[1] === preset.range[1];
              return (
                <Radio
                  key={preset.label}
                  label={preset.label}
                  checked={isActive}
                  onChange={() => setPrice(preset.range)}
                />
              );
            })}
          </div>
        </Section>

        {/* Skin Type */}
        <Section title="Skin Type">
          <div className="space-y-0.5">
            {SKIN_TYPES.map((type) => (
              <Checkbox
                key={type}
                label={type}
                checked={filters.skinTypes.includes(type)}
                onChange={() => toggle('skinTypes', type)}
              />
            ))}
          </div>
        </Section>

        {/* Concerns */}
        <Section title="Concerns">
          <div className="space-y-0.5">
            {CONCERNS.map((concern) => (
              <Checkbox
                key={concern}
                label={concern}
                checked={filters.concerns.includes(concern)}
                onChange={() => toggle('concerns', concern)}
              />
            ))}
          </div>
        </Section>

        {/* Values */}
        <Section title="Preferences">
          <div className="space-y-0.5">
            <Checkbox
              label="Organic only"
              checked={filters.organicOnly}
              onChange={() => toggleBool('organicOnly')}
            />
            <Checkbox
              label="Cruelty-free only"
              checked={filters.crueltyFreeOnly}
              onChange={() => toggleBool('crueltyFreeOnly')}
            />
            <Checkbox
              label="In stock only"
              checked={filters.inStockOnly}
              onChange={() => toggleBool('inStockOnly')}
            />
          </div>
        </Section>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

       {/* Mobile drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-80 flex-col overflow-y-auto bg-white dark:bg-zinc-900dark:bg-zinc-950 shadow-xl transition-transform duration-300 lg:hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 overflow-y-auto">
          {sidebarContent}
        </div>
        {/* Mobile: Show results button */}
        <div className="border-t border-zinc-200 dark:border-zinc-700 p-4">
          <button
            onClick={onClose}
            className="w-full rounded-md bg-emerald-600 dark:bg-emerald-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 dark:hover:bg-emerald-700"
          >
            Show{resultCount !== undefined ? ` ${resultCount}` : ''} result{resultCount !== 1 ? 's' : ''}
          </button>
        </div>
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden w-56 shrink-0 lg:block">
        {sidebarContent}
      </aside>
    </>
  );
}
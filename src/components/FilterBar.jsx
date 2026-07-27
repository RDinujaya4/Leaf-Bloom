"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, LIGHT_LEVELS, PLANT_SIZES } from "@/data/products";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

const selectClasses =
  "w-full rounded-full border border-sage-100 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-sage-500";

export default function FilterBar({ filters, setFilters, resultCount }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const update = (key) => (e) =>
    setFilters((f) => ({ ...f, [key]: e.target.value }));

  const reset = () =>
    setFilters({
      search: "",
      category: "all",
      light: "all",
      size: "all",
      petFriendly: false,
      maxPrice: 150,
      sort: "featured",
    });

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.light !== "all" ||
    filters.size !== "all" ||
    filters.petFriendly ||
    filters.maxPrice < 150 ||
    !!filters.search;

  const controls = (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
      <div className="lg:col-span-2">
        <label className="mb-1 block text-xs font-medium text-ink-soft">Search</label>
        <input
          type="search"
          value={filters.search}
          onChange={update("search")}
          placeholder="Search plants…"
          className={selectClasses}
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Plant type</label>
        <select value={filters.category} onChange={update("category")} className={selectClasses}>
          <option value="all">All types</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Light needs</label>
        <select value={filters.light} onChange={update("light")} className={selectClasses}>
          <option value="all">Any light</option>
          {LIGHT_LEVELS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Size</label>
        <select value={filters.size} onChange={update("size")} className={selectClasses}>
          <option value="all">Any size</option>
          {PLANT_SIZES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-ink-soft">Sort by</label>
        <select value={filters.sort} onChange={update("sort")} className={selectClasses}>
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2 lg:col-span-3">
        <label className="mb-1 block text-xs font-medium text-ink-soft">
          Max price: ${filters.maxPrice}
        </label>
        <input
          type="range"
          min="15"
          max="150"
          step="5"
          value={filters.maxPrice}
          onChange={update("maxPrice")}
          className="w-full accent-sage-600"
        />
      </div>

      <label className="flex items-center gap-2 self-end pb-1 text-sm text-ink-soft">
        <input
          type="checkbox"
          checked={filters.petFriendly}
          onChange={(e) => setFilters((f) => ({ ...f, petFriendly: e.target.checked }))}
          className="h-4 w-4 accent-sage-600"
        />
        Pet-friendly only
      </label>

      {hasActiveFilters && (
        <button
          onClick={reset}
          className="flex items-center gap-1 self-end pb-1 text-sm font-medium text-terracotta-600 hover:text-terracotta-500"
        >
          <X size={14} /> Clear filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="flex items-center gap-2 rounded-full border border-sage-100 bg-white px-4 py-2 text-sm font-medium text-ink"
        >
          <SlidersHorizontal size={15} />
          Filters {hasActiveFilters && <span className="h-1.5 w-1.5 rounded-full bg-terracotta-500" />}
        </button>
        <span className="text-sm text-ink-soft">{resultCount} plants</span>
      </div>

      <div className="hidden lg:block rounded-2xl border border-sage-100 bg-white/60 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg text-ink">Filter &amp; Sort</h2>
          <span className="text-sm text-ink-soft">{resultCount} plants</span>
        </div>
        {controls}
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="mt-2 rounded-2xl border border-sage-100 bg-white/60 p-5">{controls}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

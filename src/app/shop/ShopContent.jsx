"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import FilterBar from "@/components/FilterBar";

const DEFAULT_FILTERS = {
  search: "",
  category: "all",
  light: "all",
  size: "all",
  petFriendly: false,
  maxPrice: 150,
  sort: "featured",
};

export default function ShopContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from URL search params after mount
    setFilters((f) => ({
      ...f,
      search: searchParams.get("search") || "",
      category: searchParams.get("category") || "all",
      petFriendly: searchParams.get("petFriendly") === "true",
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.tagline.toLowerCase().includes(q) &&
          !p.category.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (filters.category !== "all" && p.category !== filters.category) return false;
      if (filters.light !== "all" && p.light !== filters.light) return false;
      if (filters.size !== "all" && p.plantSize !== filters.size) return false;
      if (filters.petFriendly && !p.petFriendly) return false;
      if (p.price > Number(filters.maxPrice)) return false;
      return true;
    });

    switch (filters.sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list = [...list].sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
    }
    return list;
  }, [filters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-500">
          The Full Collection
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink">Shop All Plants</h1>
        <p className="mt-2 max-w-xl text-ink-soft">
          Every plant is hand-inspected before it ships. Filter by light,
          size, or pet-friendliness to find your perfect match.
        </p>
      </div>

      <FilterBar filters={filters} setFilters={setFilters} resultCount={filtered.length} />

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-dashed border-sage-200 py-20 text-center text-ink-soft"
        >
          <p className="font-display text-xl text-ink">No plants match those filters</p>
          <p className="mt-2 text-sm">Try widening your search or clearing a filter.</p>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

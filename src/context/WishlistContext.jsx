"use client";

import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);
const STORAGE_KEY = "leaf-and-bloom:wishlist";

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage after mount
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const isInWishlist = (slug) => items.some((i) => i.slug === slug);

  const toggleWishlist = (product) => {
    setItems((prev) => {
      if (prev.some((i) => i.slug === product.slug)) {
        return prev.filter((i) => i.slug !== product.slug);
      }
      return [
        ...prev,
        {
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          price: product.price,
        },
      ];
    });
  };

  const removeFromWishlist = (slug) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  };

  const value = {
    items,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    totalItems: items.length,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}

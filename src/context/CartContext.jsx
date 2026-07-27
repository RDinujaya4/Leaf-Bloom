"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "leaf-and-bloom:cart";

function lineKey(productSlug, sizeId) {
  return `${productSlug}::${sizeId}`;
}

export function CartProvider({ children }) {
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

  const addItem = (product, size, quantity = 1) => {
    setItems((prev) => {
      const key = lineKey(product.slug, size.id);
      const existing = prev.find((i) => lineKey(i.slug, i.sizeId) === key);
      if (existing) {
        return prev.map((i) =>
          lineKey(i.slug, i.sizeId) === key
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [
        ...prev,
        {
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          basePrice: product.price,
          sizeId: size.id,
          sizeLabel: size.label,
          priceModifier: size.priceModifier || 0,
          quantity,
        },
      ];
    });
  };

  const removeItem = (slug, sizeId) => {
    setItems((prev) => prev.filter((i) => lineKey(i.slug, i.sizeId) !== lineKey(slug, sizeId)));
  };

  const updateQuantity = (slug, sizeId, quantity) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((i) => lineKey(i.slug, i.sizeId) !== lineKey(slug, sizeId));
      }
      return prev.map((i) =>
        lineKey(i.slug, i.sizeId) === lineKey(slug, sizeId) ? { ...i, quantity } : i
      );
    });
  };

  const clearCart = () => setItems([]);

  const { totalItems, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, i) => {
        acc.totalItems += i.quantity;
        acc.subtotal += (i.basePrice + i.priceModifier) * i.quantity;
        return acc;
      },
      { totalItems: 0, subtotal: 0 }
    );
  }, [items]);

  const value = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";
import Button from "@/components/Button";

export default function WishlistContent() {
  const { items, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();

  const moveToCart = (item) => {
    const product = getProductBySlug(item.slug);
    if (!product) return;
    addItem(product, product.sizes[0], 1);
    removeFromWishlist(item.slug);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="font-display text-2xl text-ink">Your wishlist is empty</p>
        <p className="mt-2 text-ink-soft">Tap the heart on any plant to save it for later.</p>
        <div className="mt-6 flex justify-center">
          <Button href="/shop">Browse the Shop</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl text-ink">Your Wishlist</h1>
      <p className="mt-2 text-ink-soft">{items.length} saved plant{items.length !== 1 && "s"}</p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex gap-4 rounded-2xl border border-sage-100 bg-white p-4"
            >
              <Link href={`/product/${item.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-sage-50">
                <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link href={`/product/${item.slug}`} className="font-display text-lg text-ink hover:text-sage-700">
                    {item.name}
                  </Link>
                  <p className="text-sm font-semibold text-ink-soft">{formatPrice(item.price)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => moveToCart(item)}
                    className="flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:text-sage-900"
                  >
                    <ShoppingBag size={15} /> Move to cart
                  </button>
                  <button
                    onClick={() => removeFromWishlist(item.slug)}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="flex items-center gap-1.5 text-sm text-ink-soft hover:text-terracotta-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

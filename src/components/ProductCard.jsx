"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, PawPrint, Check } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);
  const inWishlist = isInWishlist(product.slug);
  const outOfStock = product.stock <= 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addItem(product, product.sizes[0], 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sage-100 transition-shadow hover:shadow-lg"
    >
      <Link href={`/product/${product.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-square w-full overflow-hidden bg-sage-50">
          <motion.div
            className="relative h-full w-full"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              priority={index < 4}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
            />
          </motion.div>

          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.bestseller && (
              <span className="rounded-full bg-terracotta-500 px-2.5 py-1 text-[11px] font-semibold text-cream">
                Bestseller
              </span>
            )}
            {outOfStock && (
              <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-cream">
                Out of stock
              </span>
            )}
            {product.petFriendly && !outOfStock && (
              <span
                title="Pet-friendly"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-sage-700"
              >
                <PawPrint size={13} />
              </span>
            )}
          </div>

          <button
            onClick={handleWishlist}
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={inWishlist}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition-colors hover:text-terracotta-500"
          >
            <Heart size={17} fill={inWishlist ? "currentColor" : "none"} className={inWishlist ? "text-terracotta-500" : ""} />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-1 p-4">
          <div className="flex items-center justify-between gap-2 text-xs text-ink-soft">
            <span>{product.category}</span>
            <span>{product.light}</span>
          </div>
          <h3 className="font-display text-lg leading-snug text-ink">{product.name}</h3>
          <p className="text-sm text-ink-soft">{product.tagline}</p>
          <div className="mt-auto flex items-center justify-between pt-3">
            <span className="text-base font-semibold text-ink">
              {formatPrice(product.price)}
            </span>
            <button
              onClick={handleAddToCart}
              disabled={outOfStock}
              aria-label={`Add ${product.name} to cart`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-50 text-sage-700 transition-colors hover:bg-sage-600 hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
            >
              <motion.span
                key={justAdded ? "added" : "idle"}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
              >
                {justAdded ? <Check size={16} /> : <ShoppingBag size={16} />}
              </motion.span>
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

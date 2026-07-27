"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Check,
  ChevronRight,
  PawPrint,
  Sun,
  Droplets,
  Wind,
  Thermometer,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/format";
import Button from "@/components/Button";
import QuantitySelector from "@/components/QuantitySelector";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

export default function ProductDetailContent({ product, related }) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.slug);

  const outOfStock = product.stock <= 0;
  const lowStock = !outOfStock && product.stock <= 5;
  const price = product.price + (selectedSize.priceModifier || 0);

  const handleAddToCart = () => {
    if (outOfStock) return;
    addItem(product, selectedSize, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const careItems = [
    { icon: Sun, label: "Light", value: product.care.light },
    { icon: Droplets, label: "Water", value: product.care.water },
    { icon: Wind, label: "Humidity", value: product.care.humidity },
    { icon: Thermometer, label: "Temperature", value: product.care.temperature },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-sm text-ink-soft">
        <Link href="/" className="hover:text-sage-700">Home</Link>
        <ChevronRight size={14} />
        <Link href="/shop" className="hover:text-sage-700">Shop</Link>
        <ChevronRight size={14} />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-sage-50">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={product.images[activeImage]}
                  alt={`${product.name} — view ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-pressed={activeImage === i}
                  className={`relative h-20 w-20 overflow-hidden rounded-xl ring-2 transition-all ${
                    activeImage === i ? "ring-sage-600" : "ring-transparent hover:ring-sage-200"
                  }`}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-sage-50 px-2.5 py-1 font-medium text-sage-700">
              {product.category}
            </span>
            <span className="rounded-full bg-sage-50 px-2.5 py-1 font-medium text-sage-700">
              {product.light}
            </span>
            {product.petFriendly && (
              <span className="flex items-center gap-1 rounded-full bg-sage-50 px-2.5 py-1 font-medium text-sage-700">
                <PawPrint size={12} /> Pet-friendly
              </span>
            )}
          </div>

          <h1 className="mt-3 font-display text-4xl text-ink">{product.name}</h1>
          <p className="mt-1 text-ink-soft">{product.tagline}</p>

          <p className="mt-5 text-3xl font-semibold text-ink">{formatPrice(price)}</p>

          <div className="mt-2 flex items-center gap-2 text-sm">
            {outOfStock ? (
              <span className="flex items-center gap-1.5 text-terracotta-600">
                <span className="h-2 w-2 rounded-full bg-terracotta-500" /> Out of stock
              </span>
            ) : lowStock ? (
              <span className="flex items-center gap-1.5 text-terracotta-600">
                <span className="h-2 w-2 rounded-full bg-terracotta-500" /> Only {product.stock} left in stock
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sage-700">
                <span className="h-2 w-2 rounded-full bg-sage-500" /> In stock, ready to ship
              </span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-ink-soft">{product.description}</p>

          <div className="mt-8">
            <h2 className="mb-2 text-sm font-semibold text-ink">Size / Pot</h2>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    selectedSize.id === size.id
                      ? "border-sage-600 bg-sage-600 text-cream"
                      : "border-sage-100 bg-white text-ink hover:border-sage-400"
                  }`}
                >
                  {size.label}
                  {size.priceModifier > 0 && ` (+${formatPrice(size.priceModifier)})`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <h2 className="text-sm font-semibold text-ink">Quantity</h2>
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              onClick={handleAddToCart}
              disabled={outOfStock}
              variant="primary"
              className="min-w-[180px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="added"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={16} /> Added to Cart
                  </motion.span>
                ) : (
                  <motion.span key="idle">
                    {outOfStock ? "Out of Stock" : "Add to Cart"}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>

            <Button
              onClick={() => toggleWishlist(product)}
              variant="outline"
              aria-pressed={inWishlist}
            >
              <Heart size={16} fill={inWishlist ? "currentColor" : "none"} className={inWishlist ? "text-terracotta-500" : ""} />
              {inWishlist ? "In Wishlist" : "Add to Wishlist"}
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <h2 className="font-display text-2xl text-ink">Care Instructions</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {careItems.map((item) => (
            <div key={item.label} className="rounded-2xl border border-sage-100 bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-50 text-sage-700">
                <item.icon size={18} />
              </span>
              <h3 className="mt-3 font-display text-base text-ink">{item.label}</h3>
              <p className="mt-1 text-sm text-ink-soft">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <ScrollReveal>
            <h2 className="mb-6 font-display text-2xl text-ink">You Might Also Like</h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

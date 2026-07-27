"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Tag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import Button from "@/components/Button";
import QuantitySelector from "@/components/QuantitySelector";

const VALID_PROMOS = { LEAF10: 0.1, BLOOM15: 0.15 };
const SHIPPING_FLAT = 6.5;
const FREE_SHIPPING_THRESHOLD = 75;

export default function CartContent() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  const applyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (VALID_PROMOS[code]) {
      setPromo({ code, rate: VALID_PROMOS[code] });
      setPromoError("");
    } else {
      setPromo(null);
      setPromoError("That code isn't valid. Try LEAF10 or BLOOM15.");
    }
  };

  const discount = promo ? subtotal * promo.rate : 0;
  const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const total = subtotal - discount + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="font-display text-2xl text-ink">Your cart is empty</p>
        <p className="mt-2 text-ink-soft">Looks like you haven&apos;t added any plants yet.</p>
        <div className="mt-6 flex justify-center">
          <Button href="/shop">Browse the Shop</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl text-ink">Your Cart</h1>
      <p className="mt-2 text-ink-soft">{items.length} item{items.length !== 1 && "s"} ready for checkout</p>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ul className="divide-y divide-sage-100 rounded-2xl border border-sage-100 bg-white">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.li
                  key={`${item.slug}-${item.sizeId}`}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="flex gap-4 p-4 sm:p-5"
                >
                  <Link href={`/product/${item.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-sage-50">
                    <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link href={`/product/${item.slug}`} className="font-display text-lg text-ink hover:text-sage-700">
                          {item.name}
                        </Link>
                        <p className="text-sm text-ink-soft">{item.sizeLabel}</p>
                      </div>
                      <p className="font-semibold text-ink">
                        {formatPrice((item.basePrice + item.priceModifier) * item.quantity)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <QuantitySelector
                        quantity={item.quantity}
                        onChange={(q) => updateQuantity(item.slug, item.sizeId, q)}
                      />
                      <button
                        onClick={() => removeItem(item.slug, item.sizeId)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="flex items-center gap-1.5 text-sm text-ink-soft transition-colors hover:text-terracotta-600"
                      >
                        <Trash2 size={15} /> Remove
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <Link href="/shop" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-sage-700 hover:text-sage-900">
            &larr; Continue Shopping
          </Link>
        </div>

        <div className="h-fit rounded-2xl border border-sage-100 bg-white p-6">
          <h2 className="font-display text-xl text-ink">Order Summary</h2>

          <form onSubmit={applyPromo} className="mt-5">
            <label htmlFor="promo" className="mb-1.5 block text-xs font-medium text-ink-soft">
              Promo code
            </label>
            <div className="flex gap-2">
              <input
                id="promo"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="LEAF10"
                className="w-full rounded-full border border-sage-100 px-4 py-2 text-sm outline-none focus:border-sage-500"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-1 rounded-full bg-sage-50 px-4 py-2 text-sm font-medium text-sage-700 hover:bg-sage-100"
              >
                <Tag size={14} /> Apply
              </button>
            </div>
            {promoError && <p className="mt-1.5 text-xs text-terracotta-600">{promoError}</p>}
            {promo && (
              <p className="mt-1.5 text-xs text-sage-700">
                Code {promo.code} applied — {promo.rate * 100}% off
              </p>
            )}
          </form>

          <dl className="mt-6 space-y-2.5 border-t border-sage-100 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd className="text-ink">{formatPrice(subtotal)}</dd>
            </div>
            {promo && (
              <div className="flex justify-between text-sage-700">
                <dt>Discount</dt>
                <dd>-{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-soft">Shipping</dt>
              <dd className="text-ink">{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-sage-100 pt-3 text-base font-semibold text-ink">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          {subtotal < FREE_SHIPPING_THRESHOLD && (
            <p className="mt-3 text-xs text-ink-soft">
              Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.
            </p>
          )}

          <Button href="/checkout" className="mt-6 w-full">
            Proceed to Checkout <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CreditCard, Truck, PartyPopper } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import Button from "@/components/Button";

const STEPS = ["Shipping", "Payment", "Review"];
const SHIPPING_FLAT = 6.5;
const FREE_SHIPPING_THRESHOLD = 75;

const inputClasses =
  "w-full rounded-xl border border-sage-100 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-sage-500";

export default function CheckoutContent() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [orderNumber, setOrderNumber] = useState(null);
  const [shipping, setShipping] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    phone: "",
  });
  const [payment, setPayment] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FLAT;
  const total = subtotal + shippingCost;

  const updateShipping = (key) => (e) => setShipping((s) => ({ ...s, [key]: e.target.value }));
  const updatePayment = (key) => (e) => setPayment((p) => ({ ...p, [key]: e.target.value }));

  const goNext = (e) => {
    e.preventDefault();
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const placeOrder = (e) => {
    e.preventDefault();
    setOrderNumber(`LB-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
  };

  if (orderNumber) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-50 text-sage-700"
        >
          <PartyPopper size={28} />
        </motion.div>
        <h1 className="mt-6 font-display text-3xl text-ink">Order Confirmed!</h1>
        <p className="mt-2 text-ink-soft">
          Thank you — your order <span className="font-semibold text-ink">#{orderNumber}</span> has
          been placed. This is a demo checkout, so no payment was actually processed.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Back to Home</Button>
          <Button href="/shop" variant="outline">Keep Shopping</Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="font-display text-2xl text-ink">Your cart is empty</p>
        <p className="mt-2 text-ink-soft">Add a few plants before checking out.</p>
        <div className="mt-6 flex justify-center">
          <Button href="/shop">Browse the Shop</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl text-ink">Checkout</h1>

      <div className="mt-6 flex items-center gap-3">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                  i < step
                    ? "bg-sage-600 text-cream"
                    : i === step
                    ? "bg-terracotta-500 text-cream"
                    : "bg-sage-50 text-ink-soft"
                }`}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </span>
              <span className={`text-sm font-medium ${i === step ? "text-ink" : "text-ink-soft"}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && <span className="h-px w-8 bg-sage-100 sm:w-16" />}
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.form
                key="shipping"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                onSubmit={goNext}
                className="space-y-4 rounded-2xl border border-sage-100 bg-white p-6"
              >
                <div className="mb-2 flex items-center gap-2 text-sage-700">
                  <Truck size={18} />
                  <h2 className="font-display text-xl text-ink">Shipping Information</h2>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input required placeholder="Full name" value={shipping.fullName} onChange={updateShipping("fullName")} className={inputClasses} />
                  <input required type="email" placeholder="Email address" value={shipping.email} onChange={updateShipping("email")} className={inputClasses} />
                </div>
                <input required placeholder="Street address" value={shipping.address} onChange={updateShipping("address")} className={inputClasses} />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input required placeholder="City" value={shipping.city} onChange={updateShipping("city")} className={inputClasses} />
                  <input required placeholder="State" value={shipping.state} onChange={updateShipping("state")} className={inputClasses} />
                  <input required placeholder="ZIP code" value={shipping.zip} onChange={updateShipping("zip")} className={inputClasses} />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input placeholder="Phone number" value={shipping.phone} onChange={updateShipping("phone")} className={inputClasses} />
                  <select value={shipping.country} onChange={updateShipping("country")} className={inputClasses}>
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                  </select>
                </div>
                <div className="pt-2">
                  <Button type="submit">Continue to Payment</Button>
                </div>
              </motion.form>
            )}

            {step === 1 && (
              <motion.form
                key="payment"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                onSubmit={goNext}
                className="space-y-4 rounded-2xl border border-sage-100 bg-white p-6"
              >
                <div className="mb-2 flex items-center gap-2 text-sage-700">
                  <CreditCard size={18} />
                  <h2 className="font-display text-xl text-ink">Payment Details</h2>
                </div>
                <p className="rounded-xl bg-sage-50 px-4 py-2.5 text-xs text-sage-700">
                  Demo checkout — this is a mock payment step. No real card is charged.
                </p>
                <input required placeholder="Name on card" value={payment.cardName} onChange={updatePayment("cardName")} className={inputClasses} />
                <input
                  required
                  placeholder="Card number"
                  inputMode="numeric"
                  maxLength={19}
                  value={payment.cardNumber}
                  onChange={updatePayment("cardNumber")}
                  className={inputClasses}
                />
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="MM / YY" value={payment.expiry} onChange={updatePayment("expiry")} className={inputClasses} />
                  <input required placeholder="CVC" inputMode="numeric" maxLength={4} value={payment.cvc} onChange={updatePayment("cvc")} className={inputClasses} />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="outline" onClick={goBack}>Back</Button>
                  <Button type="submit">Review Order</Button>
                </div>
              </motion.form>
            )}

            {step === 2 && (
              <motion.form
                key="review"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                onSubmit={placeOrder}
                className="space-y-5 rounded-2xl border border-sage-100 bg-white p-6"
              >
                <h2 className="font-display text-xl text-ink">Review &amp; Place Order</h2>
                <div className="rounded-xl bg-sage-50 p-4 text-sm text-ink-soft">
                  <p className="font-semibold text-ink">Shipping to</p>
                  <p>{shipping.fullName}</p>
                  <p>{shipping.address}, {shipping.city}, {shipping.state} {shipping.zip}</p>
                  <p>{shipping.country}</p>
                </div>
                <div className="rounded-xl bg-sage-50 p-4 text-sm text-ink-soft">
                  <p className="font-semibold text-ink">Payment</p>
                  <p>Card ending in {payment.cardNumber.slice(-4).padStart(4, "•") || "••••"}</p>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="outline" onClick={goBack}>Back</Button>
                  <Button type="submit" variant="terracotta">Place Order — {formatPrice(total)}</Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="h-fit rounded-2xl border border-sage-100 bg-white p-6">
          <h2 className="font-display text-xl text-ink">Order Summary</h2>
          <ul className="mt-4 space-y-4">
            {items.map((item) => (
              <li key={`${item.slug}-${item.sizeId}`} className="flex gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-sage-50">
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-sage-600 text-[10px] font-semibold text-cream">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium text-ink">{item.name}</p>
                  <p className="text-ink-soft">{item.sizeLabel}</p>
                </div>
                <p className="text-sm font-semibold text-ink">
                  {formatPrice((item.basePrice + item.priceModifier) * item.quantity)}
                </p>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2.5 border-t border-sage-100 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd className="text-ink">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Shipping</dt>
              <dd className="text-ink">{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</dd>
            </div>
            <div className="flex justify-between border-t border-sage-100 pt-3 text-base font-semibold text-ink">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

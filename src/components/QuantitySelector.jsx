"use client";

import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({ quantity, onChange, min = 1, max = 99 }) {
  const dec = () => onChange(Math.max(min, quantity - 1));
  const inc = () => onChange(Math.min(max, quantity + 1));

  return (
    <div className="inline-flex items-center rounded-full border border-sage-100 bg-white">
      <button
        type="button"
        onClick={dec}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-sage-50 hover:text-sage-700 disabled:opacity-30"
      >
        <Minus size={15} />
      </button>
      <span className="w-8 text-center text-sm font-semibold text-ink" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={inc}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-sage-50 hover:text-sage-700 disabled:opacity-30"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}

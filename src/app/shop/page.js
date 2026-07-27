import { Suspense } from "react";
import ShopContent from "./ShopContent";

export const metadata = {
  title: "Shop All Plants",
  description:
    "Browse our full collection of hand-picked houseplants. Filter by plant type, light needs, size, price, and pet-friendliness.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-20 text-center text-ink-soft">Loading plants…</div>}>
      <ShopContent />
    </Suspense>
  );
}

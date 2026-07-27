"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Search, Heart, ShoppingBag, Leaf } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/blog", label: "Plant Care" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function IconBadge({ count }) {
  if (!count) return null;
  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={count}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.4, opacity: 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 20 }}
        className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta-500 px-1 text-[11px] font-semibold text-cream"
      >
        {count}
      </motion.span>
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { totalItems: cartCount } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    router.push(query.trim() ? `/shop?search=${encodeURIComponent(query.trim())}` : "/shop");
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={false}
      animate={{
        boxShadow: scrolled
          ? "0 8px 24px -12px rgba(44, 40, 34, 0.18)"
          : "0 0px 0px rgba(0,0,0,0)",
      }}
      className="sticky top-0 z-40 border-b border-sage-100/70 bg-cream/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setMobileOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-600 text-cream">
            <Leaf size={18} strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl font-medium text-ink">
            Leaf &amp; Bloom
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-sage-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <div className="hidden sm:block">
            <AnimatePresence initial={false}>
              {searchOpen ? (
                <motion.form
                  onSubmit={handleSearch}
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 220, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onBlur={() => !query && setSearchOpen(false)}
                    type="search"
                    placeholder="Search plants…"
                    aria-label="Search plants"
                    className="w-full rounded-full border border-sage-100 bg-white px-4 py-2 text-sm text-ink outline-none focus:border-sage-500"
                  />
                </motion.form>
              ) : (
                <motion.button
                  key="search-btn"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open search"
                  className="rounded-full p-2 text-ink-soft transition-colors hover:bg-sage-50 hover:text-sage-700"
                >
                  <Search size={20} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative rounded-full p-2 text-ink-soft transition-colors hover:bg-sage-50 hover:text-sage-700"
          >
            <Heart size={20} />
            <IconBadge count={wishlistCount} />
          </Link>

          <Link
            href="/cart"
            aria-label={`Cart, ${cartCount} items`}
            className="relative rounded-full p-2 text-ink-soft transition-colors hover:bg-sage-50 hover:text-sage-700"
          >
            <ShoppingBag size={20} />
            <IconBadge count={cartCount} />
          </Link>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="rounded-full p-2 text-ink-soft transition-colors hover:bg-sage-50 hover:text-sage-700 md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-sage-100 bg-cream md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <form onSubmit={handleSearch} className="mb-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="search"
                  placeholder="Search plants…"
                  aria-label="Search plants"
                  className="w-full rounded-full border border-sage-100 bg-white px-4 py-2 text-sm outline-none focus:border-sage-500"
                />
              </form>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink-soft hover:bg-sage-50 hover:text-sage-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

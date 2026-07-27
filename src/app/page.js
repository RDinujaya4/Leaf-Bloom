import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, Leaf, ShieldCheck } from "lucide-react";
import Hero from "@/components/Hero";
import ScrollReveal from "@/components/ScrollReveal";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import Button from "@/components/Button";
import { products } from "@/data/products";

const featured = products.filter((p) => p.bestseller);

const categoryHighlights = [
  { category: "Tropical", label: "Tropical Statement Plants", image: products.find((p) => p.slug === "monstera-deliciosa").images[0] },
  { category: "Succulent", label: "Succulents & Cacti", image: products.find((p) => p.slug === "assorted-succulents").images[0] },
  { category: "Trailing", label: "Trailing & Hanging", image: products.find((p) => p.slug === "golden-pothos").images[0] },
  { category: "Low-Light", label: "Low-Light Survivors", image: products.find((p) => p.slug === "snake-plant").images[0] },
  { category: "Flowering", label: "Flowering Favorites", image: products.find((p) => p.slug === "peace-lily").images[0] },
  { category: "Fern", label: "Ferns & Foliage", image: products.find((p) => p.slug === "boston-fern").images[0] },
];

const perks = [
  { icon: Truck, title: "Careful Delivery", body: "Every plant is packed by hand and shipped with next-day care instructions." },
  { icon: Leaf, title: "Grower Direct", body: "Sourced from small, sustainable greenhouses we've partnered with for years." },
  { icon: ShieldCheck, title: "30-Day Guarantee", body: "Arrives unhappy? We'll replace it, no questions asked." },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-b border-sage-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
          {perks.map((perk) => (
            <div key={perk.title} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-700">
                <perk.icon size={20} />
              </span>
              <div>
                <h3 className="font-display text-base text-ink">{perk.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{perk.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-500">
              Fan Favorites
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              Our Bestselling Plants
            </h2>
          </div>
          <Link
            href="/shop"
            className="group flex items-center gap-1 text-sm font-semibold text-sage-700 hover:text-sage-900"
          >
            Shop all plants
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-sage-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-500">
              Shop by Category
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              Find Your Perfect Plant
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
            {categoryHighlights.map((cat, i) => (
              <ScrollReveal key={cat.category} delay={i * 0.05}>
                <Link
                  href={`/shop?category=${encodeURIComponent(cat.category)}`}
                  className="group relative block aspect-4/3 overflow-hidden rounded-2xl"
                >
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-display text-lg text-cream sm:text-xl">
                    {cat.label}
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <ScrollReveal>
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1508857650881-64475119d798?auto=format&fit=crop&w=1200&q=80"
                alt="Rows of healthy plants growing in a sunlit greenhouse"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-500">
              Our Story
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              Grown with patience, shipped with care
            </h2>
            <p className="mt-4 text-ink-soft">
              Leaf &amp; Bloom started with a single greenhouse and a simple
              belief: healthy plants and honest advice shouldn&apos;t be hard to
              find. Every plant we sell is hand-inspected before it ships, and
              every care guide is written from real experience — not
              guesswork.
            </p>
            <div className="mt-6">
              <Button href="/about" variant="outline">
                Read Our Story
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-sage-900 py-20 text-cream">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-100">
              Join the Leaf &amp; Bloom Community
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">
              Get plant care tips in your inbox
            </h2>
            <p className="mt-3 text-cream/75">
              Seasonal care reminders, styling ideas, and first access to new
              arrivals — no spam, ever.
            </p>
            <div className="mt-6 flex justify-center">
              <Newsletter variant="dark" />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

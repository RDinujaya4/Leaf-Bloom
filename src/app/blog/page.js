import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { blogPosts } from "@/data/blogPosts";

export const metadata = {
  title: "Plant Care Guides",
  description:
    "Watering schedules, repotting tips, styling ideas, and everything else you need to keep your houseplants thriving.",
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-500">
          Plant Care Guides
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink">
          Grow With Confidence
        </h1>
        <p className="mt-2 max-w-xl text-ink-soft">
          Practical, no-nonsense advice from our team of growers — so every
          plant you bring home actually thrives.
        </p>
      </div>

      <ScrollReveal>
        <Link
          href={`/blog/${featured.slug}`}
          className="group mb-12 grid grid-cols-1 gap-6 overflow-hidden rounded-2xl border border-sage-100 bg-white lg:grid-cols-2"
        >
          <div className="relative aspect-16/10 overflow-hidden lg:aspect-auto">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-wide text-sage-700">
              {featured.category} &middot; {formatDate(featured.date)}
            </span>
            <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 text-ink-soft">{featured.excerpt}</p>
            <span className="mt-5 flex items-center gap-1 text-sm font-semibold text-sage-700">
              Read the guide
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post, i) => (
          <ScrollReveal key={post.slug} delay={i * 0.05}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sage-100 bg-white"
            >
              <div className="relative aspect-16/10 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-sage-700">
                  {post.category} &middot; {post.readTime}
                </span>
                <h3 className="mt-2 font-display text-lg text-ink">{post.title}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-soft">{post.excerpt}</p>
                <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-sage-700">
                  Read more
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

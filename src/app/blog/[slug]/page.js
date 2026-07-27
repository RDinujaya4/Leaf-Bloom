import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { blogPosts, getPostBySlug } from "@/data/blogPosts";
import ScrollReveal from "@/components/ScrollReveal";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const more = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-sm text-ink-soft">
        <Link href="/" className="hover:text-sage-700">Home</Link>
        <ChevronRight size={14} />
        <Link href="/blog" className="hover:text-sage-700">Plant Care</Link>
        <ChevronRight size={14} />
        <span className="text-ink">{post.title}</span>
      </nav>

      <span className="text-xs font-semibold uppercase tracking-wide text-sage-700">
        {post.category} &middot; {formatDate(post.date)} &middot; {post.readTime}
      </span>
      <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
        {post.title}
      </h1>
      <p className="mt-4 text-sm text-ink-soft">By {post.author}</p>

      <div className="relative mt-8 aspect-16/9 overflow-hidden rounded-2xl">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>

      <div className="prose-custom mt-10 space-y-5 text-[17px] leading-relaxed text-ink-soft">
        {post.content.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {more.length > 0 && (
        <div className="mt-16 border-t border-sage-100 pt-10">
          <h2 className="mb-6 font-display text-2xl text-ink">More Care Guides</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {more.map((p, i) => (
              <ScrollReveal key={p.slug} delay={i * 0.05}>
                <Link href={`/blog/${p.slug}`} className="group block">
                  <div className="relative aspect-16/10 overflow-hidden rounded-xl">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-base text-ink group-hover:text-sage-700">
                    {p.title}
                  </h3>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

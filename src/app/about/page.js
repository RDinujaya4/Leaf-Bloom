import Image from "next/image";
import { Sprout, Recycle, HeartHandshake, Users } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";

export const metadata = {
  title: "About Us",
  description:
    "The story behind Leaf & Bloom — how we source our plants, why sustainability guides every decision, and the people who make it happen.",
};

const values = [
  {
    icon: Sprout,
    title: "Grower Direct",
    body: "We partner with small, family-run greenhouses we've known for years — no big-box middlemen.",
  },
  {
    icon: Recycle,
    title: "Sustainably Minded",
    body: "Peat-free soil, recyclable nursery pots, and compostable packaging in every shipment.",
  },
  {
    icon: HeartHandshake,
    title: "Hand-Inspected",
    body: "Every single plant is checked for pests and root health before it ever leaves our greenhouse.",
  },
  {
    icon: Users,
    title: "Real Plant People",
    body: "Our care guides are written by our own growers, not copied from someone else's blog.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1603436326383-5e88ea4953b2?auto=format&fit=crop&w=1920&q=80"
          alt="A woman carefully watering houseplants at home"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/25 to-ink/10" />
        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col justify-end px-4 pb-14 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-100">
            Our Story
          </p>
          <h1 className="mt-2 max-w-xl font-display text-4xl text-cream sm:text-5xl">
            Rooted in patience, grown with care
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-ink">
              It started with one greenhouse and a simple idea
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              Leaf &amp; Bloom began as a single greenhouse on the edge of
              town, run by a small team who believed that buying a houseplant
              online shouldn&apos;t feel like a gamble. Too many plants arrived
              stressed, root-bound, or mislabeled — so we set out to do it
              differently: source thoughtfully, inspect everything by hand,
              and write care guides based on what actually works.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Today we work with a small network of independent growers
              across the region, but the promise hasn&apos;t changed — a healthy
              plant, honest advice, and a team that actually knows what
              they&apos;re talking about.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="bg-sage-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <ScrollReveal>
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1518994603110-1912b3272afd?auto=format&fit=crop&w=1200&q=80"
                  alt="Rows of young plants growing inside a bright greenhouse"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-500">
                Sourcing &amp; Sustainability
              </p>
              <h2 className="mt-2 font-display text-3xl text-ink">
                Better for your home, better for the planet
              </h2>
              <p className="mt-4 text-ink-soft">
                We choose growers who share our standards: peat-free growing
                mixes, integrated pest management instead of heavy
                pesticides, and water-efficient irrigation. Every order ships
                in recyclable or compostable packaging, and we&apos;re always
                working to cut down on plastic further.
              </p>
              <p className="mt-4 text-ink-soft">
                It&apos;s slower and costs a little more than sourcing at scale —
                but it&apos;s the only way we&apos;re willing to run this business.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-500">
            What We Stand For
          </p>
          <h2 className="mt-2 font-display text-3xl text-ink">Our Values</h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-sage-100 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-50 text-sage-700">
                  <v.icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-lg text-ink">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{v.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-sage-900 py-20 text-center text-cream">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl">
              Ready to bring a little green into your home?
            </h2>
            <div className="mt-6 flex justify-center">
              <Button href="/shop" variant="terracotta">
                Shop All Plants
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

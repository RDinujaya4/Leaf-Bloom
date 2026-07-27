"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/Button";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[92vh] min-h-[600px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 h-[130%]">
        <Image
          src="https://images.unsplash.com/photo-1601985705806-5b9a71f6004f?auto=format&fit=crop&w=1920&q=80"
          alt="A sunlit plant shop interior filled with lush houseplants on wooden shelving"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/25 to-ink/10" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full max-w-7xl flex-col justify-end px-4 pb-20 sm:mx-auto sm:px-6 lg:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sage-100"
        >
          Hand-picked houseplants, delivered with care
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl font-display text-5xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl"
        >
          Bring the outdoors in
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-5 max-w-md text-base text-cream/85 sm:text-lg"
        >
          Curated, healthy houseplants and honest care guidance — from
          easy-going Snake Plants to statement Fiddle Leaf Figs.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <Button href="/shop" variant="terracotta">
            Shop All Plants
          </Button>
          <Button
            href="/blog"
            variant="outline"
            className="border-cream/50 bg-ink/25 text-cream backdrop-blur-sm hover:border-cream hover:bg-white/15 hover:text-cream"
          >
            Explore Care Guides
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

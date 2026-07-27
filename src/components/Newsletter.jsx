"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import Button from "@/components/Button";

export default function Newsletter({ variant = "light" }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const dark = variant === "dark";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div>
      {submitted ? (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-sm font-medium ${dark ? "text-sage-100" : "text-sage-700"}`}
        >
          Thanks for joining! Watch your inbox for care tips and new arrivals.
        </motion.p>
      ) : (
        <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className={`w-full rounded-full border px-4 py-3 text-sm outline-none transition-colors ${
              dark
                ? "border-cream/20 bg-white/10 text-cream placeholder:text-cream/50 focus:border-cream/60"
                : "border-sage-100 bg-white text-ink placeholder:text-ink-soft/50 focus:border-sage-500"
            }`}
          />
          <Button type="submit" variant={dark ? "terracotta" : "primary"} className="shrink-0 px-4">
            <Send size={16} />
            <span className="hidden sm:inline">Subscribe</span>
          </Button>
        </form>
      )}
    </div>
  );
}

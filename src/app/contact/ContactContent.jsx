"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Mail, MapPin, Phone, Send } from "lucide-react";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";

const FAQS = [
  {
    q: "How is my plant packaged for shipping?",
    a: "Every plant ships in a snug, custom-fit box with a stabilized nursery pot and biodegradable padding to prevent shifting. Larger plants ship in reinforced, breathable sleeves.",
  },
  {
    q: "What if my plant arrives damaged?",
    a: "We back every order with a 30-day guarantee. Email us a photo within 48 hours of delivery and we'll send a free replacement or issue a full refund.",
  },
  {
    q: "Do you ship nationwide?",
    a: "Yes — we currently ship to all 50 U.S. states, with delivery typically taking 3-5 business days depending on your location.",
  },
  {
    q: "How do I know which plant is right for my space?",
    a: "Check the light needs and size listed on each product page, or browse our Plant Care Guides for room-by-room recommendations. Still unsure? Send us a message below.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "Orders can be modified within 2 hours of purchase. Reach out as soon as possible and our team will do what we can to help.",
  },
];

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-sage-100 py-4">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="font-display text-lg text-ink">{item.q}</span>
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0 text-ink-soft">
          <ChevronDown size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-sm leading-relaxed text-ink-soft">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactContent() {
  const [openIndex, setOpenIndex] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", topic: "General Question", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClasses =
    "w-full rounded-xl border border-sage-100 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-sage-500";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-500">
          We&apos;re Here to Help
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink">Get in Touch</h1>
        <p className="mt-2 max-w-xl text-ink-soft">
          Questions about an order, plant care, or anything else? Check the
          FAQ below or send us a message directly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
        <ScrollReveal>
          <h2 className="mb-2 font-display text-2xl text-ink">Frequently Asked Questions</h2>
          <div>
            {FAQS.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>

          <div className="mt-10 space-y-4 rounded-2xl border border-sage-100 bg-white p-6">
            <div className="flex items-center gap-3 text-sm text-ink-soft">
              <Mail size={17} className="text-sage-700" /> hello@leafandbloom.example
            </div>
            <div className="flex items-center gap-3 text-sm text-ink-soft">
              <Phone size={17} className="text-sage-700" /> (555) 012-3456
            </div>
            <div className="flex items-center gap-3 text-sm text-ink-soft">
              <MapPin size={17} className="text-sage-700" /> 128 Greenhouse Lane, Portland, OR
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="rounded-2xl border border-sage-100 bg-white p-6 sm:p-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10 text-center"
              >
                <h2 className="font-display text-2xl text-ink">Message sent!</h2>
                <p className="mt-2 text-ink-soft">
                  Thanks for reaching out — our team typically replies within
                  one business day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-2xl text-ink">Send Us a Message</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input required placeholder="Your name" value={form.name} onChange={update("name")} className={inputClasses} />
                  <input required type="email" placeholder="Email address" value={form.email} onChange={update("email")} className={inputClasses} />
                </div>
                <select value={form.topic} onChange={update("topic")} className={inputClasses}>
                  <option>General Question</option>
                  <option>Order Support</option>
                  <option>Plant Care Help</option>
                  <option>Wholesale Inquiry</option>
                </select>
                <textarea
                  required
                  placeholder="How can we help?"
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  className={inputClasses}
                />
                <Button type="submit" className="w-full">
                  <Send size={16} /> Send Message
                </Button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

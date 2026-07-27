"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-sage-600 text-cream hover:bg-sage-700 focus-visible:outline-sage-700",
  terracotta:
    "bg-terracotta-500 text-cream hover:bg-terracotta-600 focus-visible:outline-terracotta-600",
  outline:
    "border border-ink/20 bg-transparent text-ink hover:border-sage-600 hover:text-sage-700 focus-visible:outline-sage-600",
  ghost: "bg-transparent text-ink hover:bg-sage-50 focus-visible:outline-sage-600",
};

export default function Button({
  children,
  variant = "primary",
  href,
  className = "",
  disabled = false,
  type = "button",
  onClick,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`;

  const motionProps = disabled
    ? {}
    : { whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 } };

  if (href && !disabled) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link href={href} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  );
}

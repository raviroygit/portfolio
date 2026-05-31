"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Drop-in replacement for the old react-reveal <Fade> used across the page.
// Fades content in on scroll into view (once).
export default function FadeIn({
  children,
  duration = 0.7,
}: {
  children: ReactNode;
  duration?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration }}
    >
      {children}
    </motion.div>
  );
}

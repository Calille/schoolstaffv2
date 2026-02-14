"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function PlatformCTAStrip() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-[80px] md:py-[100px]"
      style={{ background: "var(--bg-warm)" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-[1280px] mx-auto px-6 md:px-10 text-center"
      >
        <h2 className="font-serif font-semibold text-[1.8rem] md:text-[2rem] leading-[1.2] mb-4">
          See it in action.
        </h2>
        <p className="font-sans text-[0.95rem] md:text-[1.05rem] text-[var(--text-secondary)] mb-8 max-w-[480px] mx-auto">
          Book a 15-minute demo and we&apos;ll walk you through the platform.
        </p>
        <a
          href="#"
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-[var(--accent-primary)] text-white font-sans font-semibold text-[0.9rem] hover:bg-[var(--accent-vivid)] hover:scale-[1.03] hover:shadow-[var(--shadow-glow)] transition-all duration-250"
        >
          Book a demo →
        </a>
      </motion.div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reassurances = [
  "No sign-up fee",
  "No commission",
  "No subscription",
  "Full rate, every time",
];

export default function FreeForTeachers() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-[100px] md:py-[140px]"
      style={{ background: "var(--bg-warm)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="section-label text-center mb-5"
        >
          02 / FOR TEACHERS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif font-semibold text-[2rem] md:text-[2.5rem] text-center leading-[1.15] mb-5"
        >
          Free for teachers. Always.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="font-sans text-[0.95rem] md:text-[1.05rem] text-center text-[var(--text-secondary)] max-w-[600px] mx-auto mb-10"
        >
          Join our Perm Bank, Temp Bank, or both — completely free. No sign-up
          fees, no subscription, no commission deducted from your pay. You see
          the rate, you earn the rate. That&apos;s it.
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {reassurances.map((r, i) => (
            <motion.span
              key={r}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
              className="font-mono text-[0.85rem] md:text-[0.9rem] text-[var(--accent-emerald)]"
            >
              ✓ {r}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

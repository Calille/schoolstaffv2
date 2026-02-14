"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const schools = [
  "Riverside Academy Trust",
  "Norfolk County Schools",
  "St Catherine's Partnership",
  "Oakfield MAT",
  "Brighton & Hove Schools",
];

export default function SocialProof() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-14 md:py-16"
      style={{ background: "var(--bg-warm)" }}
    >
      {/* Gold lines top and bottom */}
      <div className="absolute top-0 left-0 right-0 gold-divider" />
      <div className="absolute bottom-0 left-0 right-0 gold-divider" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3 }}
        className="max-w-[1280px] mx-auto px-6 md:px-10 text-center"
      >
        <p className="font-sans font-semibold text-[0.9rem] uppercase tracking-[0.18em] text-[var(--accent-gold)] mb-6">
          TRUSTED BY SCHOOLS ACROSS THE UK
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          {schools.map((school, i) => (
            <span key={school} className="flex items-center">
              <span className="font-sans font-semibold text-[0.82rem] md:text-[0.85rem] text-[var(--text-secondary)]">
                {school}
              </span>
              {i < schools.length - 1 && (
                <span className="ml-3 text-[var(--border-gold)] text-[0.5rem]">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

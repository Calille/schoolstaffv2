"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "1",
    title: "Choose your bank",
    desc: "Perm Bank for permanent roles, Temp Bank for supply, or both. Add your qualifications and preferences. Takes 5 minutes.",
  },
  {
    num: "2",
    title: "Browse and apply directly",
    desc: "Search live roles filtered to your preferences. See pay upfront. Apply directly to schools with one tap.",
  },
  {
    num: "3",
    title: "Get hired on your terms",
    desc: "Permanent contracts or daily supply work \u2014 you choose. Transparent pay, no middleman.",
  },
];

export default function TeacherHowItWorks() {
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
          04 / HOW IT WORKS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif font-semibold text-[2rem] md:text-[2.5rem] text-center leading-[1.15] mb-14 md:mb-20"
        >
          Three steps. That&apos;s it.
        </motion.h2>

        <div className="max-w-[440px] mx-auto relative">
          {/* Dashed emerald vertical line */}
          <div
            className="absolute left-[22px] top-12 bottom-12 w-px"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, var(--accent-emerald) 0px, var(--accent-emerald) 4px, transparent 4px, transparent 12px)",
            }}
          />

          <div className="space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.15 }}
                className="flex gap-6 relative"
              >
                <div
                  className="font-mono text-[2.5rem] md:text-[3rem] font-medium leading-none shrink-0 w-11 text-center relative z-10"
                  style={{ color: "var(--accent-emerald)", opacity: 0.2 }}
                >
                  {step.num}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-[1rem] text-[var(--text-primary)] mb-1.5">
                    {step.title}
                  </h4>
                  <p className="font-sans text-[0.9rem] text-[var(--text-secondary)] leading-[1.65]">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.8 }}
          className="text-center mt-10 font-mono text-[0.78rem] text-[var(--text-secondary)]"
        >
          Free forever. No hidden fees. No catches.
        </motion.p>
      </div>
    </section>
  );
}

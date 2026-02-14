"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const schoolSteps = [
  {
    num: "1",
    title: "Create your school account",
    desc: "Add your details and preferences. Free to get started.",
  },
  {
    num: "2",
    title: "Post roles for free",
    desc: "Permanent, long-term, or supply. Takes 90 seconds.",
  },
  {
    num: "3",
    title: "Hire and only pay on success",
    desc: "Flat fee on permanent hire. Day rate for supply cover.",
  },
];

const teacherSteps = [
  {
    num: "1",
    title: "Choose your bank",
    desc: "Perm Bank, Temp Bank, or both. Always free.",
  },
  {
    num: "2",
    title: "Browse live roles",
    desc: "Filter by location, type, pay. Apply directly to schools.",
  },
  {
    num: "3",
    title: "Get hired on your terms",
    desc: "Transparent pay, no agency middleman.",
  },
];

function StepColumn({
  steps,
  label,
  accentColor,
  delay,
}: {
  steps: typeof schoolSteps;
  label: string;
  accentColor: string;
  delay: number;
}) {
  return (
    <div>
      <p
        className="font-sans font-bold text-[0.9rem] uppercase tracking-[0.18em] mb-8"
        style={{ color: accentColor }}
      >
        {label}
      </p>
      <div className="space-y-8 relative">
        {/* Dashed gold vertical line */}
        <div
          className="absolute left-[18px] top-8 bottom-8 w-px"
          style={{
            backgroundImage: `repeating-linear-gradient(to bottom, var(--accent-gold) 0px, var(--accent-gold) 4px, transparent 4px, transparent 12px)`,
          }}
        />
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, delay: delay + i * 0.15 }}
            className="flex gap-5 relative"
          >
            <div
              className="font-mono text-[2.2rem] md:text-[2.5rem] font-medium leading-none shrink-0 w-9 text-center relative z-10"
              style={{ color: accentColor, opacity: 0.2 }}
            >
              {step.num}
            </div>
            <div>
              <h4 className="font-sans font-bold text-[0.95rem] text-[var(--text-primary)] mb-1">
                {step.title}
              </h4>
              <p className="font-sans text-[0.85rem] text-[var(--text-secondary)] leading-[1.6]">
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function GetStarted() {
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
          05 / GET STARTED
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif font-semibold text-[2rem] md:text-[2.5rem] text-center leading-[1.15] mb-14 md:mb-20"
          style={{ color: "var(--text-primary)" }}
        >
          Up and running in under five minutes.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-8 relative max-w-[800px] mx-auto">
          {/* Gold vertical divider */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px origin-top"
            style={{ background: "var(--border-gold)" }}
          />

          <div className="md:pr-8">
            <StepColumn
              steps={schoolSteps}
              label="SCHOOLS"
              accentColor="var(--accent-primary)"
              delay={0}
            />
          </div>
          <div className="md:pl-8">
            <StepColumn
              steps={teacherSteps}
              label="TEACHERS"
              accentColor="var(--accent-emerald)"
              delay={0.1}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

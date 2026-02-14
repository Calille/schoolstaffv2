"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

function StatBlock({
  value,
  suffix,
  prefix,
  label,
  delay,
  end,
  decimals,
}: {
  value?: string;
  suffix?: string;
  prefix?: string;
  label: string;
  delay: number;
  end: number;
  decimals?: number;
}) {
  const [count, ref] = useCountUp(end, 2000, decimals);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <p
        ref={ref as React.RefObject<HTMLParagraphElement>}
        className="font-mono text-[2.5rem] md:text-[3.5rem] font-medium leading-none mb-2"
        style={{ color: "var(--text-primary)" }}
      >
        {prefix}
        {decimals ? count.toFixed(decimals) : count}
        {suffix}
      </p>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.4, delay: delay + 0.3 }}
        className="w-10 h-[1px] mx-auto mb-3 origin-center"
        style={{ background: "var(--accent-gold)" }}
      />
      <p className="font-sans text-[0.85rem] md:text-[0.9rem] text-[var(--text-secondary)]">
        {label}
      </p>
    </motion.div>
  );
}

export default function ByTheNumbers() {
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
          03 / THE IMPACT
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif font-semibold text-[2.2rem] md:text-[3rem] text-center leading-[1.15] mb-14 md:mb-20"
          style={{ color: "var(--text-primary)" }}
        >
          The numbers speak.
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          <StatBlock
            end={98}
            suffix="%"
            label="of bookings filled successfully"
            delay={0}
          />
          <StatBlock
            prefix="<"
            end={20}
            suffix="min"
            label="average time to fill an emergency role"
            delay={0.1}
          />
          <StatBlock
            end={4.9}
            suffix="/5"
            label="average school satisfaction rating"
            delay={0.2}
            decimals={1}
          />
          <StatBlock
            prefix="£"
            end={2.4}
            suffix="M+"
            label="saved vs traditional agency fees"
            delay={0.3}
            decimals={1}
          />
        </div>
      </div>
    </section>
  );
}

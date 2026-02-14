"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const points = [
  {
    title: "Free to post",
    body: "Post unlimited roles \u2014 permanent, long-term, or supply \u2014 at no cost. You only pay when you make a successful permanent hire.",
  },
  {
    title: "One flat fee",
    body: "The same price whether you\u2019re hiring an NQT or a Head of Department. No percentage of salary, no hidden extras.",
  },
  {
    title: "Supply at a day rate",
    body: "Need daily cover? Simple day rate for supply and temp bookings. No markup surprises, no invoice disputes.",
  },
];

export default function PricingTeaser() {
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
          04 / PRICING THAT MAKES SENSE
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif font-semibold text-[2rem] md:text-[2.5rem] text-center leading-[1.15] mb-14 md:mb-20"
        >
          Transparent pricing. No surprises.
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10 max-w-[900px] mx-auto">
          {points.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              className="text-center md:text-left"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="h-[2px] w-12 mb-5 origin-left mx-auto md:mx-0"
                style={{ background: "var(--accent-gold)" }}
              />
              <h3 className="font-sans font-bold text-[1rem] text-[var(--text-primary)] mb-2">
                {point.title}
              </h3>
              <p className="font-sans text-[0.9rem] leading-[1.65] text-[var(--text-secondary)]">
                {point.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="/pricing"
            className="inline-flex items-center font-sans font-semibold text-[0.9rem] text-[var(--accent-primary)] hover:text-[var(--accent-vivid)] transition-colors"
          >
            See full pricing →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

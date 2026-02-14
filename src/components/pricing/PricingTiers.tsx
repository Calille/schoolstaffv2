"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pricingCards = [
  {
    name: "Permanent Hire",
    tagline: "Post for free. Pay when you hire.",
    price: "Flat fee",
    priceLabel: "per successful hire",
    features: [
      "Post unlimited permanent roles for free",
      "Same fee for every role — NQT to Head of Department",
      "Access to our full Perm Bank",
      "Smart matching and candidate ranking",
      "No percentage of salary",
      "No hidden extras",
    ],
    cta: "Start posting for free",
    ctaVariant: "solid" as const,
    highlight: true,
    borderColor: "var(--accent-primary)",
  },
  {
    name: "Supply & Temp",
    tagline: "Cover when you need it. Simple day rate.",
    price: "Day rate",
    priceLabel: "per booking day",
    features: [
      "Post supply and temp roles for free",
      "Access to fully compliant Temp Bank",
      "DBS verified, references checked",
      "Same-day matching available",
      "No minimum bookings",
      "No subscription required",
    ],
    cta: "Get started free",
    ctaVariant: "outline" as const,
    highlight: false,
    borderColor: "var(--accent-emerald)",
  },
];

export default function PricingTiers() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-[80px] md:py-[120px]"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="section-label text-center mb-5"
        >
          01 / FOR SCHOOLS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif font-semibold text-[2rem] md:text-[2.5rem] text-center leading-[1.15] mb-4"
          style={{ color: "var(--text-primary)" }}
        >
          No subscriptions. No percentage cuts.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="font-sans text-[0.95rem] md:text-[1.05rem] text-center text-[var(--text-secondary)] max-w-[600px] mx-auto mb-14 md:mb-20"
        >
          Post roles for free. Only pay when you make a successful permanent
          hire or book supply cover. That&apos;s it.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-[800px] mx-auto items-start">
          {pricingCards.map((card, i) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.45,
                delay: 0.1 + i * 0.15,
              }}
              className="relative rounded-2xl p-7 md:p-8"
              style={{
                background: "var(--bg-card)",
                boxShadow: card.highlight
                  ? "var(--shadow-lg)"
                  : "var(--shadow-md)",
                borderTop: `2px solid ${card.borderColor}`,
              }}
            >
              {card.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[var(--accent-primary)] text-white font-sans font-bold text-[0.65rem] uppercase tracking-[0.08em]">
                  Most Popular
                </span>
              )}

              <p className="font-sans font-bold text-[1.05rem] text-[var(--text-primary)] mb-1">
                {card.name}
              </p>
              <p className="font-sans text-[0.82rem] text-[var(--text-secondary)] mb-5">
                {card.tagline}
              </p>

              <div className="mb-6">
                <span className="font-mono text-[2.5rem] font-medium text-[var(--text-primary)]">
                  {card.price}
                </span>
                {card.priceLabel && (
                  <span className="font-sans text-[0.85rem] text-[var(--text-secondary)] ml-1">
                    {card.priceLabel}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {card.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg
                      className="w-4 h-4 text-[var(--accent-emerald)] shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="font-sans text-[0.85rem] text-[var(--text-secondary)]">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="/get-started"
                className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-sans font-semibold text-[0.88rem] transition-all duration-250 hover:scale-[1.02] ${
                  card.ctaVariant === "solid"
                    ? "bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-vivid)] hover:shadow-[var(--shadow-glow)]"
                    : "border text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/5"
                }`}
                style={
                  card.ctaVariant === "outline"
                    ? { borderColor: "var(--border-light)" }
                    : undefined
                }
              >
                {card.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Trust / Enterprise callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-10 max-w-[800px] mx-auto rounded-xl p-6 text-center"
          style={{
            background: "var(--bg-warm)",
            border: "1px solid var(--border-gold)",
          }}
        >
          <p className="font-sans font-bold text-[0.95rem] text-[var(--text-primary)] mb-1">
            Multi-Academy Trust or Local Authority?
          </p>
          <p className="font-sans text-[0.88rem] text-[var(--text-secondary)] mb-4">
            We offer tailored pricing for trusts and LAs managing multiple
            schools. Same flat-fee model, volume benefits included.
          </p>
          <a
            href="/get-started"
            className="inline-flex items-center font-sans font-semibold text-[0.88rem] text-[var(--accent-primary)] hover:text-[var(--accent-vivid)] transition-colors"
          >
            Contact us for a quote →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

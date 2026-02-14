"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface CTAButton {
  label: string;
  href: string;
  variant: "solid" | "outline";
  color?: string;
}

interface InnerPageCTAProps {
  headline: string;
  sub: string;
  buttons: CTAButton[];
}

export default function InnerPageCTA({
  headline,
  sub,
  buttons,
}: InnerPageCTAProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const headlineWords = headline.split(" ");

  return (
    <section
      ref={ref}
      className="py-[100px] md:py-[140px] relative overflow-hidden"
      style={{ background: "var(--bg-rich)" }}
    >
      {/* Decorative gold circle */}
      <div
        className="absolute top-1/2 left-[30%] w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full rotate-slow pointer-events-none"
        style={{ border: "1px solid rgba(184,134,11,0.12)" }}
      />

      <div className="relative z-10 max-w-[800px] mx-auto px-6 md:px-10 text-center">
        {/* Headline word-by-word */}
        <h2 className="font-serif font-semibold text-[1.8rem] sm:text-[2.2rem] md:text-[2.5rem] lg:text-[3rem] leading-[1.15] mb-5">
          {headlineWords.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-[0.22em]">
              <motion.span
                className="inline-block"
                initial={{ y: "100%" }}
                animate={isInView ? { y: 0 } : {}}
                transition={{
                  duration: 0.45,
                  delay: i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ color: "var(--text-on-dark)" }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="font-sans text-[0.95rem] md:text-[1.05rem] text-[var(--text-secondary)] mb-10"
        >
          {sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.4,
            delay: 0.7,
            type: "spring",
            stiffness: 120,
          }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {buttons.map((btn) => (
            <a
              key={btn.label}
              href={btn.href}
              className={`inline-flex items-center justify-center px-8 py-3.5 rounded-lg font-sans font-semibold text-[0.9rem] hover:scale-[1.03] transition-all duration-250 ${
                btn.variant === "solid"
                  ? "text-white hover:shadow-[var(--shadow-glow)]"
                  : "border text-[var(--text-on-dark)] hover:bg-white/5"
              }`}
              style={{
                ...(btn.variant === "solid"
                  ? { background: btn.color || "var(--accent-primary)" }
                  : {
                      borderColor: "rgba(255,255,255,0.15)",
                    }),
              }}
            >
              {btn.label}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

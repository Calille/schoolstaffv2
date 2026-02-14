"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  label: string;
  labelColor?: string;
  headline: string;
  sub: string;
  subMaxWidth?: string;
}

export default function PageHero({
  label,
  labelColor = "var(--accent-gold)",
  headline,
  sub,
  subMaxWidth = "620px",
}: PageHeroProps) {
  const headlineWords = headline.split(" ");

  return (
    <section
      className="relative pt-[140px] pb-[80px] md:pt-[170px] md:pb-[100px]"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 text-center">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0 }}
          className="font-sans font-semibold text-[0.9rem] uppercase tracking-[0.18em] mb-5"
          style={{ color: labelColor }}
        >
          {label}
        </motion.p>

        {/* Headline — word by word clip reveal */}
        <h1 className="font-serif-display font-bold text-[2.2rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem] leading-[1.08] tracking-[-0.02em] mb-6 max-w-[900px] mx-auto">
          {headlineWords.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-[0.28em]">
              <motion.span
                className="inline-block"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="font-sans font-normal text-[1rem] md:text-[1.15rem] leading-[1.7] text-[var(--text-secondary)] mx-auto"
          style={{ maxWidth: subMaxWidth }}
        >
          {sub}
        </motion.p>
      </div>
    </section>
  );
}

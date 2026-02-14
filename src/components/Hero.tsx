"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import JobBoardMockup from "./JobBoardMockup";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const headlineWords = "Hire permanent teachers without the agency fee.".split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pt-[140px] pb-[100px] md:pt-[160px] md:pb-[120px] overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Subtle radial glow behind mockup */}
      <div
        className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(79,70,229,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 text-center">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0 }}
          className="section-label mb-5"
        >
          EDUCATION RECRUITMENT, REIMAGINED
        </motion.p>

        {/* Headline — word by word clip reveal */}
        <h1 className="font-serif-display font-bold text-[2.5rem] sm:text-[3.2rem] md:text-[4rem] lg:text-[4.5rem] leading-[1.08] tracking-[-0.02em] mb-6 max-w-[900px] mx-auto">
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
          className="font-sans font-normal text-[1rem] md:text-[1.15rem] leading-[1.7] text-[var(--text-secondary)] max-w-[580px] mx-auto mb-12 md:mb-16"
        >
          Post roles for free. Only pay a flat fee when you make a successful
          permanent hire. Supply and temp staffing built in too — all on one
          intelligent platform.
        </motion.p>

        {/* Product Mockup */}
        <motion.div style={{ y: mockupY }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <JobBoardMockup />
          </motion.div>
        </motion.div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1.8 }}
          className="mt-12 md:mt-16 font-mono text-[0.75rem] md:text-[0.8rem] text-[var(--text-secondary)] max-w-[700px] mx-auto leading-relaxed"
        >
          Free to post · Flat fee on successful hire · Trusted by 850+ schools
          across the UK
        </motion.p>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const headlineWords =
    "Post for free. Hire for a flat fee. It\u2019s that simple.".split(
      " "
    );

  return (
    <section
      ref={ref}
      className="py-[100px] md:py-[160px] relative overflow-hidden"
      style={{ background: "var(--bg-rich)" }}
    >
      {/* Decorative gold circle */}
      <div
        className="absolute top-1/2 left-[30%] w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full rotate-slow pointer-events-none"
        style={{
          border: "1px solid rgba(184,134,11,0.15)",
          top: "50%",
          left: "30%",
        }}
      />

      {/* Small gold diamonds */}
      {[
        { top: "20%", left: "15%", size: 6 },
        { top: "70%", right: "20%", size: 4 },
        { top: "30%", right: "10%", size: 5 },
        { bottom: "25%", left: "8%", size: 4 },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            top: pos.top,
            left: pos.left,
            right: pos.right,
            bottom: pos.bottom,
            width: pos.size,
            height: pos.size,
            background: "var(--accent-gold)",
            opacity: 0.15,
            transform: "rotate(45deg)",
          }}
        />
      ))}

      <div className="relative z-10 max-w-[800px] mx-auto px-6 md:px-10 text-center">
        {/* Headline — word-by-word clip */}
        <h2 className="font-serif font-semibold text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] leading-[1.12] mb-6">
          {headlineWords.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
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
          transition={{ duration: 0.4, delay: 0.6 }}
          className="font-sans text-[1rem] md:text-[1.1rem] text-[var(--text-secondary)] mb-10"
        >
          Join School Staff today. Free for teachers. Free to post for
          schools. Only pay when you hire.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.8, type: "spring", stiffness: 120 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[var(--accent-primary)] text-white font-sans font-semibold text-[0.92rem] hover:scale-[1.03] hover:shadow-[var(--shadow-glow)] transition-all duration-250"
          >
            I&apos;m a school
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[var(--accent-emerald)] text-white font-sans font-semibold text-[0.92rem] hover:scale-[1.03] transition-all duration-250"
            style={{
              boxShadow: "none",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 30px rgba(4,120,87,0.2)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = "none")
            }
          >
            I&apos;m a teacher
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 1 }}
          className="mt-8 font-mono text-[0.75rem] md:text-[0.8rem] text-[var(--text-secondary)]"
        >
          No commitment. No credit card. Set up in under 5 minutes.
        </motion.p>
      </div>
    </section>
  );
}

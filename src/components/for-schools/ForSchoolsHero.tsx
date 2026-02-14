"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ForSchoolsHero() {
  const headlineLines = [
    "Post for free.".split(" "),
    "Pay when you hire.".split(" "),
  ];

  let wordIndex = 0;

  return (
    <section
      className="relative pt-[130px] pb-[80px] md:pt-[160px] md:pb-[100px] overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[1fr_0.8fr] gap-10 md:gap-16 items-center">
          {/* Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0 }}
              className="font-sans font-semibold text-[0.9rem] uppercase tracking-[0.18em] text-[var(--accent-primary)] mb-5"
            >
              FOR SCHOOLS
            </motion.p>

            <h1 className="font-serif-display font-bold text-[2.2rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem] leading-[1.08] tracking-[-0.02em] mb-6">
              {headlineLines.map((line, lineIdx) => (
                <span key={lineIdx}>
                  {lineIdx > 0 && <br />}
                  {line.map((word) => {
                    const i = wordIndex++;
                    return (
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
                    );
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="font-sans text-[1rem] md:text-[1.15rem] leading-[1.7] text-[var(--text-secondary)] max-w-[540px] mb-8"
            >
              Post permanent roles for free. When you find the right candidate,
              pay one flat fee — the same price regardless of role level. Need
              supply cover too? That&apos;s built in as well.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
            >
              <a
                href="/get-started"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[var(--accent-primary)] text-white font-sans font-semibold text-[0.9rem] hover:bg-[var(--accent-vivid)] hover:scale-[1.03] hover:shadow-[var(--shadow-glow)] transition-all duration-250"
              >
                Get started free →
              </a>
              <p className="mt-3 font-mono text-[0.8rem] text-[var(--text-secondary)]">
                Free to post. No commitment. No subscriptions.
              </p>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: 2 }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              type: "spring",
              stiffness: 80,
            }}
            className="relative rounded-2xl overflow-hidden hidden md:block"
            style={{ boxShadow: "var(--shadow-lg)" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=700&fit=crop"
              alt="School classroom"
              width={600}
              height={700}
              className="w-full h-auto object-cover"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

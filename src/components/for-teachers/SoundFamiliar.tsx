"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SoundFamiliar() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const paragraphs = [
    "You qualified to make a difference. Instead, you\u2019re waiting by the phone for an agency that can\u2019t even get your name right. When they do call, the rate\u2019s lower than promised, the school\u2019s an hour away, and nobody mentioned it was a Year 6 class with no TA.",
    "You\u2019re a qualified professional. Why does it feel like you\u2019re begging for work?",
  ];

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
          className="section-label text-center mb-14 md:mb-20"
        >
          01 / SOUND FAMILIAR?
        </motion.p>

        <div className="max-w-[700px] mx-auto text-center">
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.3 }}
              className="font-serif font-normal text-[1.25rem] md:text-[1.5rem] lg:text-[2rem] leading-[1.6] text-[var(--text-primary)] mb-8"
            >
              {p}
            </motion.p>
          ))}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 1.1 }}
            className="font-serif font-semibold text-[1.25rem] md:text-[1.5rem] lg:text-[2rem] leading-[1.6] text-[var(--accent-emerald)]"
          >
            It doesn&apos;t have to be this way.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function TheProblem() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const paragraphs = [
    "It\u2019s 6:45am. You\u2019ve just had a text \u2014 your Year 5 teacher is ill. You call the agency. No answer. You try another. They\u2019ve got someone, but they can\u2019t confirm qualifications. By 8:30, you\u2019re splitting classes and apologising to parents.",
    "It happens every week. And every week, it costs you \u2014 time, money, and the trust of your school community.",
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
          01 / THE PROBLEM YOU KNOW TOO WELL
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

          {/* Final line — delayed, accented */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 1.1 }}
            className="font-serif font-semibold text-[1.25rem] md:text-[1.5rem] lg:text-[2rem] leading-[1.6] text-[var(--accent-primary)]"
          >
            What if there was a better way?
          </motion.p>
        </div>
      </div>
    </section>
  );
}

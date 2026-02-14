"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote:
      "We\u2019ve cut our agency spend by 40% in the first term alone. But it\u2019s the quality that really changed \u2014 we\u2019re getting teachers who actually want to be here.",
    name: "Rachel Whitmore",
    role: "Headteacher, Parkview Academy, Birmingham",
  },
  {
    quote:
      "The booking system is so simple my office administrator handles it now. I used to spend two hours every morning on the phone to agencies. Those days are gone.",
    name: "David Ashton",
    role: "School Business Manager, St Margaret\u2019s Primary, Oxford",
  },
];

export default function SchoolTestimonials() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-[100px] md:py-[140px]"
      style={{ background: "var(--bg-rich)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label text-center mb-14 md:mb-20"
        >
          03 / WHAT SCHOOLS ARE SAYING
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 max-w-[1000px] mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="rounded-2xl p-7 md:p-9"
              style={{
                background: "#1A2332",
                boxShadow: "var(--shadow-lg)",
                borderLeft: "3px solid var(--accent-gold)",
              }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.3 + i * 0.2 }}
              >
                <p className="font-serif italic text-[1rem] md:text-[1.1rem] leading-[1.65] text-[var(--text-on-dark)] mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-sans font-bold text-[0.85rem] text-[var(--text-on-dark)]">
                  {t.name}
                </p>
                <p className="font-sans text-[0.78rem] text-[var(--text-secondary)]">
                  {t.role}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

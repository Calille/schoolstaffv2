"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How does School Staff make money?",
    a: "We charge schools a flat fee when they make a successful permanent hire, and a simple day rate for supply bookings. Posting roles is always free. Teachers are never charged.",
  },
  {
    q: "Is there a minimum contract or subscription?",
    a: "No. There are no subscriptions, no monthly fees, and no minimum commitments. You only pay when you successfully hire or book cover.",
  },
  {
    q: "What is the flat fee for a permanent hire?",
    a: "It\u2019s a single flat fee \u2014 the same price whether you\u2019re hiring an NQT or a Head of Department. No percentage of salary, no sliding scales. Contact us for the current rate.",
  },
  {
    q: "Are there any hidden fees?",
    a: "None. The price you see is the price you pay. No admin fees, no cancellation charges, no surprise surcharges.",
  },
  {
    q: "What\u2019s the difference between the Perm Bank and Temp Bank?",
    a: "The Perm Bank is for teachers seeking permanent roles \u2014 no compliance paperwork needed, just qualifications and experience. The Temp Bank is for supply and temp work \u2014 candidates are fully compliance-checked (DBS, references, safeguarding). Teachers can join one or both.",
  },
  {
    q: "Can we trial the platform before committing?",
    a: "Yes. Posting roles is completely free, so you can explore our candidate pool with zero risk before making your first hire.",
  },
  {
    q: "Do you offer tailored pricing for multi-academy trusts?",
    a: "Yes. We offer volume benefits for trusts and local authorities managing multiple schools. Same flat-fee model with tailored pricing. Contact us for a quote.",
  },
  {
    q: "How do teacher pay rates compare to agencies?",
    a: "Teachers on School Staff typically earn more than equivalent agency roles because there\u2019s no middleman taking a cut. Schools pay the platform fee separately, so teachers keep their full rate.",
  },
];

export default function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      className="py-[100px] md:py-[140px]"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="section-label text-center mb-5"
        >
          03 / FREQUENTLY ASKED QUESTIONS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif font-semibold text-[2rem] md:text-[2.5rem] text-center leading-[1.15] mb-14 md:mb-20"
        >
          Common questions
        </motion.h2>

        <div className="max-w-[700px] mx-auto">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="border-b"
                style={{ borderColor: "var(--border-gold)" }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                >
                  <span className="font-sans font-semibold text-[0.95rem] text-[var(--text-primary)] group-hover:text-[var(--accent-vivid)] transition-colors pr-4">
                    {faq.q}
                  </span>
                  <span
                    className="font-sans text-[1.2rem] shrink-0 transition-transform duration-200"
                    style={{
                      color: "var(--accent-gold)",
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="font-sans text-[0.9rem] leading-[1.65] text-[var(--text-secondary)] pb-5">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

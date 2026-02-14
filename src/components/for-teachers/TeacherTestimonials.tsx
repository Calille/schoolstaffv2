"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote:
      "I went from getting 2\u20133 days a week through my agency to being fully booked every week within a month of joining School Staff. And I\u2019m earning \u00a320 more per day.",
    name: "Priya Sharma",
    role: "Primary Teacher, Working across West Yorkshire",
  },
  {
    quote:
      "The transparency is everything. I can see the school, the rate, the class, and the reviews before I apply. No more turning up to a school and being surprised by what\u2019s waiting for me.",
    name: "Tom Bradley",
    role: "Secondary Maths Teacher, Working across Kent",
  },
  {
    quote:
      "I\u2019d almost given up on supply teaching. School Staff reminded me why I qualified in the first place \u2014 I\u2019m treated like a professional again.",
    name: "Amara Osei",
    role: "SEN Specialist, Working across Greater Manchester",
  },
];

export default function TeacherTestimonials() {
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
          03 / REAL TEACHERS, REAL EXPERIENCES
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-[1100px] mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="rounded-2xl p-6 md:p-8"
              style={{
                background: "#1A2332",
                boxShadow: "var(--shadow-lg)",
                borderLeft: "3px solid var(--accent-emerald)",
              }}
            >
              <p className="font-serif italic text-[0.95rem] md:text-[1rem] leading-[1.65] text-[var(--text-on-dark)] mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="font-sans font-bold text-[0.82rem] text-[var(--text-on-dark)]">
                {t.name}
              </p>
              <p className="font-sans text-[0.75rem] text-[var(--text-secondary)]">
                {t.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

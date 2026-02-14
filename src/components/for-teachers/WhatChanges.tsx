"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const benefits = [
  {
    title: "Perm Bank",
    body: "Looking for your next permanent role? Join the Perm Bank. No compliance paperwork needed - just your qualifications and experience. Get matched directly with schools hiring.",
  },
  {
    title: "Temp Bank",
    body: "Prefer supply or day-to-day work? Join the Temp Bank with full compliance support. DBS, references, and qualifications verified centrally. Show up and teach.",
  },
  {
    title: "Or join both",
    body: "Can't decide? Join both banks and keep all your options open. Browse permanent roles and supply work from a single dashboard.",
  },
  {
    title: "See real pay upfront",
    body: "Every role shows exact pay before you apply - salary ranges for permanent, day rates for supply. No vague \u2018competitive pay\u2019 nonsense.",
  },
  {
    title: "Apply directly to schools",
    body: "No middleman deciding your worth. Schools see your profile and hire you based on your qualifications, not an agency\u2019s margin.",
  },
  {
    title: "Build your reputation",
    body: "Schools rate their experience. Great reviews mean more bookings and priority matching. Your track record finally counts for something.",
  },
];

export default function WhatChanges() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
          className="section-label text-center mb-14 md:mb-20"
        >
          02 / WHAT CHANGES WITH SCHOOL STAFF
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-[1000px] mx-auto">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-xl p-6 transition-all duration-250 hover:-translate-y-1"
              style={{
                background: "var(--bg-card)",
                boxShadow: "var(--shadow-sm)",
                borderTop: "2px solid var(--accent-emerald)",
              }}
            >
              {/* Emerald icon dot */}
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-emerald)]/10 flex items-center justify-center mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-emerald)]" />
              </div>
              <h3 className="font-sans font-bold text-[0.95rem] text-[var(--text-primary)] mb-2">
                {b.title}
              </h3>
              <p className="font-sans text-[0.88rem] leading-[1.65] text-[var(--text-secondary)]">
                {b.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

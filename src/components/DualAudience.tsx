"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function DualAudience() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-[100px] md:py-[140px]"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="section-label text-center mb-14 md:mb-20"
        >
          01 / WHO IT&apos;S FOR
        </motion.p>

        {/* Two panels */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-0 relative">
          {/* Gold vertical divider — desktop only */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px origin-top"
            style={{ background: "var(--border-gold)" }}
          />

          {/* FOR SCHOOLS */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-2xl overflow-hidden transition-all duration-250 hover:-translate-y-1 md:mr-6"
            style={{
              background: "var(--bg-card)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <div className="relative h-[220px] md:h-[260px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&h=400&fit=crop"
                alt="Modern classroom"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ filter: "brightness(0.95) contrast(1.05)" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-7 md:p-9">
              <p className="font-sans font-bold text-[0.9rem] uppercase tracking-[0.18em] text-[var(--accent-primary)] mb-3">
                FOR SCHOOLS
              </p>
              <h3
                className="font-serif font-semibold text-[1.5rem] md:text-[1.8rem] leading-[1.2] mb-5"
                style={{ color: "var(--text-primary)" }}
              >
                Post for free.
                <br />
                Pay when you hire.
              </h3>
              <div className="space-y-4 font-sans text-[0.92rem] leading-[1.7] text-[var(--text-secondary)]">
                <p>
                  Post permanent roles for free. When you find the right
                  candidate, pay one flat fee — the same price whether you&apos;re
                  hiring an NQT or a Head of Department.
                </p>
                <p>
                  Need day-to-day cover too? Our supply and temp staffing is
                  built right in. One platform for all your recruitment needs.
                </p>
                <p className="font-medium text-[var(--text-primary)]">
                  No percentage cuts. No hidden fees. No agency markup.
                </p>
              </div>
              <a
                href="#"
                className="inline-flex items-center mt-7 px-6 py-3 rounded-lg bg-[var(--accent-primary)] text-white font-sans font-semibold text-[0.88rem] hover:bg-[var(--accent-vivid)] hover:scale-[1.03] hover:shadow-[var(--shadow-glow)] transition-all duration-250"
              >
                Start hiring →
              </a>
            </div>
          </motion.div>

          {/* FOR TEACHERS */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-2xl overflow-hidden transition-all duration-250 hover:-translate-y-1 md:ml-6"
            style={{
              background: "var(--bg-card)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <div className="relative h-[220px] md:h-[260px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&h=400&fit=crop"
                alt="Teacher at whiteboard"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ filter: "brightness(0.95) contrast(1.05)" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-7 md:p-9">
              <p className="font-sans font-bold text-[0.9rem] uppercase tracking-[0.18em] text-[var(--accent-emerald)] mb-3">
                FOR TEACHERS
              </p>
              <h3
                className="font-serif font-semibold text-[1.5rem] md:text-[1.8rem] leading-[1.2] mb-5"
                style={{ color: "var(--text-primary)" }}
              >
                Perm roles.
                <br />
                Supply work.
                <br />
                Or both.
              </h3>
              <div className="space-y-4 font-sans text-[0.92rem] leading-[1.7] text-[var(--text-secondary)]">
                <p>
                  Looking for your next permanent role? Join our Perm Bank and
                  get matched directly with schools — no compliance paperwork
                  needed, just your qualifications and experience.
                </p>
                <p>
                  Prefer supply or temp work? Join the Temp Bank with full
                  compliance support. Or join both banks and keep all your
                  options open.
                </p>
                <p className="font-medium text-[var(--text-primary)]">
                  100% free for teachers. Apply directly. No middleman.
                </p>
              </div>
              <a
                href="#"
                className="inline-flex items-center mt-7 px-6 py-3 rounded-lg bg-[var(--accent-emerald)] text-white font-sans font-semibold text-[0.88rem] hover:bg-emerald-800 hover:scale-[1.03] transition-all duration-250"
              >
                Find work →
              </a>
            </div>
          </motion.div>

          {/* Gold horizontal divider for mobile */}
          <div
            className="block md:hidden gold-divider mx-auto w-2/3 -mt-4"
            style={{ display: "none" }}
          />
        </div>
      </div>
    </section>
  );
}

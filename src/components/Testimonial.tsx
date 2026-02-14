"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Testimonial() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-[100px] md:py-[140px] relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="section-label text-center mb-14 md:mb-20"
        >
          04 / IN THEIR WORDS
        </motion.p>

        {/* Main quote */}
        <div className="relative max-w-[820px] mx-auto text-center">
          {/* Decorative quote mark */}
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 0.12, scale: 1 } : {}}
            transition={{
              duration: 0.7,
              type: "spring",
              stiffness: 100,
            }}
            className="absolute -top-8 -left-4 md:-top-12 md:-left-8 font-serif-display text-[8rem] md:text-[10rem] leading-none select-none pointer-events-none"
            style={{ color: "var(--accent-gold)" }}
          >
            &ldquo;
          </motion.span>

          <blockquote className="relative z-10">
            <p className="font-serif italic text-[1.3rem] md:text-[1.7rem] lg:text-[2rem] leading-[1.5] text-[var(--text-primary)]">
              &ldquo;We used to dread Monday mornings — half the time our agency
              cover wouldn&apos;t show, and we&apos;d be scrambling to split
              classes. Since switching to School Staff, we&apos;ve had a 100%
              show rate across an entire term. The teachers know our school, they
              know our children. It doesn&apos;t feel like supply anymore — it
              feels like having a trusted team on call.&rdquo;
            </p>
          </blockquote>

          {/* Attribution */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="mt-8 flex flex-col items-center"
          >
            <div
              className="w-16 h-16 rounded-full overflow-hidden mb-3"
              style={{
                boxShadow: "0 0 0 2px var(--accent-gold)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face"
                alt="Sarah Mitchell"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-sans font-bold text-[0.9rem] text-[var(--text-primary)]">
              Sarah Mitchell
            </p>
            <p className="font-sans text-[0.8rem] text-[var(--text-secondary)]">
              Headteacher, Riverside Academy, Leeds
            </p>
          </motion.div>
        </div>

        {/* Gold rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="gold-divider max-w-[600px] mx-auto my-12 md:my-14 origin-center"
        />

        {/* Pull quotes */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-[820px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.7 }}
          >
            <p className="font-serif italic text-[1rem] md:text-[1.05rem] leading-[1.6] text-[var(--text-primary)] mb-3">
              &ldquo;The cost savings alone justified the switch. But the
              quality of staff is what made us stay.&rdquo;
            </p>
            <p className="font-sans font-bold text-[0.8rem] text-[var(--text-primary)]">
              James Thornton
            </p>
            <p className="font-sans text-[0.75rem] text-[var(--text-secondary)]">
              School Business Manager
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.9 }}
          >
            <p className="font-serif italic text-[1rem] md:text-[1.05rem] leading-[1.6] text-[var(--text-primary)] mb-3">
              &ldquo;I actually enjoy supply teaching again. I pick my schools, I
              know my pay, I&apos;m treated with respect.&rdquo;
            </p>
            <p className="font-sans font-bold text-[0.8rem] text-[var(--text-primary)]">
              Amara Osei
            </p>
            <p className="font-sans text-[0.75rem] text-[var(--text-secondary)]">
              Supply Teacher
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

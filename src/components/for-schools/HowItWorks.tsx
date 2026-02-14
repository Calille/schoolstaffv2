"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const rows = [
  {
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
    alt: "Person working on laptop",
    heading: "Post any role for free. We handle the matching.",
    body: "Permanent, long-term, or supply \u2014 post any role at no cost. Describe what you need, and our platform matches you with candidates from our Perm Bank and Temp Bank within hours. No phone trees, no waiting for callbacks.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
    alt: "Team collaboration",
    heading: "Every candidate vetted. Every time.",
    body: "Temp Bank candidates are fully compliance-checked \u2014 DBS, references, qualifications \u2014 before they appear on your screen. Perm Bank candidates come with verified qualifications and experience. Book or hire with a single click.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop",
    alt: "School building with books",
    heading: "Only pay when you hire. One flat fee.",
    body: "No subscriptions, no percentage cuts. Pay a single flat fee when you make a successful permanent hire \u2014 the same price whether it\u2019s an NQT or a Head of Department. Supply cover is charged at a simple day rate.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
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
          02 / HOW SCHOOL STAFF WORKS FOR YOU
        </motion.p>

        <div className="space-y-20 md:space-y-28">
          {rows.map((row, i) => {
            const reversed = i % 2 === 1;
            return <FeatureRow key={row.heading} row={row} reversed={reversed} />;
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureRow({
  row,
  reversed,
}: {
  row: (typeof rows)[number];
  reversed: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="grid md:grid-cols-2 gap-10 md:gap-16 items-center"
      style={reversed ? { direction: "rtl" } : undefined}
    >
      <motion.div
        initial={{ opacity: 0, x: reversed ? 40 : -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl overflow-hidden"
        style={{
          boxShadow: "var(--shadow-md)",
          direction: "ltr",
        }}
      >
        <Image
          src={row.image}
          alt={row.alt}
          width={600}
          height={400}
          className="w-full h-auto object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.15 }}
        style={{ direction: "ltr" }}
      >
        <h3 className="font-serif font-semibold text-[1.5rem] md:text-[1.8rem] leading-[1.2] mb-4 text-[var(--text-primary)]">
          {row.heading}
        </h3>
        <p className="font-sans text-[0.95rem] leading-[1.7] text-[var(--text-secondary)]">
          {row.body}
        </p>
      </motion.div>
    </div>
  );
}

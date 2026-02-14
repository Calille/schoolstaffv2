"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    title: "Bank-grade security",
    body: "256-bit encryption, SOC 2 compliant infrastructure, and regular penetration testing. Your data is locked down.",
    shape: "shield",
  },
  {
    title: "99.9% uptime",
    body: "Hosted on enterprise infrastructure with automatic failover. The platform is there when you need it — especially at 7am on Monday.",
    shape: "server",
  },
  {
    title: "GDPR compliant",
    body: "Full data protection compliance. Transparent data processing, easy data export, and the right to be forgotten — built in from day one.",
    shape: "lock",
  },
];

function ShapeIcon({ type }: { type: string }) {
  return (
    <div className="w-12 h-12 mb-5 relative">
      {type === "shield" && (
        <div className="w-10 h-12 mx-auto relative">
          <div
            className="absolute inset-0 rounded-b-full"
            style={{
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-vivid))",
              clipPath: "polygon(50% 0%, 100% 15%, 100% 65%, 50% 100%, 0% 65%, 0% 15%)",
              opacity: 0.2,
            }}
          />
          <div
            className="absolute inset-1 rounded-b-full"
            style={{
              clipPath: "polygon(50% 0%, 100% 15%, 100% 65%, 50% 100%, 0% 65%, 0% 15%)",
              border: "1.5px solid var(--accent-primary)",
              opacity: 0.5,
            }}
          />
        </div>
      )}
      {type === "server" && (
        <div className="flex flex-col gap-1.5 w-10 mx-auto">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-3 rounded-sm flex items-center px-1.5"
              style={{
                background: "rgba(79,70,229,0.15)",
                border: "1px solid rgba(79,70,229,0.25)",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]" />
            </div>
          ))}
        </div>
      )}
      {type === "lock" && (
        <div className="w-10 mx-auto">
          <div
            className="w-6 h-5 mx-auto rounded-full border-2 mb-0.5"
            style={{ borderColor: "rgba(79,70,229,0.4)" }}
          />
          <div
            className="h-6 rounded-md mx-auto"
            style={{
              background: "rgba(79,70,229,0.15)",
              border: "1px solid rgba(79,70,229,0.25)",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function UnderTheHood() {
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
          transition={{ duration: 0.4 }}
          className="section-label text-center mb-14 md:mb-20"
        >
          03 / UNDER THE HOOD
        </motion.p>

        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <ShapeIcon type={feat.shape} />
              <h3 className="font-sans font-bold text-[1.05rem] text-[var(--text-on-dark)] mb-3">
                {feat.title}
              </h3>
              <p className="font-sans text-[0.9rem] leading-[1.65] text-[var(--text-secondary)]">
                {feat.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Gold line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="gold-divider mt-16 md:mt-20 origin-center"
        />
      </div>
    </section>
  );
}

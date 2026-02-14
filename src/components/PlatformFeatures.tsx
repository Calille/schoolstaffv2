"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

function SmartMatchingUI() {
  const [matchPercent, matchRef] = useCountUp(98, 1500);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="rounded-xl p-5 md:p-6"
      style={{
        background: "#1A2332",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      {/* Teacher profile card */}
      <div className="flex items-start gap-4 mb-5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 shrink-0 flex items-center justify-center text-white text-[0.7rem] font-sans font-bold">
          ST
        </div>
        <div>
          <p className="font-sans font-bold text-[0.82rem] text-[var(--text-on-dark)]">
            Sarah Thompson
          </p>
          <p className="font-mono text-[0.68rem] text-[var(--text-secondary)] mt-0.5">
            Primary · KS1/KS2 · 8 years exp.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-2 py-0.5 rounded-full bg-[var(--accent-emerald)]/20 text-[var(--accent-emerald)] text-[0.58rem] font-sans font-semibold">
              DBS ✓
            </span>
            <span className="font-mono text-[0.6rem] text-[var(--text-secondary)]">
              3.2 miles away
            </span>
          </div>
        </div>
      </div>

      {/* Connection line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="w-px h-8 mx-auto origin-top"
        style={{
          background:
            "linear-gradient(to bottom, var(--accent-vivid), var(--accent-emerald))",
        }}
      />

      {/* Match badge */}
      <div className="flex justify-center my-3">
        <span
          ref={matchRef as React.RefObject<HTMLSpanElement>}
          className="px-3 py-1 rounded-full bg-[var(--accent-emerald)]/20 text-[var(--accent-emerald)] text-[0.75rem] font-mono font-medium"
        >
          {matchPercent}% match
        </span>
      </div>

      {/* Connection line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="w-px h-8 mx-auto origin-top"
        style={{
          background:
            "linear-gradient(to bottom, var(--accent-emerald), var(--accent-primary))",
        }}
      />

      {/* Job requirement card */}
      <div
        className="rounded-lg p-4 mt-3"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <p className="font-sans font-bold text-[0.78rem] text-[var(--text-on-dark)]">
          Year 4 Class Teacher
        </p>
        <p className="font-mono text-[0.65rem] text-[var(--text-secondary)] mt-1">
          Riverside Academy · Leeds · Start Mon 14 Apr
        </p>
      </div>
    </div>
  );
}

function LiveAvailabilityUI() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const slots = [
    ["green", "green", "amber", "green", "green"],
    ["green", "amber", "green", "green", "grey"],
    ["grey", "green", "green", "amber", "green"],
  ];

  return (
    <div
      ref={ref}
      className="rounded-xl p-5 md:p-6"
      style={{
        background: "#1A2332",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <p className="font-sans font-bold text-[0.78rem] text-[var(--text-on-dark)]">
          This Week
        </p>
        <span className="font-mono text-[0.6rem] text-[var(--text-secondary)]">
          Updated 10 min ago
        </span>
      </div>

      {/* Calendar grid */}
      <div className="space-y-1.5">
        {/* Header */}
        <div className="grid grid-cols-5 gap-1.5 mb-2">
          {days.map((d) => (
            <span
              key={d}
              className="text-center font-mono text-[0.6rem] text-[var(--text-secondary)]"
            >
              {d}
            </span>
          ))}
        </div>
        {/* Rows */}
        {slots.map((row, rowIdx) => (
          <div key={rowIdx} className="grid grid-cols-5 gap-1.5">
            {row.map((cell, colIdx) => {
              const bgColors: Record<string, string> = {
                green: "bg-[var(--accent-emerald)]/30 border-[var(--accent-emerald)]/50",
                amber: "bg-amber-500/20 border-amber-500/40",
                grey: "bg-white/5 border-white/10",
              };
              return (
                <motion.div
                  key={`${rowIdx}-${colIdx}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={
                    isInView ? { opacity: 1, scale: 1 } : {}
                  }
                  transition={{
                    duration: 0.2,
                    delay: 0.3 + (rowIdx * 5 + colIdx) * 0.05,
                  }}
                  className={`h-8 rounded-md border ${bgColors[cell]}`}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-emerald)]/40" />
          <span className="font-mono text-[0.58rem] text-[var(--text-secondary)]">
            Available
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-amber-500/30" />
          <span className="font-mono text-[0.58rem] text-[var(--text-secondary)]">
            Booked
          </span>
        </div>
      </div>
    </div>
  );
}

function ComplianceUI() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const checks = [
    "DBS Enhanced",
    "Right to Work",
    "QTS Certificate",
    "Safeguarding",
    "References (2/2)",
  ];

  return (
    <div
      ref={ref}
      className="rounded-xl p-5 md:p-6"
      style={{
        background: "#1A2332",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      <div className="space-y-2.5 mb-5">
        {checks.map((check, i) => (
          <motion.div
            key={check}
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
            className="flex items-center gap-3"
          >
            <div className="w-5 h-5 rounded-full bg-[var(--accent-emerald)]/20 flex items-center justify-center shrink-0">
              <svg
                className="w-3 h-3 text-[var(--accent-emerald)]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="font-mono text-[0.72rem] text-[var(--text-on-dark)]">
              {check}
            </span>
            <span className="ml-auto font-mono text-[0.6rem] text-[var(--accent-emerald)]">
              ✓
            </span>
          </motion.div>
        ))}
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[0.68rem] text-[var(--text-on-dark)]">
            Compliance Status
          </span>
          <span className="font-mono text-[0.68rem] text-[var(--accent-emerald)]">
            100% Compliant
          </span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100%" } : {}}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-[var(--accent-emerald)] to-emerald-400"
          />
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    label: "SMART MATCHING",
    heading: "The right teacher, not just any teacher.",
    body: "Our platform matches teachers to roles based on qualifications, location, experience, and your school\u2019s specific preferences.",
    ui: <SmartMatchingUI />,
  },
  {
    label: "LIVE AVAILABILITY",
    heading: "See who\u2019s free. Right now.",
    body: "No more phone tag. Teachers update availability in real-time. See who\u2019s free, when, and how close they are.",
    ui: <LiveAvailabilityUI />,
  },
  {
    label: "COMPLIANCE BUILT IN",
    heading: "Every box ticked before they walk through your door.",
    body: "DBS, right to work, qualifications, references, safeguarding \u2014 all verified and tracked.",
    ui: <ComplianceUI />,
  },
];

export default function PlatformFeatures() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-[100px] md:py-[140px]"
      style={{ background: "var(--bg-rich)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="section-label text-center mb-5"
        >
          02 / THE PLATFORM
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-serif font-semibold text-[2.2rem] md:text-[3rem] text-center leading-[1.15] mb-4"
          style={{ color: "var(--text-on-dark)" }}
        >
          One platform. Everything you need.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="font-sans text-[0.95rem] md:text-[1.05rem] text-center text-[var(--text-secondary)] max-w-[620px] mx-auto mb-16 md:mb-24"
        >
          Built specifically for education recruitment. Nothing generic. Nothing
          borrowed from corporate hiring tools.
        </motion.p>

        {/* Feature blocks */}
        <div className="space-y-20 md:space-y-28">
          {features.map((feat, i) => {
            const isReversed = i % 2 === 1;
            return (
              <FeatureBlock
                key={feat.label}
                feature={feat}
                reversed={isReversed}
                index={i}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({
  feature,
  reversed,
  index,
}: {
  feature: (typeof features)[number];
  reversed: boolean;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
        reversed ? "md:direction-rtl" : ""
      }`}
      style={reversed ? { direction: "rtl" } : undefined}
    >
      {/* UI */}
      <motion.div
        initial={{ opacity: 0, x: reversed ? 40 : -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={reversed ? { direction: "ltr" } : undefined}
        className="w-full max-w-[400px] mx-auto md:mx-0"
      >
        {feature.ui}
      </motion.div>

      {/* Copy */}
      <motion.div
        initial={{ opacity: 0, x: reversed ? -40 : 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={reversed ? { direction: "ltr" } : undefined}
      >
        <p className="section-label mb-3">{feature.label}</p>
        <h3
          className="font-serif font-semibold text-[1.5rem] md:text-[1.8rem] leading-[1.2] mb-4"
          style={{ color: "var(--text-on-dark)" }}
        >
          {feature.heading}
        </h3>
        <p className="font-sans text-[0.95rem] leading-[1.7] text-[var(--text-secondary)]">
          {feature.body}
        </p>
      </motion.div>
    </div>
  );
}

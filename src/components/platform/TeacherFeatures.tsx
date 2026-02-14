"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

/* ─── Smart Job Search UI ─── */
function JobSearchUI() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const results = [
    { title: "Year 2 Class Teacher", school: "Willowbrook Primary", pay: "MPS £30k–£41k", dist: "1.4 mi" },
    { title: "Head of English", school: "St Andrew's Academy", pay: "MPS/UPS + TLR", dist: "3.8 mi" },
    { title: "KS1 Supply Teacher", school: "Norwich Academy", pay: "£148/day", dist: "7.2 mi" },
  ];

  return (
    <div
      ref={ref}
      className="rounded-xl p-5 md:p-6 w-full max-w-[400px] mx-auto"
      style={{
        background: "#1A2332",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      {/* Search bar */}
      <div
        className="rounded-lg px-3 py-2 mb-3 flex items-center"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <svg className="w-3.5 h-3.5 mr-2 text-[var(--text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="font-mono text-[0.68rem] text-[var(--text-on-dark)]">
          Primary, Norwich, 10 miles
        </span>
      </div>

      {/* Filter pills */}
      <div className="flex gap-1.5 mb-4">
        {["Primary", "Permanent", "< 10 mi"].map((pill) => (
          <span
            key={pill}
            className="px-2 py-0.5 rounded-full bg-[var(--accent-primary)] text-white text-[0.55rem] font-sans font-semibold"
          >
            {pill}
          </span>
        ))}
      </div>

      {/* Results */}
      <div className="space-y-2">
        {results.map((job, i) => (
          <motion.div
            key={job.title}
            initial={{ opacity: 0, x: 15 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.35, delay: 0.3 + i * 0.12 }}
            className="rounded-lg p-3 flex items-center justify-between"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div>
              <p className="font-sans font-bold text-[0.72rem] text-[var(--text-on-dark)]">
                {job.title}
              </p>
              <p className="font-mono text-[0.58rem] text-[var(--text-secondary)]">
                {job.school}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-[0.68rem] text-[var(--accent-primary)]">
                {job.pay}
              </p>
              <p className="font-mono text-[0.55rem] text-[var(--text-secondary)]">
                {job.dist}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mini map hint */}
      <div className="mt-3 rounded-lg h-16 flex items-center justify-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-3">
          {["1.4", "3.8", "7.2"].map((d, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
              <span className="font-mono text-[0.45rem] text-[var(--text-secondary)] mt-0.5">{d} mi</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Profile & Compliance UI ─── */
function ProfileComplianceUI() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const checks = ["DBS Enhanced", "QTS Verified", "References (2/2)", "Safeguarding"];
  const subjects = ["Maths", "English", "Science", "PE"];
  const days = ["M", "T", "W", "T", "F"];
  const avail = [true, true, false, true, true];

  return (
    <div
      ref={ref}
      className="rounded-xl p-5 md:p-6 w-full max-w-[380px] mx-auto"
      style={{
        background: "#1A2332",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      {/* Profile strength */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-mono text-[0.6rem] text-[var(--text-secondary)]">
            Profile strength
          </span>
          <span className="font-mono text-[0.6rem] text-[var(--accent-emerald)]">100%</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100%" } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-[var(--accent-emerald)] to-emerald-400"
          />
        </div>
      </div>

      {/* Profile card */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-[0.65rem] font-sans font-bold shrink-0">
          PS
        </div>
        <div>
          <p className="font-sans font-bold text-[0.78rem] text-[var(--text-on-dark)]">
            Priya Sharma
          </p>
          <span className="px-2 py-0.5 rounded-full bg-[var(--accent-emerald)]/15 text-[var(--accent-emerald)] text-[0.55rem] font-sans font-semibold">
            Primary Specialist
          </span>
        </div>
      </div>

      {/* Subjects */}
      <div className="flex flex-wrap gap-1 mb-4">
        {subjects.map((s) => (
          <span
            key={s}
            className="px-2 py-0.5 rounded-full text-[0.55rem] font-sans font-medium"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "var(--text-on-dark)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {s}
          </span>
        ))}
      </div>

      {/* Availability mini calendar */}
      <p className="font-mono text-[0.55rem] text-[var(--text-secondary)] mb-1.5">
        This week
      </p>
      <div className="grid grid-cols-5 gap-1 mb-4">
        {days.map((d, i) => (
          <div key={i} className="text-center">
            <span className="font-mono text-[0.5rem] text-[var(--text-secondary)]">{d}</span>
            <div
              className="h-6 rounded-md mt-0.5"
              style={{
                background: avail[i]
                  ? "rgba(4,120,87,0.2)"
                  : "rgba(255,255,255,0.04)",
                border: avail[i]
                  ? "1px solid rgba(4,120,87,0.35)"
                  : "1px solid rgba(255,255,255,0.06)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Compliance checks */}
      <div className="space-y-1.5">
        {checks.map((c, i) => (
          <motion.div
            key={c}
            initial={{ opacity: 0, x: -8 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.25, delay: 0.5 + i * 0.08 }}
            className="flex items-center gap-2"
          >
            <div className="w-4 h-4 rounded-full bg-[var(--accent-emerald)]/20 flex items-center justify-center">
              <svg className="w-2.5 h-2.5 text-[var(--accent-emerald)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="font-mono text-[0.62rem] text-[var(--text-on-dark)]">{c}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Earnings Dashboard UI ─── */
function EarningsDashboardUI() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [earnings, earningsRef] = useCountUp(2840, 2000);

  const weeks = [
    { label: "Wk 1", amount: 510, height: "40%" },
    { label: "Wk 2", amount: 680, height: "55%" },
    { label: "Wk 3", amount: 820, height: "65%" },
    { label: "Wk 4", amount: 830, height: "67%" },
  ];

  const payments = [
    { school: "Riverside Academy", days: "3 days", amount: "£510", status: "✓ Paid", color: "var(--accent-emerald)" },
    { school: "St Catherine's", days: "2 days", amount: "£320", status: "✓ Paid", color: "var(--accent-emerald)" },
    { school: "Oakfield Grammar", days: "1 day", amount: "£175", status: "⏳ Pending", color: "var(--accent-gold)" },
  ];

  return (
    <div
      ref={ref}
      className="rounded-xl p-5 md:p-6 w-full max-w-[400px] mx-auto"
      style={{
        background: "#1A2332",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      {/* Earnings header */}
      <p className="font-mono text-[0.6rem] text-[var(--text-secondary)] mb-1">
        This Month
      </p>
      <p
        ref={earningsRef as React.RefObject<HTMLParagraphElement>}
        className="font-mono text-[2rem] font-medium text-[var(--text-on-dark)] mb-4"
      >
        £{earnings.toLocaleString()}
      </p>

      {/* Bar chart */}
      <div className="flex items-end gap-2 h-20 mb-4">
        {weeks.map((w, i) => (
          <div key={w.label} className="flex-1 flex flex-col items-center">
            <motion.div
              initial={{ height: 0 }}
              animate={isInView ? { height: w.height } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.2, ease: "easeOut" }}
              className="w-full rounded-t-sm bg-gradient-to-t from-[var(--accent-primary)] to-indigo-400"
              style={{ minHeight: 4 }}
            />
            <span className="font-mono text-[0.48rem] text-[var(--text-secondary)] mt-1">
              {w.label}
            </span>
          </div>
        ))}
      </div>

      {/* Payments */}
      <div className="space-y-2">
        {payments.map((p, i) => (
          <motion.div
            key={p.school}
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
            className="flex items-center justify-between"
          >
            <div>
              <p className="font-mono text-[0.62rem] text-[var(--text-on-dark)]">
                {p.school}
              </p>
              <p className="font-mono text-[0.52rem] text-[var(--text-secondary)]">
                {p.days}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[0.65rem] text-[var(--text-on-dark)]">
                {p.amount}
              </p>
              <p className="font-mono text-[0.52rem]" style={{ color: p.color }}>
                {p.status}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Feature Row ─── */
function FeatureRow({
  ui,
  heading,
  body,
  label,
  reversed,
}: {
  ui: React.ReactNode;
  heading: string;
  body: string;
  label: string;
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
        style={reversed ? { direction: "ltr" } : undefined}
      >
        {ui}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: reversed ? -40 : 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={reversed ? { direction: "ltr" } : undefined}
      >
        <p className="section-label mb-3">{label}</p>
        <h3
          className="font-serif font-semibold text-[1.5rem] md:text-[1.8rem] leading-[1.2] mb-4"
          style={{ color: "var(--text-primary)" }}
        >
          {heading}
        </h3>
        <p className="font-sans text-[0.95rem] leading-[1.7] text-[var(--text-secondary)]">
          {body}
        </p>
      </motion.div>
    </div>
  );
}

/* ─── Main Section ─── */
export default function TeacherFeatures() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
          02 / FOR TEACHERS
        </motion.p>

        <div className="space-y-20 md:space-y-28">
          <FeatureRow
            ui={<JobSearchUI />}
            label="PERM BANK & TEMP BANK"
            heading="Choose your path. Or choose both."
            body="Join the Perm Bank for permanent roles — no compliance needed, just your qualifications. Join the Temp Bank for supply work with full compliance support. Or join both and keep all your options open."
            reversed={false}
          />
          <FeatureRow
            ui={<ProfileComplianceUI />}
            label="PROFILE & COMPLIANCE"
            heading="One profile. Every application."
            body="Upload your documents once. For the Temp Bank, your DBS, qualifications, and references are verified centrally. For the Perm Bank, just your qualifications and experience matter. Either way — no more photocopying certificates every Monday."
            reversed={true}
          />
          <FeatureRow
            ui={<EarningsDashboardUI />}
            label="EARNINGS & TRANSPARENCY"
            heading="See exactly what you'll earn. Always."
            body="No vague promises about 'competitive rates'. Every role shows the exact daily rate before you apply. Track your earnings, see your payment history, and get paid on time. Every time."
            reversed={false}
          />
        </div>
      </div>
    </section>
  );
}

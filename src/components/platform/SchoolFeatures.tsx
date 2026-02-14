"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

/* ─── Post & Fill Roles UI Mockup ─── */
function PostRoleUI() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const fields = [
    { label: "Role title", value: "Class Teacher" },
    { label: "Level", value: "Primary" },
    { label: "Start date", value: "14 Apr 2025" },
    { label: "Type", value: "Permanent" },
    { label: "Subject", value: "General Primary" },
    { label: "Salary", value: "MPS/UPS £30,000–£46,525" },
  ];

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
      <p className="font-sans font-bold text-[0.78rem] text-[var(--text-on-dark)] mb-4">
        New Role
      </p>
      <div className="space-y-3">
        {fields.map((field, i) => (
          <motion.div
            key={field.label}
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.08 }}
          >
            <p className="font-mono text-[0.58rem] text-[var(--text-secondary)] mb-1">
              {field.label}
            </p>
            <div
              className="rounded-md px-3 py-2 font-mono text-[0.72rem] text-[var(--text-on-dark)]"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {field.value}
            </div>
          </motion.div>
        ))}
      </div>
      <motion.button
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.8 }}
        className="w-full mt-5 px-4 py-2.5 rounded-lg bg-[var(--accent-primary)] text-white font-sans font-semibold text-[0.78rem] hover:bg-[var(--accent-vivid)] transition-colors"
      >
        Post Role →
      </motion.button>
    </div>
  );
}

/* ─── Candidate Matching Dashboard UI Mockup ─── */
function MatchingDashboardUI() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const candidates = [
    {
      initials: "ST",
      name: "Sarah Thompson",
      subjects: "KS1/KS2 · 8 years exp.",
      distance: "2.1 miles",
      match: 96,
      colors: "from-indigo-400 to-purple-500",
    },
    {
      initials: "JH",
      name: "James Harper",
      subjects: "KS2 · 5 years exp.",
      distance: "3.4 miles",
      match: 91,
      colors: "from-emerald-400 to-teal-500",
    },
    {
      initials: "AN",
      name: "Aisha Nkemelu",
      subjects: "EYFS/KS1 · 12 years exp.",
      distance: "5.7 miles",
      match: 87,
      colors: "from-amber-400 to-orange-500",
    },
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
      <p className="font-mono text-[0.65rem] text-[var(--text-secondary)] mb-4">
        3 matches found for <span className="text-[var(--text-on-dark)]">Year 4 Class Teacher</span>
      </p>
      <div className="space-y-3">
        {candidates.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
            className="rounded-lg p-3 flex items-center gap-3"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div
              className={`w-9 h-9 rounded-full bg-gradient-to-br ${c.colors} flex items-center justify-center text-white text-[0.6rem] font-sans font-bold shrink-0`}
            >
              {c.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-sans font-bold text-[0.75rem] text-[var(--text-on-dark)] truncate">
                {c.name}
              </p>
              <p className="font-mono text-[0.6rem] text-[var(--text-secondary)]">
                {c.subjects}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-1.5 py-0.5 rounded-full bg-[var(--accent-emerald)]/20 text-[var(--accent-emerald)] text-[0.52rem] font-sans font-semibold">
                  DBS ✓
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]" />
                  <span className="font-mono text-[0.55rem] text-[var(--text-secondary)]">
                    Available
                  </span>
                </span>
                <span className="font-mono text-[0.55rem] text-[var(--text-secondary)]">
                  {c.distance}
                </span>
              </div>
            </div>
            <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
              <MatchBadge end={c.match} delay={0.5 + i * 0.2} />
              <button className="px-2.5 py-1 rounded-md bg-[var(--accent-primary)] text-white text-[0.58rem] font-sans font-semibold hover:bg-[var(--accent-vivid)] transition-colors">
                Book
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MatchBadge({ end, delay }: { end: number; delay: number }) {
  const [count, ref] = useCountUp(end, 1500);
  return (
    <span
      ref={ref as React.RefObject<HTMLSpanElement>}
      className="font-mono text-[0.68rem] font-medium text-[var(--accent-emerald)]"
    >
      {count}%
    </span>
  );
}

/* ─── Booking Management UI Mockup ─── */
function BookingManagementUI() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  const bookings = [
    {
      name: "Mrs. Davies — Y4 Cover",
      color: "var(--accent-primary)",
      span: [0, 2],
      status: "Confirmed ✓",
      statusColor: "var(--accent-emerald)",
    },
    {
      name: "Mr. Osei — SEN Support",
      color: "var(--accent-emerald)",
      span: [0, 4],
      status: "Confirmed ✓",
      statusColor: "var(--accent-emerald)",
    },
  ];

  return (
    <div
      ref={ref}
      className="rounded-xl p-5 md:p-6 w-full max-w-[420px] mx-auto"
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
          Week of 14 Apr
        </span>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-5 gap-1 mb-2">
        {days.map((d) => (
          <span
            key={d}
            className="text-center font-mono text-[0.58rem] text-[var(--text-secondary)]"
          >
            {d}
          </span>
        ))}
      </div>

      {/* Booking rows */}
      <div className="space-y-2">
        {bookings.map((booking, bIdx) => (
          <motion.div
            key={booking.name}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.3 + bIdx * 0.2 }}
          >
            <div className="grid grid-cols-5 gap-1">
              {days.map((_, dIdx) => {
                const isActive =
                  dIdx >= booking.span[0] && dIdx <= booking.span[1];
                const isFirst = dIdx === booking.span[0];
                return (
                  <div
                    key={dIdx}
                    className="h-9 rounded-md flex items-center justify-center"
                    style={{
                      background: isActive
                        ? `color-mix(in srgb, ${booking.color} 20%, transparent)`
                        : "rgba(255,255,255,0.02)",
                      border: isActive
                        ? `1px solid color-mix(in srgb, ${booking.color} 40%, transparent)`
                        : "1px solid rgba(255,255,255,0.04)",
                    }}
                  >
                    {isFirst && (
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: booking.color }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-1 px-0.5">
              <span className="font-mono text-[0.58rem] text-[var(--text-on-dark)]">
                {booking.name}
              </span>
              <span
                className="font-mono text-[0.52rem]"
                style={{ color: booking.statusColor }}
              >
                {booking.status}
              </span>
            </div>
          </motion.div>
        ))}

        {/* Empty slot with vacancy */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          <div className="grid grid-cols-5 gap-1">
            {days.map((_, dIdx) => (
              <div
                key={dIdx}
                className="h-9 rounded-md flex items-center justify-center"
                style={{
                  background:
                    dIdx === 3
                      ? "rgba(245,158,11,0.1)"
                      : "rgba(255,255,255,0.02)",
                  border:
                    dIdx === 3
                      ? "1px dashed rgba(245,158,11,0.4)"
                      : "1px solid rgba(255,255,255,0.04)",
                }}
              >
                {dIdx === 3 && (
                  <span className="text-amber-400 text-[0.5rem] font-mono">
                    + Fill
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-1 px-0.5">
            <span className="font-mono text-[0.58rem] text-amber-400">
              Thursday vacancy
            </span>
            <span className="font-mono text-[0.52rem] text-amber-400">
              Pending
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Feature Row Layout ─── */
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
      className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center`}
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
export default function SchoolFeatures() {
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
          01 / FOR SCHOOLS
        </motion.p>

        <div className="space-y-20 md:space-y-28">
          <FeatureRow
            ui={<PostRoleUI />}
            label="POST FOR FREE"
            heading="Post any role in 90 seconds. For free."
            body="Permanent, long-term, or supply — post any role type at no cost. Add your requirements, hit post, and we start matching immediately. You only pay a flat fee when you make a successful permanent hire."
            reversed={false}
          />
          <FeatureRow
            ui={<MatchingDashboardUI />}
            label="SMART MATCHING"
            heading="See your best matches instantly."
            body="Candidates from our Perm Bank and Temp Bank are ranked by relevance — qualifications, experience, proximity, and availability. No scrolling through hundreds of irrelevant CVs. Just the right people, ready to go."
            reversed={true}
          />
          <FeatureRow
            ui={<BookingManagementUI />}
            label="BOOKING MANAGEMENT"
            heading="Your week, at a glance."
            body="See every booking, every gap, every confirmation in one view. Drag to extend, click to replace, and get alerts when anything changes. Your cover planning, finally under control."
            reversed={false}
          />
        </div>
      </div>
    </section>
  );
}

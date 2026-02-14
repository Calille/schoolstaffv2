"use client";

import { motion } from "framer-motion";

const filterPills = [
  { label: "Permanent", active: true },
  { label: "Long-term", active: false },
  { label: "Supply", active: false },
  { label: "SEN", active: false },
  { label: "Primary", active: false },
  { label: "Secondary", active: false },
];

const sidebarItems = [
  { label: "Browse Jobs", active: true, icon: "🔍" },
  { label: "My Applications", active: false, icon: "📋" },
  { label: "Messages", active: false, icon: "💬", badge: 3 },
  { label: "My Profile", active: false, icon: "👤" },
  { label: "Saved Jobs", active: false, icon: "❤️" },
];

const bankStatuses = [
  { label: "Perm Bank", active: true, color: "var(--accent-primary)" },
  { label: "Temp Bank", active: true, color: "var(--accent-emerald)" },
];

interface JobCard {
  title: string;
  school: string;
  location: string;
  tags: { label: string; variant: "blue" | "emerald" | "neutral" | "coral" }[];
  pay: string;
  time: string;
  featured?: boolean;
}

const jobs: JobCard[] = [
  {
    title: "Year 4 Class Teacher",
    school: "Riverside Academy",
    location: "Leeds",
    tags: [
      { label: "Primary", variant: "blue" },
      { label: "Permanent", variant: "emerald" },
      { label: "Start: September 2025", variant: "neutral" },
    ],
    pay: "MPS/UPS £30,000–£46,525",
    time: "2h ago",
    featured: true,
  },
  {
    title: "SEN Teaching Assistant",
    school: "St Catherine\u2019s C of E Secondary",
    location: "Bristol",
    tags: [
      { label: "Secondary", variant: "blue" },
      { label: "Supply", variant: "emerald" },
      { label: "Start: Tomorrow", variant: "coral" },
    ],
    pay: "£95–£110/day",
    time: "45m ago",
  },
  {
    title: "Head of Maths",
    school: "Oakfield Grammar",
    location: "Manchester",
    tags: [
      { label: "Secondary", variant: "blue" },
      { label: "Permanent", variant: "emerald" },
      { label: "Full-time", variant: "neutral" },
    ],
    pay: "MPS/UPS + TLR2",
    time: "1d ago",
  },
  {
    title: "Reception Class Teacher",
    school: "Willowbrook Primary",
    location: "Norwich",
    tags: [
      { label: "Primary", variant: "blue" },
      { label: "Permanent", variant: "emerald" },
    ],
    pay: "MPS £30,000–£41,333",
    time: "3h ago",
  },
];

const tagColors: Record<string, string> = {
  blue: "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]",
  emerald: "bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]",
  neutral: "bg-[var(--text-secondary)]/10 text-[var(--text-secondary)]",
  coral: "bg-[var(--accent-coral)]/10 text-[var(--accent-coral)]",
};

export default function JobBoardMockup() {
  return (
    <div
      className="relative mx-auto w-full max-w-[960px] rounded-xl overflow-hidden"
      style={{
        boxShadow: "var(--shadow-lg)",
        border: "1px solid var(--border-light)",
        transform: "perspective(1200px) rotateY(-2deg) rotateX(1deg)",
      }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-3 px-4 py-3 border-b"
        style={{
          background: "#F8F8F6",
          borderColor: "var(--border-light)",
        }}
      >
        {/* Traffic lights */}
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        {/* URL bar */}
        <div
          className="flex-1 flex items-center justify-center rounded-md px-3 py-1.5 mx-8"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-light)",
          }}
        >
          <span className="font-mono text-[0.7rem] text-[var(--text-secondary)]">
            app.schoolstaff.co.uk/jobs
          </span>
        </div>
        {/* Logo */}
        <span className="font-sans font-bold text-[0.7rem] text-[var(--text-secondary)] hidden sm:block">
          School Staff
        </span>
      </div>

      {/* App body */}
      <div className="flex bg-[var(--bg-card)]">
        {/* Sidebar — hidden on small screens */}
        <div
          className="hidden md:flex flex-col w-[200px] border-r py-5 px-4 shrink-0"
          style={{ borderColor: "var(--border-light)" }}
        >
          <p className="font-sans font-bold text-[0.7rem] uppercase tracking-[0.1em] text-[var(--text-secondary)] mb-4">
            My Dashboard
          </p>
          <div className="flex flex-col gap-0.5">
            {sidebarItems.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[0.78rem] font-sans font-medium transition-colors ${
                  item.active
                    ? "bg-[var(--accent-primary)]/8 text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--border-light)]"
                }`}
              >
                <span className="text-[0.75rem]">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-auto flex items-center justify-center w-5 h-5 rounded-full bg-[var(--accent-coral)] text-white text-[0.6rem] font-bold pulse-dot">
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
          {/* Bank status indicators */}
          <div className="mt-auto pt-6 space-y-1.5">
            {bankStatuses.map((bank) => (
              <div
                key={bank.label}
                className="flex items-center gap-2 px-3 py-2 rounded-lg"
                style={{ background: `color-mix(in srgb, ${bank.color} 8%, transparent)` }}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: bank.color }}
                />
                <span
                  className="font-sans text-[0.72rem] font-semibold"
                  style={{ color: bank.color }}
                >
                  {bank.label}
                </span>
                <span
                  className="ml-auto font-mono text-[0.58rem]"
                  style={{ color: bank.color }}
                >
                  ✓
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 py-4 px-4 md:px-5 overflow-hidden">
          {/* Search + Filters */}
          <div className="mb-4">
            <div
              className="flex items-center rounded-lg px-3.5 py-2.5 mb-3"
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-light)",
              }}
            >
              <svg
                className="w-4 h-4 mr-2.5 text-[var(--text-secondary)]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <span className="font-mono text-[0.72rem] text-[var(--text-secondary)]">
                Search roles, subjects, or locations...
              </span>
              <span className="cursor-blink ml-0 text-[var(--accent-primary)]">
                |
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {filterPills.map((pill) => (
                <button
                  key={pill.label}
                  className={`px-3 py-1 rounded-full text-[0.68rem] font-sans font-semibold transition-colors ${
                    pill.active
                      ? "bg-[var(--accent-primary)] text-white"
                      : "bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:bg-[var(--border-light)]"
                  }`}
                  style={
                    !pill.active
                      ? { border: "1px solid var(--border-light)" }
                      : undefined
                  }
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Job cards */}
          <div className="space-y-2.5 relative">
            {jobs.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: i === 3 ? 0.5 : 1, x: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 1.2 + i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative rounded-lg p-3.5 transition-shadow hover:shadow-[var(--shadow-sm)] ${
                  i === 3 ? "mb-0" : ""
                }`}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-light)",
                  borderLeft: job.featured
                    ? "3px solid var(--accent-primary)"
                    : "1px solid var(--border-light)",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="font-sans font-bold text-[0.82rem] text-[var(--text-primary)] truncate">
                      {job.title}
                    </h4>
                    <p className="font-sans text-[0.72rem] text-[var(--text-secondary)] mt-0.5">
                      {job.school}, {job.location}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {job.tags.map((tag) => (
                        <span
                          key={tag.label}
                          className={`px-2 py-0.5 rounded-full text-[0.6rem] font-sans font-semibold ${
                            tagColors[tag.variant]
                          }`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                    <span className="font-mono text-[0.75rem] font-medium text-[var(--accent-primary)]">
                      {job.pay}
                    </span>
                    <motion.span
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{
                        duration: 2,
                        delay: 1.5 + i * 0.2,
                        repeat: 0,
                      }}
                      className="font-sans text-[0.62rem] text-[var(--text-secondary)]"
                    >
                      {job.time}
                    </motion.span>
                    {i === 0 && (
                      <button className="px-3 py-1 rounded-md bg-[var(--accent-primary)] text-white text-[0.62rem] font-sans font-semibold hover:bg-[var(--accent-vivid)] transition-colors">
                        Apply now →
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            {/* Fade overlay at bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, var(--bg-card), transparent)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom reflection gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(79,70,229,0.1), transparent)",
        }}
      />
    </div>
  );
}

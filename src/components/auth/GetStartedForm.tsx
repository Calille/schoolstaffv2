"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type Role = "school" | "teacher" | null;

export default function GetStartedForm() {
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [step, setStep] = useState<1 | 2>(1);

  const handleContinue = () => {
    if (selectedRole) setStep(2);
  };

  const handleBack = () => {
    setStep(1);
    setSelectedRole(null);
  };

  const accentColor =
    selectedRole === "teacher"
      ? "var(--accent-emerald)"
      : "var(--accent-primary)";

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Logo */}
      <motion.a
        href="/"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0 }}
        className="mb-8"
      >
        <Image
          src="/SchoolStaffLogo.png"
          alt="School Staff"
          width={160}
          height={46}
          className="h-10 w-auto"
          priority
        />
      </motion.a>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[500px] rounded-2xl p-8 md:p-10"
        style={{
          background: "var(--bg-card)",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <h1 className="font-sans font-bold text-[1.5rem] text-[var(--text-primary)] mb-1">
                Let&apos;s get you started
              </h1>
              <p className="font-sans text-[0.95rem] text-[var(--text-secondary)] mb-7">
                First, tell us who you are.
              </p>

              {/* Role selection cards */}
              <div className="space-y-3 mb-6">
                {/* School card */}
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                  onClick={() => setSelectedRole("school")}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200 ${
                    selectedRole === "school"
                      ? "border-2 shadow-sm"
                      : selectedRole === "teacher"
                        ? "border opacity-60"
                        : "border hover:border-[var(--accent-primary)] hover:shadow-sm"
                  }`}
                  style={{
                    borderColor:
                      selectedRole === "school"
                        ? "var(--accent-primary)"
                        : "var(--border-light)",
                    background:
                      selectedRole === "school"
                        ? "rgba(30,64,175,0.03)"
                        : "var(--bg-card)",
                  }}
                >
                  {/* Icon — building */}
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background:
                        selectedRole === "school"
                          ? "rgba(30,64,175,0.1)"
                          : "var(--bg-primary)",
                    }}
                  >
                    <svg
                      className="w-5 h-5"
                      style={{
                        color:
                          selectedRole === "school"
                            ? "var(--accent-primary)"
                            : "var(--text-secondary)",
                      }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-[1rem] text-[var(--text-primary)]">
                      I&apos;m a school
                    </p>
                    <p className="font-sans text-[0.82rem] text-[var(--text-secondary)]">
                      Post roles for free and hire qualified staff
                    </p>
                  </div>
                </motion.button>

                {/* Teacher card */}
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  onClick={() => setSelectedRole("teacher")}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200 ${
                    selectedRole === "teacher"
                      ? "border-2 shadow-sm"
                      : selectedRole === "school"
                        ? "border opacity-60"
                        : "border hover:border-[var(--accent-emerald)] hover:shadow-sm"
                  }`}
                  style={{
                    borderColor:
                      selectedRole === "teacher"
                        ? "var(--accent-emerald)"
                        : "var(--border-light)",
                    background:
                      selectedRole === "teacher"
                        ? "rgba(4,120,87,0.03)"
                        : "var(--bg-card)",
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background:
                        selectedRole === "teacher"
                          ? "rgba(4,120,87,0.1)"
                          : "var(--bg-primary)",
                    }}
                  >
                    <svg
                      className="w-5 h-5"
                      style={{
                        color:
                          selectedRole === "teacher"
                            ? "var(--accent-emerald)"
                            : "var(--text-secondary)",
                      }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-[1rem] text-[var(--text-primary)]">
                      I&apos;m a teacher
                    </p>
                    <p className="font-sans text-[0.82rem] text-[var(--text-secondary)]">
                      Join our Perm Bank, Temp Bank, or both
                    </p>
                  </div>
                </motion.button>
              </div>

              {/* Continue button */}
              <button
                onClick={handleContinue}
                disabled={!selectedRole}
                className="w-full px-6 py-3 rounded-lg font-sans font-semibold text-[0.9rem] text-white transition-all duration-250 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.01]"
                style={{
                  background: selectedRole
                    ? accentColor
                    : "var(--text-secondary)",
                }}
              >
                Continue →
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {/* Back button */}
              <button
                onClick={handleBack}
                className="flex items-center gap-1 font-sans text-[0.82rem] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-5"
              >
                ← Back
              </button>

              <h1 className="font-sans font-bold text-[1.5rem] text-[var(--text-primary)] mb-1">
                {selectedRole === "school"
                  ? "Create your school account"
                  : "Create your teacher profile"}
              </h1>
              <p className="font-sans text-[0.95rem] text-[var(--text-secondary)] mb-7">
                {selectedRole === "school"
                  ? "Tell us about your school."
                  : "Tell us about yourself."}
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                {selectedRole === "school" ? (
                  <>
                    <FormField label="School name" placeholder="e.g. Riverside Academy" delay={0.1} />
                    <FormField label="Your name" placeholder="e.g. Sarah Mitchell" delay={0.15} />
                    <FormField label="Email address" placeholder="you@school.ac.uk" type="email" delay={0.2} />
                    <FormField label="Password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" type="password" delay={0.25} />
                    <FormSelect
                      label="Local authority"
                      options={["Select local authority", "Leeds", "Manchester", "Birmingham", "Bristol", "London", "Other"]}
                      delay={0.3}
                    />
                  </>
                ) : (
                  <>
                    <FormField label="Full name" placeholder="e.g. Priya Sharma" delay={0.1} />
                    <FormField label="Email address" placeholder="you@email.com" type="email" delay={0.15} />
                    <FormField label="Password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" type="password" delay={0.2} />
                    <FormSelect
                      label="Main subject"
                      options={["Select subject", "General Primary", "Maths", "English", "Science", "SEN", "PE", "Other"]}
                      delay={0.25}
                    />
                    <FormSelect
                      label="Which bank(s) would you like to join?"
                      options={["Perm Bank only", "Temp Bank only", "Both Perm & Temp Bank"]}
                      delay={0.3}
                    />
                  </>
                )}

                {/* Submit */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.35 }}
                  className="pt-2"
                >
                  <button
                    type="submit"
                    className="w-full px-6 py-3 rounded-lg text-white font-sans font-semibold text-[0.9rem] transition-all duration-250 hover:scale-[1.01]"
                    style={{ background: accentColor }}
                  >
                    {selectedRole === "school"
                      ? "Create school account →"
                      : "Create teacher profile →"}
                  </button>
                </motion.div>
              </form>

              {/* Divider + Google */}
              <div className="flex items-center gap-4 my-6">
                <div
                  className="flex-1 h-px"
                  style={{ background: "var(--border-light)" }}
                />
                <span className="font-sans text-[0.8rem] text-[var(--text-secondary)]">
                  or
                </span>
                <div
                  className="flex-1 h-px"
                  style={{ background: "var(--border-light)" }}
                />
              </div>

              <button
                className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-lg font-sans font-medium text-[0.9rem] text-[var(--text-primary)] hover:shadow-[var(--shadow-sm)] transition-all duration-200"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Sign up with Google
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Below card */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="mt-6 font-sans text-[0.9rem] text-[var(--text-secondary)]"
      >
        Already have an account?{" "}
        <a
          href="/sign-in"
          className="font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-vivid)] transition-colors"
        >
          Sign in
        </a>
      </motion.p>
    </div>
  );
}

/* ─── Shared form components ─── */
function FormField({
  label,
  placeholder,
  type = "text",
  delay = 0,
}: {
  label: string;
  placeholder: string;
  type?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <label className="block font-sans font-medium text-[0.85rem] text-[var(--text-primary)] mb-1.5">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg font-sans text-[0.9rem] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)]"
        style={{
          background: "var(--bg-primary)",
          border: "1px solid var(--border-light)",
        }}
      />
    </motion.div>
  );
}

function FormSelect({
  label,
  options,
  delay = 0,
}: {
  label: string;
  options: string[];
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <label className="block font-sans font-medium text-[0.85rem] text-[var(--text-primary)] mb-1.5">
        {label}
      </label>
      <select
        className="w-full px-4 py-3 rounded-lg font-sans text-[0.9rem] text-[var(--text-secondary)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)] appearance-none"
        style={{
          background: "var(--bg-primary)",
          border: "1px solid var(--border-light)",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M6 8L1 3h10z' fill='%2364748B'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
          paddingRight: "40px",
        }}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function SignInForm() {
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
        className="w-full max-w-[440px] rounded-2xl p-8 md:p-10"
        style={{
          background: "var(--bg-card)",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.35 }}
          className="font-sans font-bold text-[1.5rem] text-[var(--text-primary)] mb-1"
        >
          Welcome back
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="font-sans text-[0.95rem] text-[var(--text-secondary)] mb-7"
        >
          Sign in to your account
        </motion.p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-5"
        >
          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.45 }}
          >
            <label className="block font-sans font-medium text-[0.85rem] text-[var(--text-primary)] mb-1.5">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@school.ac.uk"
              className="w-full px-4 py-3 rounded-lg font-sans text-[0.9rem] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)]"
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-light)",
              }}
            />
          </motion.div>

          {/* Password */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <label className="block font-sans font-medium text-[0.85rem] text-[var(--text-primary)] mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
              className="w-full px-4 py-3 rounded-lg font-sans text-[0.9rem] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent-primary)]/20 focus:border-[var(--accent-primary)]"
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-light)",
              }}
            />
            <div className="text-right mt-1.5">
              <a
                href="#"
                className="font-sans text-[0.8rem] text-[var(--accent-primary)] hover:text-[var(--accent-vivid)] transition-colors"
              >
                Forgot password?
              </a>
            </div>
          </motion.div>

          {/* Sign in button */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.55 }}
          >
            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-[var(--accent-primary)] text-white font-sans font-semibold text-[0.9rem] hover:bg-[var(--accent-vivid)] hover:shadow-[var(--shadow-glow)] transition-all duration-250"
            >
              Sign in
            </button>
          </motion.div>
        </form>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.6 }}
          className="flex items-center gap-4 my-6"
        >
          <div className="flex-1 h-px" style={{ background: "var(--border-light)" }} />
          <span className="font-sans text-[0.8rem] text-[var(--text-secondary)]">
            or
          </span>
          <div className="flex-1 h-px" style={{ background: "var(--border-light)" }} />
        </motion.div>

        {/* Google */}
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.65 }}
          className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-lg font-sans font-medium text-[0.9rem] text-[var(--text-primary)] hover:shadow-[var(--shadow-sm)] transition-all duration-200"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-light)",
          }}
        >
          {/* Google G icon */}
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Sign in with Google
        </motion.button>
      </motion.div>

      {/* Below card */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.7 }}
        className="mt-6 font-sans text-[0.9rem] text-[var(--text-secondary)]"
      >
        Don&apos;t have an account?{" "}
        <a
          href="/get-started"
          className="font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-vivid)] transition-colors"
        >
          Get started
        </a>
      </motion.p>
    </div>
  );
}

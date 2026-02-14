"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Platform", href: "/platform" },
  { label: "For schools", href: "/for-schools" },
  { label: "For teachers", href: "/for-teachers" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[var(--bg-primary)]/95 backdrop-blur-[12px] shadow-[var(--shadow-sm)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/SchoolStaffLogo.png"
            alt="School Staff"
            width={140}
            height={40}
            className="h-8 w-auto"
            priority
          />
        </Link>

        {/* Links — hidden on mobile */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-sans font-medium text-[0.875rem] text-[var(--text-primary)] hover:text-[var(--accent-vivid)] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Link
            href="/sign-in"
            className="hidden sm:inline-block font-sans font-medium text-[0.875rem] text-[var(--text-primary)] hover:text-[var(--accent-vivid)] transition-colors duration-200"
          >
            Sign in
          </Link>
          <Link
            href="/get-started"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[var(--accent-primary)] text-white font-sans font-semibold text-[0.85rem] hover:bg-[var(--accent-vivid)] hover:scale-[1.03] hover:shadow-[var(--shadow-glow)] transition-all duration-250"
          >
            Get started
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}

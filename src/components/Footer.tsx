"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const columns = [
  {
    title: "Platform",
    links: ["Browse Jobs", "Post a Role", "Smart Matching", "Compliance", "Pricing"],
  },
  {
    title: "For Schools",
    links: ["How It Works", "Academy Trusts", "Local Authorities", "Case Studies", "Support"],
  },
  {
    title: "For Teachers",
    links: ["Find Work", "Create Profile", "Perm Bank", "Temp Bank", "FAQs"],
  },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.4 }}
      className="py-14 md:py-20"
      style={{ background: "#151F2B" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <Image
                src="/SchoolStaffLogo.png"
                alt="School Staff"
                width={140}
                height={40}
                className="h-7 w-auto brightness-0 invert opacity-90"
              />
            </div>
            <p className="font-sans text-[0.8rem] leading-[1.6] text-[var(--text-secondary)] max-w-[240px]">
              The intelligent platform connecting schools with qualified
              educators. Permanent recruitment and supply staffing — all in one
              place.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-sans font-bold text-[0.72rem] uppercase tracking-[0.12em] text-[var(--text-secondary)] mb-4">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-[0.82rem] text-[var(--text-secondary)] hover:text-[var(--text-on-dark)] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Gold line + copyright */}
        <div className="gold-divider mb-6" />
        <p className="font-mono text-[0.72rem] text-[var(--text-secondary)]">
          © 2025 School Staff Ltd. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
}

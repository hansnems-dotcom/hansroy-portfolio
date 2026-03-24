"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ResumePage() {
  return (
    <div className="min-h-screen pt-16">
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Resume
          </h1>
          <p className="mt-6 text-lg text-[var(--muted)]">
            Download my resume for a quick overview of my experience and skills.
          </p>
          <div className="mt-12">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              Download Resume (PDF)
            </a>
          </div>
          <p className="mt-6 text-sm text-[var(--muted)]">
            Note: Add your resume PDF to the <code className="rounded bg-[var(--card-hover)] px-1.5 py-0.5">public</code> folder as <code className="rounded bg-[var(--card-hover)] px-1.5 py-0.5">resume.pdf</code> to enable the download.
          </p>
          <div className="mt-12">
            <Link
              href="/about"
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              View full experience on About →
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

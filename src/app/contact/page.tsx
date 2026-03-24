"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-16">
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Let&apos;s Connect
          </h1>
          <p className="mt-6 text-lg text-[var(--muted)]">
            I&apos;m always open to discussing new projects, design systems, or
            opportunities. Feel free to reach out.
          </p>
          <div className="mt-12 space-y-6">
            <a
              href="mailto:hello@hansroynemdharry.com"
              className="block rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-6 transition-all hover:border-[var(--muted)] hover:shadow-lg"
            >
              <span className="text-sm font-medium uppercase tracking-wider text-[var(--muted)]">
                Email
              </span>
              <p className="mt-2 text-lg font-medium text-[var(--foreground)]">
                hello@hansroynemdharry.com
              </p>
            </a>
            <a
              href="https://www.linkedin.com/in/hansroynemdharry"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-6 transition-all hover:border-[var(--muted)] hover:shadow-lg"
            >
              <span className="text-sm font-medium uppercase tracking-wider text-[var(--muted)]">
                LinkedIn
              </span>
              <p className="mt-2 text-lg font-medium text-[var(--foreground)]">
                linkedin.com/in/hansroynemdharry
              </p>
            </a>
          </div>
          <div className="mt-12">
            <Link
              href="/work"
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              ← Back to Work
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

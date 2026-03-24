"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const experience = [
  {
    title: "Teaching",
    role: "Intellipaat | UI/UX Design Tutor",
    period: "April 2025 – Present",
  },
  {
    title: "UI/UX Design",
    role: "Salesforce | UI/UX Designer",
    period: "Oct 2021 – Present",
  },
  {
    title: "Game Design",
    role: "PlayShifu | Visual Designer",
    period: "Jan 2020 – Sep 2021",
  },
  {
    title: "Design System",
    role: "GetMega | UX Design Intern",
    period: "Jul 2019 – Dec 2019",
  },
];

const skills = [
  "Design Systems",
  "UI/UX Design",
  "Product Design",
  "Design Processes",
  "Mentorship",
  "Game Design",
  "Visual Design",
  "Prototyping",
  "User Testing",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            About Me
          </h1>
          <div className="mt-12 grid gap-16 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="text-lg leading-relaxed text-[var(--foreground)]">
                My name is Hansroy Nemdharry. I&apos;m passionate about art and
                technology, and my work as a multi-disciplinary designer allows
                me to explore the endless possibilities in these fields.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-[var(--foreground)]">
                With expertise in design systems, process development, and
                visual design, I thrive on transforming ideas into creative and
                meaningful experiences for people to enjoy. My diverse
                experience spans from leading educational game design to
                co-founding a startup, always focusing on enhancing user
                experiences and achieving project success.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-[var(--foreground)]">
                Based in Mauritius, I bring a global perspective to design
                challenges and a commitment to building products that users
                love.
              </p>
              <div className="mt-10">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-instrument-serif)] text-2xl font-normal text-[var(--foreground)]">
                Skills
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-4 py-2 text-sm text-[var(--foreground)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 border-t border-[var(--border)] pt-24"
        >
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-2xl font-normal text-[var(--foreground)]">
            Experience
          </h2>
          <div className="mt-8 space-y-8">
            {experience.map((item, index) => (
              <div
                key={item.role}
                className="flex flex-col gap-2 border-b border-[var(--border)] pb-8 last:border-0 last:pb-0"
              >
                <span className="text-sm font-medium uppercase tracking-wider text-[var(--muted)]">
                  {item.title}
                </span>
                <h3 className="font-medium text-[var(--foreground)]">
                  {item.role}
                </h3>
                <p className="text-sm text-[var(--muted)]">{item.period}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}

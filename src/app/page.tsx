"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";

const featuredProjects = [
  {
    title: "CG Mobile App",
    description:
      "A digital co-pilot for field teams, guiding sales reps and drivers through store visits, order taking, and daily tasks to boost sales.",
    href: "/work/cg-mobile-app",
    category: "Product Design",
    thumbnail: "/thumbnails/cg-mobile-app.png",
    featured: true,
  },
  {
    title: "Design Systems — Extended",
    description:
      "Extending design systems with scalable UI components, navigation patterns, and visual consistency.",
    href: "/work/design-systems-extended",
    category: "Design Systems",
    thumbnail: "/thumbnails/design-systems-extended.png",
    featured: true,
  },
  {
    title: "Bath Baby Boris",
    description:
      "An AR educational game teaching the basics of electronics to children aged 4–10 using physical figurines.",
    href: "/work/bath-baby-boris",
    category: "Game Design",
    thumbnail: "/thumbnails/bath-baby-boris.jpg",
    featured: true,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero — full viewport with video background */}
      <section className="relative flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Looping YouTube background video */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <iframe
            src="https://www.youtube.com/embed/-cLTW4ZEdvU?autoplay=1&mute=1&loop=1&playlist=-cLTW4ZEdvU&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
            allow="autoplay; fullscreen"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: "177.78vh",
              minWidth: "100vw",
              height: "100vh",
              minHeight: "56.25vw",
              border: "none",
            }}
          />
        </div>
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Hero content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-white/60">
              UI/UX / Prototyping / Design System / Visuals / Graphic
            </p>
            <h1 className="font-[family-name:var(--font-instrument-serif)] text-5xl font-normal leading-tight text-white md:text-6xl lg:text-7xl">
              Salut! I&apos;m Hans
            </h1>
            <p className="mt-6 text-lg text-white/70 md:text-xl">
              I&apos;m a UI/UX Designer passionate about design systems, product
              design, and creating meaningful experiences. I thrive on
              transforming ideas into creative solutions for people to enjoy.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/work">View Work</Button>
              <Button href="/contact" variant="secondary">
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.div
            className="flex flex-col items-center gap-1"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <span className="text-xs uppercase tracking-widest text-white/40">Scroll</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white/40">
              <path d="M8 3v10M8 13l-4-4M8 13l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </motion.div>
      </section>

      <section className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-3xl font-normal text-[var(--foreground)] md:text-4xl">
              Featured Work
            </h2>
            <p className="mt-2 text-[var(--muted)]">
              A selection of recent projects showcasing design thinking and
              impact.
            </p>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.href} {...project} index={index} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Link
              href="/work"
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              View all projects →
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

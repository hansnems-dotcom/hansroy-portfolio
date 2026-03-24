"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BASE = "/case-studies/future-of-library";

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
      {children}
    </span>
  );
}

const surveyQuestions = [
  "How often do you read a book?",
  "What book genres do you prefer?",
  "How do you prefer your reading medium?",
  "Which one do you prefer to buy?",
  "How often do you visit a bookstore or library?",
  "Where is your preferred place to read a book?",
  "How much are you willing to pay for your favourite book?",
  "What makes you comfortable while reading?",
  "Do you prefer reading books with illustrations?",
  "What keeps you engaged while you are reading a book?",
  "When do you feel like reading a book?",
];

const existingProducts = [
  {
    name: "Immersion VR Reader",
    desc: "Allows you to read books, comics, graphic novels or even listen to an audiobook in one of many virtual environments.",
  },
  {
    name: "VR Book Reader (alpha)",
    desc: "A web-based application for reading digital books in beautiful and immersive VR environments. Upload your books, assign a VR Environment, and enjoy reading.",
  },
  {
    name: "After the Storm (PBS)",
    desc: "A first-person interactive piece about living through a devastating tornado — a masterpiece of digital storytelling.",
    url: "http://www.pbs.org/independentlens/interactive/after-the-storm/",
  },
  {
    name: "The Boat (SBS)",
    desc: "An unconventional storytelling experience — text and images sway and jolt, giving the feeling of being inside a real refugee boat.",
    url: "http://www.sbs.com.au/theboat/",
  },
  {
    name: "The Fallen of World War II",
    desc: "A data visualisation and interactive narrative documenting WWII casualties.",
    url: "http://www.fallen.io/ww2/",
  },
];

const functions = [
  {
    n: "01",
    title: "Bookstore Environment",
    color: "border-[#8fa1ff]/40 bg-[#8fa1ff]/10",
    accent: "text-[#8fa1ff]",
    items: [
      "Arrangement & customisation of bookshelves per user favourite genres",
      "3D space to walk around freely",
      "Space to interact with other users online",
    ],
  },
  {
    n: "02",
    title: "Social Media Platform",
    color: "border-[#ffcafd]/40 bg-[#ffcafd]/10",
    accent: "text-[#ffcafd]",
    items: [
      "Use Facebook or any social platform to invite more people",
      "Share or gift your VR book to friends",
      "Interact with online users and view VR books together",
    ],
  },
  {
    n: "03",
    title: "Experience VR Books",
    color: "border-[#3ba181]/40 bg-[#3ba181]/10",
    accent: "text-[#3ba181]",
    items: [
      "Immersive way of reading a book in VR",
      "Available on subscription-based payment",
      "Also supports normal e-books in a virtual space",
    ],
  },
  {
    n: "04",
    title: "Library Buddy & Assistant",
    color: "border-[#ffd80b]/40 bg-[#ffd80b]/10",
    accent: "text-[#ffd80b]",
    items: [
      "Navigate user through the bookstore",
      "VUI (Voice User Interface) or controls",
      "Book search, music playback, inbox notifications",
      "Suggest best books & give reading updates",
    ],
  },
];

export default function FutureOfLibraryPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ── Hero ── */}
      <div
        className="relative flex min-h-[65vh] items-end overflow-hidden pt-16"
        style={{ background: "#000000" }}
      >
        {/* Space-age VR pattern */}
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full opacity-[0.05]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="vr-pattern"
              x="0"
              y="0"
              width="140"
              height="140"
              patternUnits="userSpaceOnUse"
            >
              {/* VR headset outline */}
              <rect x="10" y="20" width="60" height="35" rx="10" stroke="white" fill="none" strokeWidth="1.2" />
              <rect x="22" y="25" width="16" height="25" rx="6" stroke="white" fill="none" strokeWidth="0.8" />
              <rect x="44" y="25" width="16" height="25" rx="6" stroke="white" fill="none" strokeWidth="0.8" />
              {/* Book pages */}
              <path d="M90 15 L90 55 M90 35 L115 28 L115 68 L90 75 L65 68 L65 28 L90 35" stroke="white" fill="none" strokeWidth="0.8" />
              {/* Stars */}
              <circle cx="25" cy="90" r="1.5" fill="white" fillOpacity="0.6" />
              <circle cx="55" cy="100" r="1" fill="white" fillOpacity="0.4" />
              <circle cx="80" cy="85" r="2" fill="white" fillOpacity="0.5" />
              <circle cx="110" cy="95" r="1.5" fill="white" fillOpacity="0.6" />
              <circle cx="130" cy="110" r="1" fill="white" fillOpacity="0.3" />
              {/* Orbit ring */}
              <ellipse cx="70" cy="115" rx="40" ry="12" stroke="white" fill="none" strokeWidth="0.6" strokeDasharray="3,3" />
              {/* Grid border */}
              <line x1="0" y1="139" x2="140" y2="139" stroke="white" strokeWidth="0.3" />
              <line x1="139" y1="0" x2="139" y2="140" stroke="white" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#vr-pattern)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />

        {/* Thumbnail image bg */}
        <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden opacity-25 lg:opacity-35">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/thumbnails/future-of-library.jpg"
            alt="The Future of Library"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              href="/work"
              className="mb-8 inline-block text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              ← Back to Work
            </Link>
            <span className="mb-3 block text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
              IXD · VR Application · Concept
            </span>
            <h1 className="font-[family-name:var(--font-instrument-serif)] text-5xl font-normal text-[var(--foreground)] md:text-7xl">
              The Future of Library
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
              A concept VR bookstore application — <em>orizon</em> — that creates
              an immersive new way to experience, purchase, and share books in a
              fully virtual 3D environment.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Project Details ── */}
      <div className="border-b border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-4">
            {[
              { label: "Project Type", value: "IXD Design Project 2" },
              { label: "My Role", value: "Interaction & Visual Designer" },
              { label: "Platform", value: "Virtual Reality (VR Headset)" },
              { label: "Deliverable", value: "Concept · UX Research · UI Design · Simulation" },
            ].map((item) => (
              <div key={item.label}>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                  {item.label}
                </p>
                <p className="text-sm leading-relaxed text-[var(--foreground)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Simulation Video ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-8">
          <SectionLabel>Experience the Concept</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Interaction Simulation
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            This simulation demonstrates how a user would navigate and interact with the
            orizon virtual library — from entering the bookstore environment to browsing,
            purchasing, and reading a VR book.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black" style={{ paddingBottom: "56.25%" }}>
            <iframe
              src="https://www.youtube.com/embed/kXAsSf2_d9o?autoplay=1&mute=1&loop=1&playlist=kXAsSf2_d9o&controls=1&rel=0&modestbranding=1&playsinline=1"
              allow="autoplay; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
              style={{ border: "none" }}
            />
          </div>
        </FadeUp>
      </section>

      {/* ── Domain & Brief ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeUp>
              <SectionLabel>Domain Exploration</SectionLabel>
              <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
                Identifying the Domain
              </h2>
              <p className="mt-6 leading-relaxed text-[var(--muted)]">
                The process started with a broad domain exploration across VR and AR
                applications — spanning retail, entertainment, education, healthcare,
                tourism, sports, and more. From this wide field, the <strong className="text-[var(--foreground)]">Library Experience</strong> domain
                was selected as the most compelling opportunity to reinvent how people
                discover and read books.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Library Experience", "Simulation", "VR Art", "Shopping", "Education", "Tourism", "Sports", "Healthcare", "Entertainment"].map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 text-xs font-medium border ${
                      tag === "Library Experience"
                        ? "border-[var(--accent)] bg-[var(--accent)]/20 text-[var(--accent)]"
                        : "border-white/10 bg-white/5 text-[var(--muted)]"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <SectionLabel>Design Brief</SectionLabel>
              <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
                The Challenge
              </h2>
              <p className="mt-6 leading-relaxed text-[var(--muted)]">
                Create a VR bookstore application that provides a virtual environment
                platform where users can experience a new, immersive way of reading books.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "Design the environment & interactions of a VR bookstore",
                  "Design the experience of buying a VR book",
                  "Design the interactions of a VR book",
                  "Design the interaction when a user invites others to experience a VR book together",
                ].map((goal, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/20 text-[10px] font-bold text-[var(--accent)]">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">{goal}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Constraints */}
          <FadeUp className="mt-14">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-4 font-semibold text-[var(--foreground)]">Constraints</h3>
                <ul className="space-y-2">
                  {[
                    "User must get the feeling of being in a bookstore",
                    "User must not physically move while experiencing a VR book",
                    "No control given to the user to change the story",
                  ].map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                      <span className="mt-1 text-[var(--accent)]">—</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-4 font-semibold text-[var(--foreground)]">Criteria</h3>
                <ul className="space-y-2">
                  {[
                    "Simple interface for people of all ages to use",
                    "User needs any kind of VR headset",
                  ].map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                      <span className="mt-1 text-[var(--accent)]">—</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Research ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Research</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Primary & Secondary Research
          </h2>
        </FadeUp>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Primary */}
          <FadeUp>
            <h3 className="mb-2 font-semibold text-[var(--foreground)]">Primary Research — Survey</h3>
            <p className="mb-6 text-sm text-[var(--muted)]">
              Understanding how people read, what mediums they prefer, and what drives
              engagement — 11 questions explored reading behaviour, spending habits,
              and openness to new formats.
            </p>
            <div className="space-y-2">
              {surveyQuestions.map((q, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span className="mt-0.5 shrink-0 text-xs font-bold text-[var(--accent)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-[var(--muted)]">{q}</p>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Secondary */}
          <FadeUp delay={0.1}>
            <h3 className="mb-2 font-semibold text-[var(--foreground)]">Secondary Research — Existing Products</h3>
            <p className="mb-6 text-sm text-[var(--muted)]">
              Existing VR readers, interactive storytelling experiences, and online
              bookstore models were analysed to identify gaps and opportunities.
            </p>
            <div className="space-y-4">
              {existingProducts.map((product) => (
                <div
                  key={product.name}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <h4 className="mb-1 font-semibold text-[var(--foreground)]">{product.name}</h4>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">{product.desc}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Personas ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>User Research</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              User Personas
            </h2>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-2">
            <FadeUp>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 h-full">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8fa1ff]/20 text-2xl">
                    📚
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--foreground)]">Rick</h3>
                    <p className="text-xs text-[var(--muted)]">23 · Design Student · Introvert</p>
                  </div>
                </div>
                <p className="mb-6 leading-relaxed text-[var(--muted)]">
                  Rick is a book lover who has read extensively. Recently he found himself
                  bored of traditional hard copy books. With so much advanced technology
                  emerging, he wants to know if there&apos;s a more immersive way to experience
                  a book.
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Hobbies</p>
                    <p className="text-sm text-[var(--muted)]">Reading, Drawing, Music</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Goal</p>
                    <p className="text-sm text-[var(--muted)]">Find a more immersive way to experience books</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Pain Point</p>
                    <p className="text-sm text-[var(--muted)]">Traditional reading has become boring; existing VR book apps are too limited</p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 h-full">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ffcafd]/20 text-2xl">
                    🎮
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--foreground)]">Morthy</h3>
                    <p className="text-xs text-[var(--muted)]">28 · Developer · Extrovert</p>
                  </div>
                </div>
                <p className="mb-6 leading-relaxed text-[var(--muted)]">
                  Morthy is a VR enthusiast who plays lots of VR games and consumes many
                  VR applications. He loved reading before he became a VR consumer. Since
                  more of his time is spent in the VR world, Morthy wonders if a VR
                  application could help him reconnect to his books.
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Hobbies</p>
                    <p className="text-sm text-[var(--muted)]">Reading, Gaming, Sport</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Goal</p>
                    <p className="text-sm text-[var(--muted)]">Reconnect with reading inside the VR world he already lives in</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Pain Point</p>
                    <p className="text-sm text-[var(--muted)]">No VR reading app that matches the quality of his gaming experience</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── System Architecture / 4 Functions ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Product Architecture</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Functions & Interactions
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            orizon is built around four core functional pillars that together create the
            complete VR library experience.
          </p>
        </FadeUp>

        <div className="grid gap-4 md:grid-cols-2">
          {functions.map((fn, i) => (
            <FadeUp key={fn.n} delay={i * 0.08}>
              <div className={`rounded-2xl border p-6 h-full ${fn.color}`}>
                <div className="mb-4 flex items-center gap-3">
                  <span className={`text-xs font-bold uppercase tracking-widest ${fn.accent}`}>{fn.n}</span>
                  <h3 className="font-semibold text-[var(--foreground)]">{fn.title}</h3>
                </div>
                <ul className="space-y-2">
                  {fn.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                      <span className={`mt-1 shrink-0 ${fn.accent}`}>›</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── Branding ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Brand Identity</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Branding — orizon
            </h2>
          </FadeUp>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
            <FadeUp>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
                <p
                  className="text-7xl font-light tracking-[0.3em] text-[var(--foreground)] md:text-8xl"
                  style={{ fontFamily: "Georgia, serif", letterSpacing: "0.35em" }}
                >
                  orizon
                </p>
                <p className="mt-4 text-sm uppercase tracking-widest text-[var(--muted)]">
                  The VR Bookstore
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 font-semibold text-[var(--foreground)]">Brand Concept</h3>
                  <p className="leading-relaxed text-[var(--muted)]">
                    The brand identity is inspired by the Space Age aesthetic —
                    representing the frontier of immersive technology. The name <em>orizon</em> evokes
                    a horizon of possibilities, a new frontier for reading and storytelling.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "3D", desc: "Spatial depth" },
                    { label: "Movement", desc: "Freedom to explore" },
                    { label: "Immersive", desc: "Total engagement" },
                  ].map((val) => (
                    <div
                      key={val.label}
                      className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
                    >
                      <p className="font-semibold text-[var(--foreground)]">{val.label}</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">{val.desc}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="mb-3 font-semibold text-[var(--foreground)]">Visual Direction</h3>
                  <div className="flex gap-3">
                    <div className="h-10 w-10 rounded-full bg-white border border-white/20" title="White" />
                    <div className="h-10 w-10 rounded-full bg-[#8fa1ff] border border-white/20" title="Space Blue" />
                    <div className="h-10 w-10 rounded-full bg-[#1a1a2e] border border-white/20" title="Deep Space" />
                    <div className="h-10 flex items-center text-sm text-[var(--muted)]">
                      Space Age · Modern Font · High Contrast
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Interface Design ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Interface Design</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            How Users Interact in VR Space
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Two interaction concepts were developed — a wrist-mounted control panel
            and a conversational AI library companion.
          </p>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-2">
          <FadeUp>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7 h-full">
              <span className="mb-4 block text-3xl">⌚</span>
              <h3 className="mb-2 font-semibold text-[var(--foreground)]">Concept 1 — Smart Watch Control Panel</h3>
              <p className="mb-4 leading-relaxed text-[var(--muted)]">
                Users are introduced to a control panel in the form of a smart watch
                with a projection display. This wrist-mounted interface provides access
                to all core functions without requiring external controllers.
              </p>
              <div className="space-y-2">
                {["Profile Screen — user info and status", "Friends Screen — view and message friends", "My Library Screen — all owned VR books"].map((screen) => (
                  <div key={screen} className="flex items-start gap-2 text-sm">
                    <span className="mt-1 shrink-0 text-[var(--accent)]">›</span>
                    <span className="text-[var(--muted)]">{screen}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7 h-full">
              <span className="mb-4 block text-3xl">🐦</span>
              <h3 className="mb-2 font-semibold text-[var(--foreground)]">Concept 2 — Birdy, the Library Buddy</h3>
              <p className="mb-4 leading-relaxed text-[var(--muted)]">
                Birdy is an AI library companion that users interact with through voice
                commands. This conversational agent makes navigation natural and
                frictionless, especially for new users.
              </p>
              <div className="space-y-2">
                {[
                  "UI interaction — contextual interface assistance",
                  "Conversing with user — greetings, status updates",
                  "Book search — find and discover new titles",
                ].map((feat) => (
                  <div key={feat} className="flex items-start gap-2 text-sm">
                    <span className="mt-1 shrink-0 text-[var(--accent)]">›</span>
                    <span className="text-[var(--muted)]">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Personal library */}
        <FadeUp className="mt-6" delay={0.15}>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
            <h3 className="mb-3 font-semibold text-[var(--foreground)]">User Personal Library Interface</h3>
            <p className="mb-4 leading-relaxed text-[var(--muted)]">
              The personal library is the user&apos;s home base inside orizon. It provides
              clear navigation to their collection, favourites, friends list, and profile.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Library", "Favourites", "Friends", "Profile", "Logout"].map((nav) => (
                <span
                  key={nav}
                  className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent)]"
                >
                  {nav}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-[var(--muted)]">
              Each book in the library shows a <strong className="text-[var(--foreground)]">Trailer</strong> and a{" "}
              <strong className="text-[var(--foreground)]">Summary</strong> before purchase.
              Friends are connected via Facebook and can be listed, messaged, and shared with.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* ── Book Purchase Flow ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Commerce</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              How a User Buys a Book
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              The purchase flow was designed to make users comfortable making decisions
              before committing — surfacing ratings, previews, and format options upfront.
            </p>
          </FadeUp>

          <div className="grid gap-4 md:grid-cols-3 mb-8">
            {[
              { step: "01", title: "Browse & Discover", desc: "User finds a book in the 3D bookstore. A VR Preview teaser plays automatically, showing immersive scenes from the book." },
              { step: "02", title: "Evaluate", desc: "Ratings, price, and a 30% off discount badge are displayed. Users can add to Wishlist without committing to a purchase." },
              { step: "03", title: "Choose Format & Buy", desc: "Three format options are presented — VR Version, E-Book, and Audio Book — each at different price points. Users tap BUY NOW to complete." },
            ].map((step, i) => (
              <FadeUp key={step.step} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">{step.step}</span>
                  <h3 className="mb-2 font-semibold text-[var(--foreground)]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">{step.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="mb-4 font-semibold text-[var(--foreground)]">Format & Pricing Model</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { format: "VR Version", price: "Rs 546", badge: "Full Immersive", highlight: true },
                  { format: "E-Book", price: "Rs 250", badge: "Standard", highlight: false },
                  { format: "Audio Book", price: "Rs 120", badge: "Accessible", highlight: false },
                ].map((item) => (
                  <div
                    key={item.format}
                    className={`rounded-xl border p-4 text-center ${
                      item.highlight
                        ? "border-[var(--accent)] bg-[var(--accent)]/10"
                        : "border-white/10 bg-white/5"
                    }`}
                  >
                    <p className={`mb-1 text-xs font-semibold uppercase tracking-widest ${item.highlight ? "text-[var(--accent)]" : "text-[var(--muted)]"}`}>
                      {item.badge}
                    </p>
                    <p className="font-semibold text-[var(--foreground)]">{item.format}</p>
                    <p className="mt-1 text-xl font-bold text-[var(--foreground)]">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── VR Book Interaction ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>The VR Book Experience</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Reading in Virtual Reality
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Inside a VR book, the user is placed in a first-person viewpoint that
            automatically advances through the story. Navigation and pacing are
            managed through a minimal overlay menu.
          </p>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-2">
          <FadeUp>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7 h-full">
              <h3 className="mb-4 font-semibold text-[var(--foreground)]">Navigation Inside the Story</h3>
              <div className="space-y-3">
                {[
                  { label: "Open Menu", desc: "A minimal overlay appears from the viewer's point of view" },
                  { label: "Chapter Selection", desc: "Jump to Chapter 1, 2, 3, or 4 at any time" },
                  { label: "Resume", desc: "Continue from last watch position" },
                  { label: "Save & Exit", desc: "Progress is saved and user returns to the bookstore" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <p className="font-medium text-[var(--foreground)] text-sm">{item.label}</p>
                    <p className="text-xs text-[var(--muted)]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7 h-full">
              <h3 className="mb-4 font-semibold text-[var(--foreground)]">Movement & Playback Controls</h3>
              <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">
                The story moves the user automatically from Position A to Position B —
                each position corresponding to a paragraph or scene. The user controls pacing:
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "⏸", label: "Pause" },
                  { icon: "▶", label: "Play" },
                  { icon: "🔁", label: "Autoplay" },
                  { icon: "⏭", label: "Next / Previous" },
                  { icon: "🎙", label: "Voice Command" },
                  { icon: "🗺", label: "Position Navigation" },
                ].map((ctrl) => (
                  <div
                    key={ctrl.label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"
                  >
                    <span className="text-lg">{ctrl.icon}</span>
                    <span className="text-sm text-[var(--muted)]">{ctrl.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Footer Nav ── */}
      <div className="border-t border-white/10 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/work"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            ← Back to Work
          </Link>
          <Link
            href="/work/bath-baby-boris"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Next Project →
          </Link>
        </div>
      </div>
    </div>
  );
}

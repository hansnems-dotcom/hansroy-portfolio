"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const PORTFOLIO_URL = "https://www.hansroynemdharry.com/alien";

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

export default function Page() {
  return (
    <main className="min-h-screen bg-[#080810]">

      {/* ── Hero ── */}
      <section className="relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden">
        {/* Space/stars SVG pattern */}
        <div className="pointer-events-none absolute inset-0">
          <svg className="h-full w-full opacity-[0.15]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="star" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff" stopOpacity="1" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <pattern id="stars" width="200" height="200" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="30" r="1" fill="#fff" />
                <circle cx="80" cy="10" r="0.7" fill="#fff" />
                <circle cx="150" cy="50" r="1.2" fill="#fff" />
                <circle cx="40" cy="120" r="0.5" fill="#fff" />
                <circle cx="170" cy="90" r="0.8" fill="#fff" />
                <circle cx="100" cy="160" r="1" fill="#fff" />
                <circle cx="60" cy="180" r="0.6" fill="#fff" />
                <circle cx="130" cy="130" r="0.9" fill="#fff" />
                <circle cx="190" cy="170" r="0.7" fill="#fff" />
                <circle cx="10" cy="80" r="0.5" fill="#fff" />
                <circle cx="110" cy="40" r="1.1" fill="#fff" />
                <circle cx="180" cy="20" r="0.6" fill="#fff" />
                {/* Alien hex grid faint */}
                <polygon points="100,0 120,17 120,52 100,69 80,52 80,17" fill="none" stroke="#4a90a4" strokeWidth="0.4" />
                <polygon points="140,35 160,52 160,86 140,103 120,86 120,52" fill="none" stroke="#4a90a4" strokeWidth="0.4" />
                <polygon points="60,35 80,52 80,86 60,103 40,86 40,52" fill="none" stroke="#4a90a4" strokeWidth="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#stars)" />
          </svg>
        </div>

        {/* Deep space gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08001a]/80 via-[#080810]/60 to-[#080810]" />

        {/* Subtle purple nebula glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3b006b] opacity-10 blur-[120px]" />

        {/* Thumbnail faded behind */}
        <div
          className="pointer-events-none absolute inset-0 bg-center bg-cover opacity-10"
          style={{ backgroundImage: "url('/thumbnails/an-alien-story.jpg')" }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <FadeUp>
            <SectionLabel>Visual Design · Concept Art</SectionLabel>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
              An Alien Story
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              A concept art project exploring the anatomy, character, and narrative of an alien invasion —
              from movie-inspired studies to an original alien warlord, a custom spaceship design,
              and three dramatic final compositions depicting the battle of humanity.
            </p>
          </FadeUp>

          <FadeUp delay={0.15} className="mt-8 flex flex-wrap justify-center gap-3">
            {["Adobe Photoshop", "Pen & Ink", "Pencil Drawing", "Concept Art", "Poster Color"].map((tag) => (
              <span key={tag} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/70">
                {tag}
              </span>
            ))}
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              View Original Portfolio
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ── Project Details ── */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <FadeUp>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { label: "Category", value: "Concept Art" },
              { label: "Tools", value: "Photoshop, Pen & Ink" },
              { label: "Year", value: "2017" },
              { label: "Artworks", value: "22 Pieces" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* ── About ── */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <FadeUp>
          <SectionLabel>About the Project</SectionLabel>
          <h2 className="text-3xl font-bold text-white">The Battle for Earth</h2>
          <p className="mt-6 text-base leading-relaxed text-white/70">
            <em>An Alien Story</em> begins with a question: what would it truly look like if an alien
            civilisation arrived on Earth with the intent to conquer? This project approaches that question
            as a concept artist — studying existing alien mythology from cinema, building an original
            alien warlord character from the ground up, designing his fleet, and culminating in three
            dramatic narrative compositions that tell the story of invasion, war, and humanity&rsquo;s defeat.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            The work spans the full arc from research to execution: pencil and pen studies to understand
            alien anatomy, original character design with colour palettes and armour concepts, spaceship
            silhouette exploration, and final digital paintings that combine all elements into cinematic scenes.
          </p>
        </FadeUp>
      </section>

      {/* ── Chapter 01: Alien Studies ── */}
      <section className="bg-[#0c0c1a] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 01</SectionLabel>
            <h2 className="text-3xl font-bold text-white">Studying the Source — Alien Movie Analysis</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              Every concept art project begins with research. The iconic Xenomorph from the <em>Alien</em> franchise
              was studied through pencil and pen drawings — analysing structure, posture, anatomy, and the
              biomechanical aesthetic pioneered by H.R. Giger.
            </p>
          </FadeUp>

          {/* Three-stage progression sheet */}
          <FadeUp delay={0.1} className="mt-12">
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
              <div className="flex items-center justify-center bg-white p-8 sm:p-12">
                <img
                  src="/case-studies/an-alien-story/dgv.jpg"
                  alt="Alien Study Sheet — Three Stages"
                  className="max-h-[420px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Study Sheet · Pencil &amp; Pen</span>
                <h3 className="mt-1 text-lg font-bold text-white">Alien — Three-Stage Progression</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  A single study sheet showing three progressively detailed interpretations of the Xenomorph —
                  from a soft pencil head sketch on the left, to a mid-body anatomical study, to a fully inked
                  complete figure with tail and biomechanical surface detail on the right.
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Pencil portrait */}
          <FadeUp delay={0.15} className="mt-8">
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
              <div className="flex items-center justify-center bg-white p-8 sm:p-16">
                <img
                  src="/case-studies/an-alien-story/DSC_6374.jpg"
                  alt="Alien Pencil Portrait"
                  className="max-h-[460px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Pencil Drawing</span>
                <h3 className="mt-1 text-lg font-bold text-white">Predator Alien — Detailed Pencil Portrait</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  A close-up pencil study of the Alien Predator hybrid — the fanged, segmented head and neck
                  rendered with dense shading to emphasise the metallic, armoured texture of the creature&rsquo;s exoskeleton.
                  This piece informed my understanding of how to imply material surface through graphite alone.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 02: Original Creature Studies ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 02</SectionLabel>
            <h2 className="text-3xl font-bold text-white">Original Creature Studies</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              Moving beyond reference — these are original alien creature designs developed through pen &amp; ink.
              Each piece explores a different type of alien morphology: the full-body Xenomorph-inspired soldier,
              close-up head studies with varying jaw and skull structures, and an armoured variant.
            </p>
          </FadeUp>

          {/* Full body Xenomorph — two versions side by side */}
          <FadeUp delay={0.1} className="mt-12">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[
                {
                  src: "/case-studies/an-alien-story/as.jpg",
                  title: "Xenomorph Soldier — Full Figure",
                  desc: "A complete pen ink rendering of an alien warrior — the elongated skull, ribbed exoskeleton, articulated limbs, and whip-like tail all precisely rendered. A clean, confident line study.",
                },
                {
                  src: "/case-studies/an-alien-story/wrdw.jpg",
                  title: "Xenomorph — Refined Study",
                  desc: "A second iteration of the full Xenomorph figure with denser cross-hatching and greater tonal depth. The creature feels heavier, more threatening with the increased shadow work.",
                },
              ].map((item) => (
                <div key={item.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
                  <div className="flex min-h-[360px] items-center justify-center bg-white p-8">
                    <img src={item.src} alt={item.title} className="max-h-[340px] w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="border-t border-white/10 bg-[#0c0c1a] p-5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Pen &amp; Ink</span>
                    <h3 className="mt-1 text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Head studies — three cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                src: "/case-studies/an-alien-story/cere.jpg",
                title: "Alien Head — Profile",
                desc: "A pen ink profile study focusing on the unique jaw and tongue mechanism — the lower secondary jaw extended, tongue curling outward.",
                delay: 0.05,
              },
              {
                src: "/case-studies/an-alien-story/ddw.jpg",
                title: "Skull Close-Up",
                desc: "An extreme close-up of an alien skull variant — the enlarged cranium, hooked secondary jaw, and single deep-set eye. Dense cross-hatching creates a sense of weight and threat.",
                delay: 0.1,
              },
              {
                src: "/case-studies/an-alien-story/adcd.jpg",
                title: "Armoured Alien Head",
                desc: "A cracked-dome alien in battle armour — the crack across the forehead signals a veteran of conflict. Intricate mechanical piping runs beneath the carapace.",
                delay: 0.15,
              },
            ].map((item) => (
              <FadeUp key={item.title} delay={item.delay}>
                <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40 h-full">
                  <div className="flex min-h-[280px] items-center justify-center bg-white p-6">
                    <img src={item.src} alt={item.title} className="max-h-[260px] w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="border-t border-white/10 bg-[#0c0c1a] p-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Pen &amp; Ink</span>
                    <h3 className="mt-1 text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/60">{item.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chapter 03: Kartrogo ── */}
      <section className="bg-[#0c0c1a] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 03</SectionLabel>
            <h2 className="text-3xl font-bold text-white">
              Kartrogo — King of Kriptune
            </h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The original villain. Kartrogo is the warlord from the planet Kriptune, leading the invasion of Earth.
              His design draws inspiration from the Alien franchise and Venom, reinterpreted into a unique character
              with green reptilian skin, golden battle armour, and a distinctly aggressive silhouette.
            </p>
          </FadeUp>

          {/* Character turnaround */}
          <FadeUp delay={0.1} className="mt-12">
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
              <div className="flex items-center justify-center bg-white p-8 sm:p-12">
                <img
                  src="/case-studies/an-alien-story/ssfcf.jpg"
                  alt="Kartrogo Character Turnaround"
                  className="max-h-[420px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Character Design · Pen &amp; Ink</span>
                <h3 className="mt-1 text-lg font-bold text-white">Kartrogo — Four-View Character Sheet</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  A complete front-to-back character turnaround showing Kartrogo from four angles. The humanoid
                  but deeply alien proportions are established here — narrow waist, wide shoulders, elongated limbs,
                  and a pointed cranial structure. The turn-around reveals both the front anatomy and the spinal ridge along the back.
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Colour palette + armor sketches */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <FadeUp delay={0.1}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
                <div className="flex flex-1 items-center justify-center bg-white p-8">
                  <img src="/case-studies/an-alien-story/erge.jpg" alt="Kartrogo Armor Sketch" className="max-h-[280px] w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="border-t border-white/10 bg-[#0c0c1a] p-5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Armour Design · Pencil</span>
                  <h3 className="mt-1 text-sm font-bold text-white">Chest Armour — Structural Sketch</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    A detailed pencil sketch of Kartrogo&rsquo;s chest armour plate — symmetrical, with inset circular
                    details and a central v-notch. The mechanical logic of how panels fit together is worked out here.
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
                <div className="flex flex-1 items-center justify-center bg-white p-8">
                  <img src="/case-studies/an-alien-story/wedf.jpg" alt="Kartrogo Front View" className="max-h-[280px] w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="border-t border-white/10 bg-[#0c0c1a] p-5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Character Design · Pen &amp; Ink</span>
                  <h3 className="mt-1 text-sm font-bold text-white">Kartrogo — Clean Frontal Pen Sketch</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    The finalised pen version of Kartrogo&rsquo;s upper body — the crowned pointed head, shoulder
                    armour panels with multiple large horn projections, and the crested chest plate. An aggressive,
                    commanding presence even in silhouette.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Colour + final character render */}
          <FadeUp delay={0.1} className="mt-8">
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
              <div className="flex items-center justify-center bg-white p-8 sm:p-16">
                <img
                  src="/case-studies/an-alien-story/cascf.jpg"
                  alt="Kartrogo Coloured"
                  className="max-h-[480px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Colour Concept · Pencil Colour</span>
                <h3 className="mt-1 text-lg font-bold text-white">Kartrogo — Coloured Character Study</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  Kartrogo brought to life in colour pencil. The green reptilian head and neck contrast sharply
                  against the golden-orange armour below. The exposed red musculature of the open jaw and the
                  curling red tongue add visceral energy to the portrait.
                </p>
                {/* Colour swatches */}
                <div className="mt-5 flex flex-wrap gap-4">
                  <div>
                    <p className="text-xs text-white/50 mb-2">Skin Palette</p>
                    <div className="flex gap-2">
                      {["#007046", "#2d4165", "#8a8766"].map((c) => (
                        <div key={c} className="flex flex-col items-center gap-1">
                          <div className="h-8 w-8 rounded-lg border border-white/20" style={{ background: c }} />
                          <span className="text-[10px] text-white/40">{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-white/50 mb-2">Armour Palette</p>
                    <div className="flex gap-2">
                      {["#f3da03", "#b38f00", "#907a01"].map((c) => (
                        <div key={c} className="flex flex-col items-center gap-1">
                          <div className="h-8 w-8 rounded-lg border border-white/20" style={{ background: c }} />
                          <span className="text-[10px] text-white/40">{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 04: The Alien Spaceship ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 04</SectionLabel>
            <h2 className="text-3xl font-bold text-white">The Alien Spaceship — Design Exploration</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              An alien spaceship must not look like anything humanity has ever built. The design process
              began with black silhouette exploration — abstract, organic, angular forms far removed from
              traditional spacecraft — before moving to a rendered final design.
            </p>
          </FadeUp>

          {/* Silhouette explorations */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <FadeUp delay={0.08}>
              <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
                <div className="flex min-h-[260px] items-center justify-center bg-white p-8">
                  <img src="/case-studies/an-alien-story/rtgyy_edited.jpg" alt="Spaceship Silhouette Explorations" className="max-h-[240px] w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="border-t border-white/10 bg-[#0c0c1a] p-5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Stage 01 · Silhouette Exploration</span>
                  <h3 className="mt-1 text-sm font-bold text-white">Four Silhouette Thumbnails</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    Four rough silhouette explorations in black — three paint-filled shapes and one clean line drawing.
                    The goal was to find a form that reads as distinctly alien: jagged, irregular, non-symmetrical.
                    The asymmetric splayed shape (bottom-left) became the chosen direction.
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.12}>
              <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
                <div className="flex min-h-[260px] items-center justify-center bg-white p-8">
                  <img src="/case-studies/an-alien-story/sdfgt_edited.jpg" alt="Spaceship Refined Silhouettes" className="max-h-[240px] w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="border-t border-white/10 bg-[#0c0c1a] p-5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Stage 02 · Refined Silhouettes</span>
                  <h3 className="mt-1 text-sm font-bold text-white">Two Refined Variants with Shadow</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    The chosen direction developed into two refined variants. Ground shadows are introduced to
                    give each design a sense of hovering mass. Surface details begin emerging — engine ports,
                    ridges, panelling — making the form feel mechanical rather than simply abstract.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Final spaceship render */}
          <FadeUp delay={0.1} className="mt-8">
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-all duration-300 hover:border-[var(--accent)]/40">
              <div className="flex items-center justify-center bg-white p-8 sm:p-16">
                <img
                  src="/case-studies/an-alien-story/sXX.jpg"
                  alt="Alien Spaceship Final Render"
                  className="max-h-[460px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Stage 03 · Final Digital Render</span>
                <h3 className="mt-1 text-lg font-bold text-white">The Alien Craft — Final Render</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  The final spaceship rendered in full digital paint. The chosen form is a swept-wing organic shape —
                  all sharp edges and irregular surfaces, rendered in dark gold with a heavily textured, almost
                  biological surface finish. Three glowing orange-red energy ports burn at the centre, suggesting
                  a power source entirely unlike human technology. The final render was used directly in the invasion compositions.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 05: Scene Development ── */}
      <section className="bg-[#0c0c1a] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 05</SectionLabel>
            <h2 className="text-3xl font-bold text-white">Scene Development — Sketches &amp; Studies</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              Before the final compositions, the narrative was worked out through rough storyboard sketches
              and environment studies. Destroyed cityscapes, explosive moments, and the chaos of war were
              explored in ink and pen to find the right visual language for the final pieces.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {[
              {
                src: "/case-studies/an-alien-story/axsda.jpg",
                title: "War Composition — Rough Sketch",
                desc: "A loose compositional sketch for the battle scene — two figures locked in conflict against a destroyed cityscape, with radiating energy lines suggesting impact and scale.",
                delay: 0.05,
                bg: "bg-white",
              },
              {
                src: "/case-studies/an-alien-story/2ede.jpg",
                title: "Alien vs Human — Close Combat",
                desc: "A raw, urgent sketch of an alien attacking a human at close range — jaws lunging, the human recoiling in terror. Hatching and speed lines create visceral energy.",
                delay: 0.1,
                bg: "bg-white",
              },
              {
                src: "/case-studies/an-alien-story/asxc.jpg",
                title: "Burning City — Smoke Study",
                desc: "A pen ink study of a city in flames — buildings crumbling, enormous smoke billows rising above the skyline. This established the background environment for Composition 2.",
                delay: 0.05,
                bg: "bg-white",
              },
              {
                src: "/case-studies/an-alien-story/gbf.jpg",
                title: "Destroyed City — Ink Wash",
                desc: "A post-battle cityscape rendered in ink and wash — cracked roads, collapsed structures, a desolate street. The ink wash technique creates a documentary-like weight.",
                delay: 0.1,
                bg: "bg-white",
              },
            ].map((item) => (
              <FadeUp key={item.title} delay={item.delay}>
                <div className={`group overflow-hidden rounded-2xl border border-white/10 ${item.bg} transition-all duration-300 hover:border-[var(--accent)]/40 h-full flex flex-col`}>
                  <div className="flex flex-1 items-center justify-center p-6" style={{ minHeight: 280 }}>
                    <img src={item.src} alt={item.title} className="max-h-[280px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="border-t border-white/10 bg-[#0c0c1a] p-5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Scene Study</span>
                    <h3 className="mt-1 text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/60">{item.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chapter 06: Final Compositions ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 06</SectionLabel>
            <h2 className="text-3xl font-bold text-white">Final Compositions — The Story Told</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              Four final digital compositions bring the entire project together — assembling all the studied
              characters, the spaceship design, the environments, and the narrative into finished scenes
              that collectively tell the story of the invasion.
            </p>
          </FadeUp>

          <div className="mt-12 flex flex-col gap-10">

            {/* Comp 0: Space background (opening) */}
            <FadeUp delay={0.05}>
              <div className="group overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 hover:border-[var(--accent)]/40">
                <div className="overflow-hidden">
                  <img src="/case-studies/an-alien-story/SS.jpg" alt="Space Composition — Earth and Nebula" className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" style={{ maxHeight: 500 }} />
                </div>
                <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Opening · Digital Composition</span>
                  <h3 className="mt-1 text-xl font-bold text-white">The Approach — Earth at Threat</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
                    The establishing shot: Earth, seen from space, against a fiery orange nebula. An asteroid
                    field surrounds the planet. The ominous golden light of the nebula warns of what is coming —
                    a scene setting the scale and threat before the fleet arrives.
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Comp 1: Fleet approaching */}
            <FadeUp delay={0.05}>
              <div className="group overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 hover:border-[var(--accent)]/40">
                <div className="overflow-hidden">
                  <img src="/case-studies/an-alien-story/processing_1st_comp.jpg" alt="Composition 1 — Alien Fleet Approaching Earth" className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" style={{ maxHeight: 540 }} />
                </div>
                <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Composition 1 · Digital Painting</span>
                  <h3 className="mt-1 text-xl font-bold text-white">The Invasion Begins — Fleet Over Earth</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
                    The alien fleet — five spacecraft in the same golden organic design — descends on Earth
                    through a star field disrupted by an asteroid cloud. The sun rises behind our planet
                    as the invaders arrive, creating a dramatic contrast between Earth&rsquo;s fragile beauty
                    and the angular menace of the fleet bearing down on it.
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Comp 2: Human vs Alien face-off */}
            <FadeUp delay={0.05}>
              <div className="group overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 hover:border-[var(--accent)]/40">
                <div className="overflow-hidden">
                  <img src="/case-studies/an-alien-story/sdwew.jpg" alt="Human vs Alien — Face-Off" className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" style={{ maxHeight: 540 }} />
                </div>
                <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Composition 2 · Digital Painting</span>
                  <h3 className="mt-1 text-xl font-bold text-white">The War — Human vs Alien</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
                    The most intimate and visceral composition: a human soldier in armoured helmet
                    faces an alien creature at point-blank range — both mouths open in defiance and aggression.
                    The alien&rsquo;s extending red tongue bridges the space between them. A murky green battle
                    environment surrounds the confrontation, with more alien forms visible in the fog behind.
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Comp 3: Kartrogo in ruins */}
            <FadeUp delay={0.05}>
              <div className="group overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 hover:border-[var(--accent)]/40">
                <div className="overflow-hidden">
                  <img src="/case-studies/an-alien-story/Processing_3rd_comp.jpg" alt="Composition 3 — Kartrogo Over Ruins" className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" style={{ maxHeight: 540 }} />
                </div>
                <div className="border-t border-white/10 bg-[#0c0c1a] p-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Composition 3 · Digital Painting</span>
                  <h3 className="mt-1 text-xl font-bold text-white">The End — Kartrogo Victorious</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">
                    The final chapter. Kartrogo stands triumphant over a burning, ruined city — his golden armour
                    gleaming against a storm-lit crimson sky cracked by lightning. Fires burn in the destroyed
                    skyscrapers behind him. The warlord&rsquo;s back is to us, arms raised, surveying his conquest.
                    Humanity has fallen. The story ends here.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Reflection ── */}
      <section className="bg-[#0c0c1a] py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeUp>
            <SectionLabel>Reflection</SectionLabel>
            <h2 className="text-3xl font-bold text-white">What I Learnt</h2>
          </FadeUp>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                title: "Research First, Design Second",
                desc: "Studying the Alien franchise through drawing — not just observing — forced a deep understanding of the design logic behind the creature. This research directly informed every original character decision.",
              },
              {
                title: "Silhouette Drives Identity",
                desc: "The spaceship design process confirmed that a strong, readable silhouette is the foundation of any character or vehicle. The abstract black shapes revealed which forms had the most potential before any details were added.",
              },
              {
                title: "Narrative Gives Art Purpose",
                desc: "Organising the artworks around a story — arrival, war, defeat — gave individual pieces meaning they wouldn't have alone. Framing visual work within a narrative transforms a collection into a project.",
              },
              {
                title: "Colour as Character Language",
                desc: "Choosing Kartrogo's green and gold palette wasn't arbitrary — it communicated royalty, danger, and an alien otherness. Colour decisions at the character level must carry through to the scene compositions.",
              },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Navigation ── */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <div className="flex items-center justify-between">
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
              >
                <svg
                  className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7-7-7 7 7 7" />
                </svg>
                All Projects
              </Link>

              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                View Original Portfolio
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}

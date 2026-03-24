"use client";

import Link from "next/link";
import { motion } from "framer-motion";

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

const processSteps = [
  { n: "01", title: "Story", desc: "Team brainstorm to craft a narrative that engages kids and drives meaningful gameplay." },
  { n: "02", title: "Research", desc: "Visual research through moodboards. Inspiration: Little Big Planet's cartoon-meets-real-material aesthetic." },
  { n: "03", title: "Ideation / Level Design", desc: "Close collaboration with game designer to build and conceptualise levels, then sketch them to define look and feel." },
  { n: "04", title: "Art Direction", desc: "Once level and character sketches were approved, guiding the artist to create final environment and character art." },
  { n: "05", title: "Prototype", desc: "Low-fidelity prototype built for team testing and iterative improvement before full art production." },
  { n: "06", title: "Game Design Document", desc: "GDD defines the full game flow, animations, interactions, and voice — continuously updated by Visual Designer & Game Designer." },
  { n: "07", title: "Asset Export", desc: "All art and UI assets prepared in correct sizes and dimensions for developer handoff." },
  { n: "08", title: "Development", desc: "Dev team comes in, with the designer assisting in asset modification as needed." },
  { n: "09", title: "Testing", desc: "Tested by the QA team and a group of children for real-world feedback." },
  { n: "10", title: "Feedback & Changes", desc: "Design revisions made based on test outcomes and stakeholder feedback." },
  { n: "11", title: "1st Version Release", desc: "Limited-level release to gauge public reaction before launching the full version." },
];

const levels = [
  {
    n: "Level 1",
    title: "Into the Dungeon",
    desc: "After digging and not finding his bath items, Boris falls into the Mole family dungeon. Intro to family via picture frames.",
    solution: "Place the LED figurine on the broken light to replace it.",
    figurine: "LED",
  },
  {
    n: "Level 2",
    title: "Fixing Wires",
    desc: "Wires in the dungeon are broken and blocking Boris's path forward.",
    solution: "Use the wire figurine to connect the open ends of the wire.",
    figurine: "Wire / Pen",
  },
  {
    n: "Level 3",
    title: "Bats Encounter",
    desc: "Boris faces a bat-filled corridor that needs illuminating to proceed safely.",
    solution: "Place the LED figurine to light up the environment.",
    figurine: "LED",
  },
  {
    n: "Level 4",
    title: "Lifting Platform",
    desc: "A platform blocks Boris. The circuit needs to be completed correctly — including a secondary screen interaction.",
    solution: "Connect the correct colored wires to power the platform.",
    figurine: "Battery + Resistor",
  },
  {
    n: "Level 5",
    title: "Light the Exit",
    desc: "Boris is near the exit but the path is dark. This is the final puzzle before freedom — also involves the secondary screen.",
    solution: "Connect the correct wire and place the LED figurine to light the exit path.",
    figurine: "LED + Wire",
  },
];

const components = [
  { name: "LED", states: ["Not connected", "Light On", "Light Off", "Broken"] },
  { name: "Multimeter", states: ["Not connected", "Connected", "Broken"] },
  { name: "LDR", states: ["Not connected", "Connected", "Broken"] },
  { name: "Resistor", states: ["Not connected", "Connected", "Broken"] },
  { name: "Battery", states: ["Not connected", "Connected", "Broken"] },
  { name: "Solar Panel", states: ["Not connected", "Connected", "Broken"] },
  { name: "Speaker", states: ["Not connected", "Connected (Rock)", "Connected (Dance)", "Connected (Relax)"] },
  { name: "Motor", states: ["Not connected", "Connected", "Broken"] },
  { name: "Switch", states: ["Not connected", "Connected On", "Connected Off", "Broken"] },
];

const uiFeatures = [
  {
    title: "Bubble Bath Buttons",
    desc: "Button design inspired by the bath theme — a bubble concept that reinforces the game's identity and feels tactile to kids.",
  },
  {
    title: "Value Selection",
    desc: "Figurines like Battery, Resistor, or Multimeter have associated values. A pop-up UI allows players to select the correct value by dragging the figurine left to right.",
  },
  {
    title: "Switch Selection",
    desc: "The Switch figurine has two options: On & Off. The orientation was changed to vertical for clearer affordance.",
  },
  {
    title: "Music Selection",
    desc: "The Speaker figurine offers 3 music types — Rock (loud, startling), Dance (sweet, enticing), Relax (calm, soothing) — each with different gameplay effects.",
  },
  {
    title: "Electricity Flow Feedback",
    desc: "Once a circuit is activated, the flow of electricity is shown visually so the player can clearly identify the system is working.",
  },
  {
    title: "Breadboard View",
    desc: "Introduced for harder levels — an interface where players can build, rearrange, and fix complete circuits.",
  },
  {
    title: "Level Map",
    desc: "A level map helps the player navigate through cleared and current levels, showing normal state, current state, and locked states.",
  },
  {
    title: "Figurine Base Detection",
    desc: "When a figurine is placed on screen, it is detected and a UI appears underneath helping the player position it correctly. Visual feedback confirms correct or wrong placement.",
  },
];

export default function BathBabyBorisPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ── Hero ── */}
      <div
        className="relative flex min-h-[65vh] items-end overflow-hidden pt-16"
        style={{ background: "#000000" }}
      >
        {/* Dungeon/game SVG pattern */}
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="bbb-pattern"
              x="0"
              y="0"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              {/* Circuit path */}
              <polyline
                points="10,30 30,30 30,10 60,10 60,30 80,30 80,50 100,50"
                stroke="white"
                fill="none"
                strokeWidth="1.5"
              />
              {/* Component box (resistor) */}
              <rect x="37" y="24" width="16" height="12" rx="1" stroke="white" fill="none" strokeWidth="1" />
              {/* LED symbol */}
              <polygon points="62,54 72,60 62,66" stroke="white" fill="none" strokeWidth="1" />
              <line x1="72" y1="54" x2="72" y2="66" stroke="white" strokeWidth="1" />
              <line x1="72" y1="60" x2="82" y2="60" stroke="white" strokeWidth="0.8" />
              {/* Battery symbol */}
              <line x1="10" y1="70" x2="20" y2="70" stroke="white" strokeWidth="1.5" />
              <line x1="12" y1="65" x2="12" y2="75" stroke="white" strokeWidth="1" />
              <line x1="18" y1="67" x2="18" y2="73" stroke="white" strokeWidth="1" />
              <line x1="20" y1="70" x2="30" y2="70" stroke="white" strokeWidth="1.5" />
              {/* Paw prints */}
              <circle cx="95" cy="20" r="3" fill="white" fillOpacity="0.5" />
              <circle cx="103" cy="15" r="2" fill="white" fillOpacity="0.5" />
              <circle cx="103" cy="25" r="2" fill="white" fillOpacity="0.5" />
              <circle cx="110" cy="20" r="3" fill="white" fillOpacity="0.5" />
              {/* Switch */}
              <circle cx="50" cy="90" r="5" stroke="white" fill="none" strokeWidth="1" />
              <line x1="50" y1="85" x2="50" y2="78" stroke="white" strokeWidth="1" />
              <line x1="45" y1="90" x2="38" y2="90" stroke="white" strokeWidth="1" />
              <line x1="55" y1="90" x2="62" y2="90" stroke="white" strokeWidth="1" />
              {/* Grid border */}
              <line x1="0" y1="119" x2="120" y2="119" stroke="white" strokeWidth="0.4" />
              <line x1="119" y1="0" x2="119" y2="120" stroke="white" strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bbb-pattern)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />

        {/* Hero image */}
        <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden opacity-30 lg:opacity-40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/thumbnails/bath-baby-boris.jpg"
            alt="Bath Baby Boris"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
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
              Game Design · AR · Educational
            </span>
            <h1 className="font-[family-name:var(--font-instrument-serif)] text-5xl font-normal text-[var(--foreground)] md:text-7xl">
              Bath Baby Boris
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
              An AR educational game teaching the basics of electronics to children
              aged 4–10. Built for PlayShifu&apos;s Tacto platform, using physical
              figurines to solve circuit puzzles across a story-driven dungeon adventure.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Project Details ── */}
      <div className="border-b border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-4">
            {[
              { label: "Company", value: "PlayShifu" },
              { label: "My Role", value: "Visual Designer" },
              { label: "Platform", value: "Tacto (Physical + Digital)" },
              { label: "Target Audience", value: "Children aged 4–10" },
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

      {/* ── What is Tacto? ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-start">
          <FadeUp>
            <SectionLabel>The Platform</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              What is Tacto?
            </h2>
            <p className="mt-6 leading-relaxed text-[var(--muted)]">
              Tacto games are a series of games from PlayShifu, played by placing
              (tapping or dragging) physical components on a screen to interact with
              a game world. The physical-digital blend makes gameplay tactile,
              intuitive, and deeply engaging for young children.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              <strong className="text-[var(--foreground)]">Tacto Electronic Game (TEG)</strong> uses
              physical figurines that represent real electronic components — LED, Battery,
              Resistor, Switch, and more — to interact with the game. The aim: teach
              children the basics of electronics in a fun, gamified way.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <SectionLabel>The Goal</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              The Aim
            </h2>
            <p className="mt-6 leading-relaxed text-[var(--muted)]">
              Design an AR educational game aimed at teaching the basics of
              electronics for kids from 4 to 10 years of age — through an engaging,
              story-driven adventure that makes circuit concepts feel natural and fun.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                { icon: "⚡", label: "Teach electronics through play" },
                { icon: "🎮", label: "Story-driven level design" },
                { icon: "🧩", label: "Physical figurine interaction" },
                { icon: "🎨", label: "Age-appropriate visual design" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm leading-snug text-[var(--muted)]">{item.label}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── The Story ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Narrative</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Boris&apos; Annual Bath Day
            </h2>
          </FadeUp>

          <div className="grid gap-8 lg:grid-cols-3">
            <FadeUp className="lg:col-span-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
                <p className="text-lg leading-relaxed text-[var(--foreground)]">
                  Boris is a stray dog who lives in an alley. It&apos;s his annual bath day,
                  and he is very excited. He has been collecting bath products throughout
                  the year for this one day — but just as he&apos;s about to bathe, he finds
                  that all his bath products have gone missing.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
                  Boris begins to dig the area where he&apos;d left his products, and falls
                  through a tunnel that takes him to the mole underground dungeon home.
                  Players must help Boris navigate the dungeon by placing electronic
                  figurines to solve puzzles and reclaim his bath products.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="mb-2 font-semibold text-[var(--foreground)]">The Villains</h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    The moles are smug and fancy — they built their lair by stealing
                    things from above ground. Their dungeon is decorated with fancy
                    clothing, picture frames, coins, mugs, and random fancy items.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="mb-2 font-semibold text-[var(--foreground)]">Visual Inspiration</h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    <strong className="text-[var(--foreground)]">Little Big Planet</strong> —
                    a mixture of cartoon style with real-life material. Colors were
                    brightened from LBP&apos;s darker palette to be more appealing and
                    legible for young eyes.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Design Process ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>How We Built It</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Design Process
          </h2>
        </FadeUp>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-white/10 hidden sm:block" />

          <div className="space-y-6">
            {processSteps.map((step, i) => (
              <FadeUp key={step.n} delay={i * 0.04}>
                <div className="flex gap-6">
                  <div className="relative flex-shrink-0 hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 text-xs font-bold text-[var(--accent)]">
                    {i + 1}
                  </div>
                  <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)] sm:hidden">
                        {step.n}
                      </span>
                      <h3 className="font-semibold text-[var(--foreground)]">{step.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">{step.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Level Design ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Gameplay</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Level Design
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              Each level was sketched collaboratively with the game designer, then
              refined into a solution that maps a real electronics concept to a
              gameplay mechanic.
            </p>
          </FadeUp>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {levels.map((level, i) => (
              <FadeUp key={level.n} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full flex flex-col">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                      {level.n}
                    </span>
                    <span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                      {level.figurine}
                    </span>
                  </div>
                  <h3 className="mb-2 font-semibold text-[var(--foreground)]">{level.title}</h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-[var(--muted)]">{level.desc}</p>
                  <div className="rounded-xl bg-[var(--accent)]/5 border border-[var(--accent)]/20 px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-1">Solution</p>
                    <p className="text-sm text-[var(--foreground)]">{level.solution}</p>
                  </div>
                </div>
              </FadeUp>
            ))}

            {/* Boss level teaser */}
            <FadeUp delay={0.4}>
              <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-6 h-full flex flex-col items-center justify-center text-center">
                <span className="mb-2 text-3xl">⚡</span>
                <h3 className="font-semibold text-[var(--foreground)]">Boss Levels 6–9</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Before the boss level, a picture frame of the boss character appears to reveal
                  their identity. Players must use multi-figurine solutions and the breadboard view.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Electronic Components ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>The Figurines</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Electronic Components
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Each physical figurine maps to a real electronic component. Every component
            was designed with multiple states — defining clear visual feedback for each
            interaction outcome.
          </p>
        </FadeUp>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {components.map((comp, i) => (
            <FadeUp key={comp.name} delay={i * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 h-full">
                <h3 className="mb-3 font-semibold text-[var(--foreground)]">{comp.name}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {comp.states.map((state) => (
                    <span
                      key={state}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-[var(--muted)]"
                    >
                      {state}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-8">
          <div className="rounded-2xl border border-white/10 bg-[var(--accent)]/5 p-6">
            <h3 className="mb-2 font-semibold text-[var(--foreground)]">How the Figurine Base Works</h3>
            <p className="leading-relaxed text-[var(--muted)]">
              When a figurine is placed on the screen, it is detected and a UI appears
              underneath, helping the player position it correctly. Visual feedback
              immediately confirms correct or wrong placement — keeping the experience
              intuitive for young players with no prior electronics knowledge.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* ── UI Design ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Interface Design</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              UI Design
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              Every UI element was designed to be legible, fun, and age-appropriate —
              grounded in the bubble bath theme that ties back to Boris&apos;s story.
            </p>
          </FadeUp>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {uiFeatures.map((feature, i) => (
              <FadeUp key={feature.title} delay={i * 0.06}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 h-full">
                  <h3 className="mb-2 font-semibold text-[var(--foreground)]">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">{feature.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Learnings ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Reflection</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Key Learnings
          </h2>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Design for the audience, not yourself",
              desc: "Designing for children requires bright, appealing colours, immediate visual feedback, and an engaging narrative. Every decision had to pass the \"would a 6-year-old understand this?\" test.",
            },
            {
              title: "Story drives engagement",
              desc: "The story was the foundation. Before any level was designed, the team spent time crafting a narrative children could connect with — Boris's bath day became the emotional hook that made the puzzles feel meaningful.",
            },
            {
              title: "Cross-functional collaboration is essential",
              desc: "This project required tight collaboration between visual design, game design, art, development, QA, and even a storyteller. Clear communication and the Game Design Document kept everyone aligned throughout.",
            },
          ].map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                <h3 className="mb-3 font-semibold text-[var(--foreground)]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{item.desc}</p>
              </div>
            </FadeUp>
          ))}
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
            href="/work/cg-mobile-app"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Next Project →
          </Link>
        </div>
      </div>
    </div>
  );
}

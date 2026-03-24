"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const TEAL = "#4ECDC4";
const TEAL_DARK = "#2bb5ab";
const RED = "#EF5350";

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
    <span
      className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em]"
      style={{ color: TEAL }}
    >
      {children}
    </span>
  );
}

const primaryPrinciples = [
  { label: "Acting", icon: "🎭", desc: "Children as explorers — playing a role in their own adventure" },
  { label: "Tech + Old", icon: "📱", desc: "Digital tools combined with traditional drawing and tracing methods" },
  { label: "Hero", icon: "⭐", desc: "A friendly guide character who leads the child through the journey" },
  { label: "Drawing", icon: "✏️", desc: "Tracing letters with a finger to practise writing and memory" },
  { label: "Image", icon: "🖼️", desc: "Associating each letter with a vivid, real-world object image" },
  { label: "Moving", icon: "🏃", desc: "Getting the child to move around and discover objects in the real world" },
  { label: "Repetition", icon: "🔄", desc: "Revisiting letters through 5 different modes — voice, drawing, image, hunting, song" },
  { label: "Voice", icon: "🎤", desc: "Speech recognition gives the child feedback on pronunciation" },
  { label: "Music", icon: "🎵", desc: "The Alphabet Song opens each session — a proven memory aid" },
];

const secondaryPrinciples = [
  { label: "Collaboration", icon: "🤝", desc: "Group exercises where children solve spelling challenges together" },
  { label: "Senses", icon: "🧠", desc: "Engaging multiple senses: sight, touch, sound and movement" },
  { label: "Story-telling", icon: "📖", desc: "Exaggerated gestures and expressions to make concepts memorable" },
  { label: "Reward", icon: "🏆", desc: "Achievement gallery that motivates continued learning" },
];

const existingGames = [
  {
    name: "Osmo ABCs",
    desc: "Shape-based letter building using physical pieces. Children build letters by assembling random pieces and the app recognises the shape.",
    takeaway: "Physical interaction enhances engagement",
  },
  {
    name: "Spelling Game",
    desc: "A free and simple spelling game that teaches children to recognise words in English using colourful pictures of everyday objects.",
    takeaway: "Visual association aids word retention",
  },
  {
    name: "Letter Dance Party",
    desc: "Letter recognition game where children dance with Sesame Street characters, turning learning into a playful movement activity.",
    takeaway: "Movement breaks boredom and aids memory",
  },
];

const learnModeFlow = [
  {
    step: "01",
    title: "Choose a mode",
    desc: "The home screen greets children with two options — Learn Mode (structured) or Explore Mode (free-form AR adventure).",
    screen: "screen-home.png",
  },
  {
    step: "02",
    title: "Pick your friend",
    desc: "Children choose their guide companion — Rossy (female) or Jack (male). The chosen character becomes their voice and support throughout.",
    screen: "screen-characters.png",
  },
  {
    step: "03",
    title: "The Alphabet Song",
    desc: "Before diving in, the chosen character sings the Alphabet Song with floating letters. Research shows jingles are one of the most effective memory aids.",
    screen: "screen-song.png",
  },
  {
    step: "04",
    title: "Select a letter",
    desc: "A colourful alphabet grid shows unlocked and locked letters. Children progress sequentially, earning access to new letters as they complete each one.",
    screen: "screen-letter-grid.png",
  },
  {
    step: "05",
    title: "Learn and trace",
    desc: "When a letter is discovered — e.g. A for Apple — the character shows the object, pronounces the letter, then asks the child to trace the letter shape on screen.",
    screen: "screen-letter-learn.png",
  },
];

const exploreModeFlow = [
  {
    step: "01",
    title: "Navigate to a hidden object",
    desc: "The camera opens in the real world. Arrows guide the child to walk towards a hidden object — in their home, garden, or classroom.",
    screen: "screen-explore-outdoor.jpg",
  },
  {
    step: "02",
    title: "Discover and interact",
    desc: "When the child reaches the location, highlighted objects appear on screen. Tapping any object reveals its name, letter, and a tracing exercise.",
    screen: "screen-explore-indoor.png",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#030303] text-white">

      {/* ─── Hero ─── */}
      <section className="relative flex min-h-screen flex-col items-start justify-end overflow-hidden">
        {/* Colorful playful SVG background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d1b2a] via-[#0a1628] to-[#030303]" />
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="absolute inset-0 h-full w-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="abcPattern" width="120" height="120" patternUnits="userSpaceOnUse">
                <text x="10" y="40" fontSize="28" fontWeight="bold" fill={TEAL} opacity="0.9">A</text>
                <text x="50" y="80" fontSize="22" fontWeight="bold" fill={RED} opacity="0.9">B</text>
                <text x="85" y="30" fontSize="26" fontWeight="bold" fill="#FFB800" opacity="0.9">C</text>
                <text x="70" y="110" fontSize="20" fontWeight="bold" fill="#7B2D8B" opacity="0.9">D</text>
                <circle cx="100" cy="60" r="4" fill={TEAL} opacity="0.6" />
                <circle cx="30" cy="100" r="3" fill={RED} opacity="0.6" />
                <circle cx="55" cy="15" r="5" fill="#FFB800" opacity="0.6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#abcPattern)" />
          </svg>
        </div>

        {/* Jack character — top right */}
        <div className="absolute right-0 top-0 h-full w-1/2 pointer-events-none flex items-end justify-end pr-8 pb-8 md:pr-16">
          <img
            src="/case-studies/letterhunt/character-jack-hero.png"
            alt="Jack character"
            className="h-[70vh] max-h-[600px] w-auto object-contain opacity-70"
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full px-6 pb-16 md:px-16 lg:px-24">
          <FadeUp>
            <img
              src="/case-studies/letterhunt/logo.png"
              alt="Letter Hunt logo"
              className="mb-6 h-20 w-auto md:h-28"
            />
            <div className="flex flex-wrap gap-2 mb-6">
              {["Game Design", "UX Design", "Children's App", "AR", "Interaction Design"].map((tag) => (
                <span key={tag} className="rounded-full border px-3 py-1 text-xs font-medium" style={{ borderColor: `${TEAL}50`, backgroundColor: `${TEAL}15`, color: TEAL }}>
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
              A fun way to<br />
              <span style={{ color: TEAL }}>learn to spell</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-white/60 md:text-xl">
              Letterhunt turns the repetitive chore of spelling practice into an interactive adventure — for children aged 4 to 6.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap gap-6 border-t border-white/10 pt-8">
              {[
                { label: "Type", value: "Children's Learning Game" },
                { label: "Age Group", value: "4 to 6 years" },
                { label: "Platform", value: "Tablet / Mobile" },
                { label: "Modes", value: "Learn + Explore (AR)" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs uppercase tracking-widest text-white/40">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── The Brief ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <FadeUp>
              <SectionLabel>The Assignment</SectionLabel>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">Design a spelling learning game for 4–6 year olds</h2>
              <p className="text-base leading-relaxed text-white/60">
                Spelling at early childhood is typically taught through repetitive drills — writing letters over and over, flashcards, and rote memorisation. While effective to a degree, this approach is boring and disengaging for most young children.
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/60">
                The challenge: design a game that makes spelling feel like an <strong className="text-white">adventure</strong> — not a chore. Something that uses modern technology while preserving the proven benefits of traditional methods.
              </p>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="rounded-2xl border border-teal-500/20 bg-teal-500/5 p-8">
                <p className="text-4xl font-black leading-tight" style={{ color: TEAL }}>"</p>
                <p className="text-lg font-medium leading-relaxed text-white/80">
                  The aim of Letterhunt is to make the learning process of spelling be exciting and adventurous — from the normal and boring repetition exercise involved in learning spelling.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <img
                    src="/case-studies/letterhunt/character-jack.png"
                    alt="Jack"
                    className="h-12 w-12 object-contain"
                  />
                  <p className="text-sm text-white/40">— Design Brief</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ─── Research ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Research</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Understanding how children aged 4–6 think, play, and learn</h2>
            <p className="mb-12 max-w-2xl text-base text-white/60 md:text-lg">
              Research focused on three questions: how children in this age group think and behave, what entertains them, and which spelling learning methods are most effective.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-12">
            {[
              {
                q: "How do children 4–6 think?",
                points: ["Highly imaginative — love make-believe play", "Learn best through movement and physical activity", "Driven by emotional expression and social interaction", "Developing awareness of sounds, letters, and word structure"],
                color: TEAL,
              },
              {
                q: "What entertains them?",
                points: ["Acting as superheroes or characters", "Sorting, building and exploring their space", "Colourful visuals and mixing things together", "Making noise, music, and dancing"],
                color: RED,
              },
              {
                q: "How do they learn to spell?",
                points: ["Pre-communicative → Semiphonetic → Phonetic → Transitional", "Spelling memory depends on awareness of speech sounds", "Visual memory alone is not enough — phoneme awareness is key", "Repetition in multiple formats deeply reinforces retention"],
                color: "#FFB800",
              },
            ].map(({ q, points, color }) => (
              <FadeUp key={q} delay={0.05}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="mb-4 text-sm font-bold" style={{ color }}>{q}</p>
                  <ul className="space-y-2">
                    {points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-white/60">
                        <span style={{ color }} className="mt-0.5 shrink-0">▸</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Existing games */}
          <FadeUp delay={0.1}>
            <h3 className="mb-6 text-xl font-bold">Competitive analysis — existing spelling games</h3>
          </FadeUp>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-10">
            {existingGames.map(({ name, desc, takeaway }, i) => (
              <FadeUp key={name} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="mb-2 font-bold text-white">{name}</p>
                  <p className="mb-4 text-sm leading-relaxed text-white/50">{desc}</p>
                  <div className="rounded-lg border border-teal-500/30 bg-teal-500/10 px-3 py-2 text-xs font-semibold" style={{ color: TEAL }}>
                    ↳ {takeaway}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.1}>
            <div className="overflow-hidden rounded-2xl bg-white p-6 md:p-8">
              <img
                src="/case-studies/letterhunt/reference-game.png"
                alt="Reference spelling app icon"
                className="mx-auto h-24 w-auto object-contain"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── 9 Design Principles ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Design Principles</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">9 ingredients for an engaging spelling game</h2>
            <p className="mb-4 max-w-2xl text-base text-white/60 md:text-lg">
              Synthesising research into a prioritised set of design principles. A good spelling game doesn't need all of them — but should aim for at least 70%.
            </p>
          </FadeUp>

          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {primaryPrinciples.map(({ label, icon, desc }, i) => (
              <FadeUp key={label} delay={i * 0.05}>
                <div className="flex gap-4 rounded-2xl border border-teal-500/20 bg-teal-500/5 p-5 h-full">
                  <span className="shrink-0 text-2xl">{icon}</span>
                  <div>
                    <p className="mb-1 font-bold" style={{ color: TEAL }}>{label}</p>
                    <p className="text-xs leading-relaxed text-white/50">{desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Primary principles diagram */}
          <FadeUp delay={0.1} className="mb-8">
            <div className="overflow-hidden rounded-2xl bg-white p-6 md:p-10">
              <img
                src="/case-studies/letterhunt/principles-primary.png"
                alt="9 primary design principles"
                className="w-full object-contain max-h-[300px]"
              />
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h3 className="mb-4 text-lg font-bold text-white/70">Secondary principles (supporting)</h3>
          </FadeUp>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mb-8">
            {secondaryPrinciples.map(({ label, icon, desc }, i) => (
              <FadeUp key={label} delay={i * 0.05}>
                <div className="flex flex-col gap-2 rounded-2xl border border-red-500/20 bg-red-500/5 p-5 h-full">
                  <span className="text-2xl">{icon}</span>
                  <p className="font-bold text-red-300 text-sm">{label}</p>
                  <p className="text-xs leading-relaxed text-white/50">{desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.1}>
            <div className="overflow-hidden rounded-2xl bg-white p-6 md:p-10">
              <img
                src="/case-studies/letterhunt/principles-secondary.png"
                alt="Secondary design principles"
                className="mx-auto w-40 object-contain"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── The Two Characters ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Characters</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Meet the guides</h2>
            <p className="mb-12 max-w-2xl text-base text-white/60 md:text-lg">
              Research showed children respond strongly to a guiding hero character. Letterhunt offers two — giving children agency in choosing their companion from the start.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <FadeUp delay={0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
                <div className="mx-auto mb-4 flex h-40 w-40 items-center justify-center">
                  <img src="/case-studies/letterhunt/character-jack.png" alt="Jack" className="h-full w-auto object-contain" />
                </div>
                <h3 className="mb-2 text-xl font-bold" style={{ color: RED }}>Jack</h3>
                <p className="text-sm text-white/50">The energetic male explorer — with a fiery red streak and an adventurous spirit. Jack guides children through discover missions and letter hunts with enthusiasm.</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
                <div className="mx-auto mb-4 flex h-40 w-40 items-center justify-center">
                  <img src="/case-studies/letterhunt/character-rossy.png" alt="Rossy" className="h-full w-auto object-contain" />
                </div>
                <h3 className="mb-2 text-xl font-bold" style={{ color: "#7B2D8B" }}>Rossy</h3>
                <p className="text-sm text-white/50">The friendly female companion — with a playful purple hair. Rossy is warm and encouraging, cheering children on as they learn each new letter and word.</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
                <div className="mx-auto mb-4 flex h-40 w-40 items-center justify-center">
                  <img src="/case-studies/letterhunt/character-explorer-large.png" alt="Explorer character" className="h-full w-auto object-contain" />
                </div>
                <h3 className="mb-2 text-xl font-bold" style={{ color: "#FFB800" }}>The Explorer</h3>
                <p className="text-sm text-white/50">A secondary companion for Explore Mode — with a curious magnifying glass. This character helps children spot hidden objects in the real world through AR.</p>
              </div>
            </FadeUp>
          </div>

          {/* Character selection screen */}
          <FadeUp delay={0.2} className="mt-10">
            <div className="overflow-hidden rounded-2xl bg-white p-4">
              <img
                src="/case-studies/letterhunt/screen-characters.png"
                alt="Character selection screen — Choose a friend to learn"
                className="w-full object-contain max-h-[480px]"
              />
            </div>
            <p className="mt-3 text-center text-xs text-white/40">Character selection — "Choose a friend to learn"</p>
          </FadeUp>
        </div>
      </section>

      {/* ─── Learn Mode Flow ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Learn Mode</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Structured letter learning — step by step</h2>
            <p className="mb-16 max-w-2xl text-base text-white/60 md:text-lg">
              Learn Mode takes children through a structured journey — from character selection to singing the Alphabet Song, choosing a letter, and tracing it while discovering the word it stands for.
            </p>
          </FadeUp>

          <div className="space-y-16">
            {learnModeFlow.map(({ step, title, desc, screen }, i) => (
              <FadeUp key={step} delay={0.05}>
                <div className={`flex flex-col gap-8 md:flex-row md:items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  <div className="md:w-2/5">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="text-3xl font-black" style={{ color: `${TEAL}40` }}>{step}</span>
                      <h3 className="text-xl font-bold text-white">{title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-white/60">{desc}</p>
                  </div>
                  <div className="md:w-3/5">
                    <div className="overflow-hidden rounded-2xl bg-white p-4">
                      <img
                        src={`/case-studies/letterhunt/${screen}`}
                        alt={title}
                        className="w-full object-contain max-h-[380px]"
                      />
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Explore Mode Flow ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Explore Mode</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Learning through the real world — augmented reality</h2>
            <p className="mb-16 max-w-2xl text-base text-white/60 md:text-lg">
              Explore Mode is the AR adventure. The app opens the camera and guides children through their real environment — home, garden, or classroom — to find hidden objects and learn the letters they represent.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 mb-12">
            {exploreModeFlow.map(({ step, title, desc, screen }) => (
              <FadeUp key={step} delay={0.05}>
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="text-3xl font-black" style={{ color: `${RED}40` }}>{step}</span>
                    <h3 className="text-lg font-bold text-white">{title}</h3>
                  </div>
                  <p className="mb-5 text-sm leading-relaxed text-white/60">{desc}</p>
                  <div className="overflow-hidden rounded-2xl bg-white p-4">
                    <img
                      src={`/case-studies/letterhunt/${screen}`}
                      alt={title}
                      className="w-full object-contain max-h-[360px]"
                    />
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Explorer character callout */}
          <FadeUp delay={0.15}>
            <div className="flex flex-col items-center gap-8 rounded-2xl border border-red-500/20 bg-red-500/[0.05] p-8 md:flex-row md:p-12">
              <img
                src="/case-studies/letterhunt/character-explorer-large.png"
                alt="Explorer character with magnifying glass"
                className="h-36 w-auto object-contain shrink-0"
              />
              <div>
                <h3 className="mb-2 text-xl font-bold" style={{ color: RED }}>The Explore Mode Difference</h3>
                <p className="text-sm leading-relaxed text-white/60">
                  While Learn Mode teaches letters in a structured environment, Explore Mode gets children <strong className="text-white">moving through their actual surroundings</strong>. The app uses the camera to highlight real objects, then teaches the child the letter that object starts with. This combines the proven benefits of <em>image association</em>, <em>physical movement</em>, and <em>real-world context</em> — three of the nine design principles — in a single interaction.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── Full App Gallery ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>App Gallery</SectionLabel>
            <h2 className="mb-12 text-3xl font-bold md:text-4xl">All screens at a glance</h2>
          </FadeUp>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { src: "screen-home.png", label: "Home — Choose a mode" },
              { src: "screen-characters.png", label: "Character Selection" },
              { src: "screen-song.png", label: "Alphabet Song" },
              { src: "screen-letter-grid-tutorial.png", label: "Letter Grid — Tutorial" },
              { src: "screen-letter-grid.png", label: "Letter Grid — Select" },
              { src: "screen-letter-learn.png", label: "Learn — Trace the letter" },
              { src: "screen-explore-outdoor.jpg", label: "Explore — Navigate outdoors" },
              { src: "screen-explore-indoor.png", label: "Explore — Discover objects" },
            ].map(({ src, label }, i) => (
              <FadeUp key={src} delay={i * 0.04}>
                <div className="group overflow-hidden rounded-2xl bg-white p-3">
                  <img
                    src={`/case-studies/letterhunt/${src}`}
                    alt={label}
                    className="w-full object-contain max-h-[260px] transition-transform duration-500 group-hover:scale-105"
                  />
                  <p className="mt-2 text-center text-xs font-medium text-black/50">{label}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Reflection ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Reflection</SectionLabel>
            <h2 className="mb-10 text-3xl font-bold md:text-4xl">Key design learnings</h2>
          </FadeUp>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                num: "01",
                title: "Children's UX demands extreme clarity",
                body: "Every tap, button, and interaction must be immediately obvious. With an audience that can't yet read well, visual affordance, character voice cues, and bold colour coding carry the entire navigation load.",
              },
              {
                num: "02",
                title: "The best learning disguises itself as play",
                body: "The most effective moments in Letterhunt — the Alphabet Song, the AR hunt, the tracing — don't feel like learning at all. The moment learning feels like work, a 5-year-old disengages. Design the adventure first; the education follows.",
              },
              {
                num: "03",
                title: "Repetition in variety is the key",
                body: "Spelling memory isn't built by doing the same thing five times. It's built by experiencing the same concept through five different sensory channels — sound, image, touch, movement, and story. Letterhunt was designed with this at its core.",
              },
              {
                num: "04",
                title: "Character design is UX design",
                body: "Rossy and Jack aren't just mascots — they are the primary UI. They speak instructions, react to correct and incorrect inputs, sing, guide navigation, and act as the emotional anchor of the experience. Designing their character was as important as designing any screen.",
              },
            ].map(({ num, title, body }) => (
              <FadeUp key={num} delay={0.05}>
                <div className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="mt-0.5 shrink-0 text-2xl font-black" style={{ color: `${TEAL}40` }}>{num}</span>
                  <div>
                    <h3 className="mb-2 font-bold text-white">{title}</h3>
                    <p className="text-sm leading-relaxed text-white/50">{body}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Back nav ─── */}
      <div className="px-6 py-16 text-center md:px-16 lg:px-24">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-white"
          style={{ color: TEAL }}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7-7-7 7 7 7" />
          </svg>
          Back to Work
        </Link>
      </div>
    </main>
  );
}

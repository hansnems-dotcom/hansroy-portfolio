"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BEHANCE_URL = "https://www.behance.net/gallery/87313951/Mystical-locations-in-india";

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

const mysticalCategories = [
  {
    icon: "🧙",
    name: "Supernatural Entities",
    color: "border-[#a855f7]/40 bg-[#a855f7]/10",
    accent: "text-[#a855f7]",
    desc: "Legends of witches, sorcerers, and mystical beings tied to India's ancient folklore and rural traditions. States known for tantra, black magic, and sacred occult practices.",
    examples: ["Rajasthan — The cursed village of Kuldhara", "West Bengal — Tantric traditions of Kalighat", "Assam — Ancient sorcery beliefs"],
  },
  {
    icon: "👻",
    name: "Haunted Places & Spirits",
    color: "border-[#f97316]/40 bg-[#f97316]/10",
    accent: "text-[#f97316]",
    desc: "Documented hauntings, ghost sightings, and paranormal activity at historical forts, abandoned villages, and ancient ruins across India.",
    examples: ["Bhangarh Fort, Rajasthan — Most haunted fort in India", "Dumas Beach, Gujarat — Strange whispers at night", "Ramoji Film City, Hyderabad — Unexplained occurrences"],
  },
  {
    icon: "👽",
    name: "UFO & Unexplained Phenomena",
    color: "border-[#22d3ee]/40 bg-[#22d3ee]/10",
    accent: "text-[#22d3ee]",
    desc: "Theories and documented sightings of unidentified flying objects, extraterrestrial encounters, and scientifically unexplained events across different Indian states.",
    examples: ["Kongka La Pass, Ladakh — UFO hotspot", "Jodhpur Sonic Boom — Unexplained loud bang", "Hanging Pillar of Lepakshi, Andhra Pradesh"],
  },
  {
    icon: "🌊",
    name: "Natural Mysteries",
    color: "border-[#4ade80]/40 bg-[#4ade80]/10",
    accent: "text-[#4ade80]",
    desc: "Geological and natural anomalies that defy conventional scientific explanation — magnetic hills, floating stones, and sacred rivers with healing properties.",
    examples: ["Magnetic Hill, Leh — Cars roll uphill", "Floating stones of Ram Setu", "Lonar Crater Lake, Maharashtra"],
  },
];

const processSteps = [
  {
    n: "01",
    title: "Research & Content Mapping",
    desc: "Gathering data on mystical stories, paranormal theories, and folklore tied to specific states across India. Each location was categorised by the type of mystical event.",
  },
  {
    n: "02",
    title: "Concept & Information Architecture",
    desc: "Designing the interaction model — an interactive India map as the primary navigation. Users explore stories by clicking on states, with a side panel revealing categorised content.",
  },
  {
    n: "03",
    title: "Visual Identity & Illustration",
    desc: "Creating the signature dark aesthetic: deep black backgrounds, white line-art illustration of the mystical figure, and neon-accented icons for each paranormal category.",
  },
  {
    n: "04",
    title: "Icon & Category Design",
    desc: "Designing a custom icon set in a consistent neon line-art style — witch hat, ghost, alien, and more — representing each category of mystical occurrence.",
  },
  {
    n: "05",
    title: "Data Visualisation Layout",
    desc: "Building the interactive map in Adobe XD. The India map shows all states with click/hover interactions, a geometric constellation diagram for navigation, and state-by-state story panels.",
  },
  {
    n: "06",
    title: "Animation & Motion",
    desc: "Using After Effects to animate transitions, hover effects, and the atmospheric glowing elements — bringing the supernatural feel to life through subtle motion design.",
  },
];

const states = [
  { name: "Rajasthan", mystery: "Bhangarh Fort, Kuldhara Ghost Village" },
  { name: "Gujarat", mystery: "Dumas Beach hauntings" },
  { name: "Maharashtra", mystery: "Lonar Crater, Shaniwar Wada" },
  { name: "Ladakh", mystery: "Kongka La UFO sightings, Magnetic Hill" },
  { name: "West Bengal", mystery: "Tantric rituals, Kalighat legends" },
  { name: "Assam", mystery: "Ancient black magic traditions" },
  { name: "Andhra Pradesh", mystery: "Lepakshi Hanging Pillar" },
  { name: "Kerala", mystery: "Padmanabhaswamy Temple mysteries" },
  { name: "Himachal Pradesh", mystery: "Roopkund Skeleton Lake" },
  { name: "Uttarakhand", mystery: "Mana Village — Last village before heaven" },
  { name: "Tamil Nadu", mystery: "Kodinhi — Village of twins" },
  { name: "Karnataka", mystery: "Sringeri ancient occult traditions" },
];

export default function MysticalPlacesPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ── Hero ── */}
      <div
        className="relative flex min-h-[75vh] items-end overflow-hidden pt-16"
        style={{ background: "#000000" }}
      >
        {/* Constellation / mystical pattern */}
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="mystic-pattern"
              x="0"
              y="0"
              width="160"
              height="160"
              patternUnits="userSpaceOnUse"
            >
              {/* Stars */}
              <circle cx="20" cy="20" r="1.5" fill="white" />
              <circle cx="80" cy="10" r="1" fill="white" />
              <circle cx="140" cy="30" r="2" fill="white" />
              <circle cx="50" cy="60" r="1" fill="white" />
              <circle cx="110" cy="70" r="1.5" fill="white" />
              <circle cx="30" cy="100" r="1" fill="white" />
              <circle cx="90" cy="120" r="2" fill="white" />
              <circle cx="150" cy="100" r="1" fill="white" />
              <circle cx="70" cy="140" r="1.5" fill="white" />
              <circle cx="130" cy="150" r="1" fill="white" />
              {/* Constellation lines */}
              <line x1="20" y1="20" x2="80" y2="10" stroke="white" strokeWidth="0.4" />
              <line x1="80" y1="10" x2="140" y2="30" stroke="white" strokeWidth="0.4" />
              <line x1="50" y1="60" x2="110" y2="70" stroke="white" strokeWidth="0.4" />
              <line x1="110" y1="70" x2="90" y2="120" stroke="white" strokeWidth="0.4" />
              <line x1="30" y1="100" x2="70" y2="140" stroke="white" strokeWidth="0.4" />
              <line x1="70" y1="140" x2="130" y2="150" stroke="white" strokeWidth="0.4" />
              {/* Diamond shape */}
              <polygon
                points="80,40 95,55 80,70 65,55"
                stroke="white"
                fill="none"
                strokeWidth="0.5"
              />
              {/* Eye of India — India map outline simplified */}
              <ellipse cx="80" cy="110" rx="25" ry="18" stroke="white" fill="none" strokeWidth="0.4" strokeDasharray="2,3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mystic-pattern)" />
        </svg>

        {/* Gradient from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        {/* Purple/mystical glow from top */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(168,85,247,0.12),_transparent_60%)]" />

        {/* Thumbnail image — full bleed behind */}
        <div className="absolute inset-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/thumbnails/mystical-places-india.png"
            alt="Mystical Places in India"
            className="h-full w-full object-contain object-right opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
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
            <span className="mb-3 block text-sm font-semibold uppercase tracking-widest text-[#a855f7]">
              Data Visualisation · Interactive Map · Illustration
            </span>
            <h1 className="font-[family-name:var(--font-instrument-serif)] text-5xl font-normal text-[var(--foreground)] md:text-7xl">
              Mystical Places<br />in India
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
              An interactive data visualisation exploring theories, folklore, and paranormal
              stories tied to specific locations across India — designed for curious,
              adventurous travellers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#a855f7]/50 bg-[#a855f7]/10 px-5 py-2.5 text-sm font-semibold text-[#a855f7] transition-colors hover:bg-[#a855f7]/20"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.443 5.35c.639 0 1.23.05 1.77.198a3.83 3.83 0 0 1 1.377.588 2.76 2.76 0 0 1 .9 1.03c.22.428.33.938.33 1.53 0 .66-.15 1.21-.44 1.64-.29.43-.72.78-1.28 1.05.77.22 1.35.6 1.74 1.15.39.55.58 1.21.58 1.99 0 .64-.12 1.19-.37 1.66-.25.47-.59.85-1.02 1.14a4.5 4.5 0 0 1-1.47.64 6.73 6.73 0 0 1-1.69.2H2V5.35h5.443zm-.31 5.53c.52 0 .94-.12 1.27-.37.33-.25.49-.64.49-1.17 0-.29-.05-.53-.16-.72a1.14 1.14 0 0 0-.43-.45 1.8 1.8 0 0 0-.62-.23 3.66 3.66 0 0 0-.74-.07H4.32v3.01h2.813zm.15 5.77c.28 0 .54-.03.79-.08.25-.06.47-.15.66-.28.19-.13.34-.31.45-.53.11-.22.17-.5.17-.83 0-.66-.19-1.14-.56-1.42-.37-.28-.86-.42-1.46-.42H4.32v3.56h2.963zm9.563-9.5c1.24 0 2.31.31 3.19.93.88.62 1.32 1.62 1.32 3.01v1.06H14.3c0 .73.2 1.31.6 1.73.4.42.96.63 1.69.63.55 0 1.01-.12 1.38-.38.37-.26.61-.54.73-.83h2.51c-.4 1.22-1 2.1-1.82 2.64-.82.54-1.81.81-2.99.81-.82 0-1.56-.13-2.23-.38a4.72 4.72 0 0 1-1.7-1.09 4.84 4.84 0 0 1-1.09-1.72c-.26-.67-.39-1.42-.39-2.24 0-.8.13-1.53.4-2.2.27-.67.64-1.24 1.12-1.72.48-.48 1.05-.85 1.71-1.12.66-.27 1.39-.4 2.18-.4zm.05 1.97c-.62 0-1.12.17-1.51.52-.39.35-.63.87-.71 1.56h4.3c-.06-.69-.27-1.21-.63-1.56-.36-.35-.84-.52-1.45-.52zm-2.35-4.49h5v1.37h-5V4.65z" />
                </svg>
                View on Behance
              </a>
              <div className="flex flex-wrap gap-2">
                {["Adobe XD", "Photoshop", "Illustrator", "After Effects"].map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--muted)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Project Details ── */}
      <div className="border-b border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-4">
            {[
              { label: "Type", value: "Data Visualisation · Interactive" },
              { label: "Published", value: "October 2019" },
              { label: "Tools", value: "Adobe XD · Photoshop · Illustrator · After Effects" },
              { label: "Audience", value: "Curious & adventurous travellers interested in India's paranormal history" },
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

      {/* ── Concept ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <FadeUp>
            <SectionLabel>The Concept</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              India's Hidden Stories
            </h2>
            <p className="mt-6 leading-relaxed text-[var(--muted)]">
              India is home to thousands of unexplained stories, paranormal encounters,
              and ancient mystical traditions passed down through generations. While most
              travel guides focus on temples and cuisine, a different kind of adventurous
              traveller is drawn to the unknown.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              This project was built to give those travellers a portal — an interactive
              data visualisation that maps theories, rumours, and documented paranormal
              events across every state in India.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { n: "28+", label: "States mapped" },
                { n: "4", label: "Mystery categories" },
                { n: "30+", label: "Locations documented" },
                { n: "100%", label: "Dark theme" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
                >
                  <p className="text-2xl font-bold text-[#a855f7]">{stat.n}</p>
                  <p className="text-xs text-[var(--muted)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            {/* Showcase of the project thumbnail */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/thumbnails/mystical-places-india.png"
                alt="Mystical Places in India — project overview"
                className="w-full rounded-xl object-contain"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Mystical Categories ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Content Architecture</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              4 Categories of Mystery
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              All mystical stories and locations were researched and classified into four
              categories — each with its own colour, icon, and visual identity within the
              interactive interface.
            </p>
          </FadeUp>

          <div className="grid gap-5 md:grid-cols-2">
            {mysticalCategories.map((cat, i) => (
              <FadeUp key={cat.name} delay={i * 0.08}>
                <div className={`rounded-2xl border p-6 h-full ${cat.color}`}>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-3xl">{cat.icon}</span>
                    <h3 className={`text-lg font-semibold ${cat.accent}`}>{cat.name}</h3>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{cat.desc}</p>
                  <div className="space-y-1.5">
                    {cat.examples.map((ex) => (
                      <div key={ex} className="flex items-start gap-2 text-xs">
                        <span className={`mt-0.5 shrink-0 ${cat.accent}`}>›</span>
                        <span className="text-[var(--muted)]">{ex}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Map ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Core Interaction</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            The Interactive India Map
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            The centrepiece of the visualisation is an interactive map of India where
            every state is clickable. A side panel reveals the mystical stories and
            categorised events for that region.
          </p>
        </FadeUp>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-start">
          <FadeUp>
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="mb-3 font-semibold text-[var(--foreground)]">How it works</h3>
                <div className="space-y-3">
                  {[
                    { step: "1", text: "User lands on the dark map of India — all states labelled" },
                    { step: "2", text: "Hover over a state to see a preview of the mystical category present" },
                    { step: "3", text: "Click a state (or use the remote/left panel) to load detailed stories" },
                    { step: "4", text: "A side panel reveals categorised mysteries — with icons, descriptions, and locations" },
                    { step: "5", text: "A geometric constellation diagram on the left acts as an alternate navigation system" },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#a855f7]/20 text-xs font-bold text-[#a855f7]">
                        {item.step}
                      </span>
                      <p className="text-sm leading-relaxed text-[var(--muted)]">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="mb-3 font-semibold text-[var(--foreground)]">Navigation Diagram</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  Alongside the map, a geometric diamond/constellation diagram provides
                  a second way to navigate — connecting different regions and story types
                  through coloured nodes, giving the interface a more mystical, celestial
                  quality that reinforces the subject matter.
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="mb-4 font-semibold text-[var(--foreground)]">States Covered</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {states.map((state) => (
                  <div
                    key={state.name}
                    className="rounded-lg border border-white/10 bg-black/30 px-3 py-2"
                  >
                    <p className="text-xs font-semibold text-[var(--foreground)]">{state.name}</p>
                    <p className="text-[10px] leading-snug text-[var(--muted)]">{state.mystery}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Design Direction ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Visual Design</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Dark, Atmospheric & Neon
            </h2>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-3">
            <FadeUp>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                <div className="mb-4 text-3xl">🎨</div>
                <h3 className="mb-2 font-semibold text-[var(--foreground)]">Colour Palette</h3>
                <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">
                  Pure black backgrounds dominate, keeping the atmosphere mysterious and immersive.
                  Each category has a distinct neon accent colour — purple for supernatural entities,
                  orange for spirits, cyan for UFOs, green for natural mysteries.
                </p>
                <div className="flex gap-2">
                  {["#000000", "#a855f7", "#f97316", "#22d3ee", "#4ade80"].map((color) => (
                    <div
                      key={color}
                      className="h-8 w-8 rounded-full border border-white/20"
                      style={{ background: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                <div className="mb-4 text-3xl">✏️</div>
                <h3 className="mb-2 font-semibold text-[var(--foreground)]">Illustration Style</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  The hero illustration — a mystical Indian woman with a glowing red bindi and
                  emanating spiritual energy — was created in a bold white line-art style on
                  black. The single red dot of the bindi acts as the only warm accent in an
                  otherwise monochrome illustration, drawing the eye immediately.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.16}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                <div className="mb-4 text-3xl">🔮</div>
                <h3 className="mb-2 font-semibold text-[var(--foreground)]">Icon Design</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  Custom icon set created in a consistent neon line-art style — each icon housed
                  inside a dark circle. The witch hat with stars, the ghost, the alien face, and
                  nature symbols communicate each category instantly, without needing text labels.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Process</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Design Process
          </h2>
        </FadeUp>

        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-white/10 hidden sm:block" />
          <div className="space-y-5">
            {processSteps.map((step, i) => (
              <FadeUp key={step.n} delay={i * 0.06}>
                <div className="flex gap-6">
                  <div className="relative hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#a855f7]/40 bg-[#a855f7]/10 text-xs font-bold text-[#a855f7]">
                    {i + 1}
                  </div>
                  <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#a855f7] sm:hidden">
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

      {/* ── View on Behance CTA ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp>
            <div className="rounded-2xl border border-[#a855f7]/30 bg-[#a855f7]/5 p-10 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#a855f7]/20 text-4xl">
                🔮
              </div>
              <h3 className="mb-3 text-2xl font-semibold text-[var(--foreground)]">
                See the Full Project
              </h3>
              <p className="mx-auto mb-6 max-w-md text-[var(--muted)]">
                The complete interactive screens, illustration work, icon set, and
                motion design are published on Behance.
              </p>
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#a855f7] px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.443 5.35c.639 0 1.23.05 1.77.198a3.83 3.83 0 0 1 1.377.588 2.76 2.76 0 0 1 .9 1.03c.22.428.33.938.33 1.53 0 .66-.15 1.21-.44 1.64-.29.43-.72.78-1.28 1.05.77.22 1.35.6 1.74 1.15.39.55.58 1.21.58 1.99 0 .64-.12 1.19-.37 1.66-.25.47-.59.85-1.02 1.14a4.5 4.5 0 0 1-1.47.64 6.73 6.73 0 0 1-1.69.2H2V5.35h5.443zm-.31 5.53c.52 0 .94-.12 1.27-.37.33-.25.49-.64.49-1.17 0-.29-.05-.53-.16-.72a1.14 1.14 0 0 0-.43-.45 1.8 1.8 0 0 0-.62-.23 3.66 3.66 0 0 0-.74-.07H4.32v3.01h2.813zm.15 5.77c.28 0 .54-.03.79-.08.25-.06.47-.15.66-.28.19-.13.34-.31.45-.53.11-.22.17-.5.17-.83 0-.66-.19-1.14-.56-1.42-.37-.28-.86-.42-1.46-.42H4.32v3.56h2.963zm9.563-9.5c1.24 0 2.31.31 3.19.93.88.62 1.32 1.62 1.32 3.01v1.06H14.3c0 .73.2 1.31.6 1.73.4.42.96.63 1.69.63.55 0 1.01-.12 1.38-.38.37-.26.61-.54.73-.83h2.51c-.4 1.22-1 2.1-1.82 2.64-.82.54-1.81.81-2.99.81-.82 0-1.56-.13-2.23-.38a4.72 4.72 0 0 1-1.7-1.09 4.84 4.84 0 0 1-1.09-1.72c-.26-.67-.39-1.42-.39-2.24 0-.8.13-1.53.4-2.2.27-.67.64-1.24 1.12-1.72.48-.48 1.05-.85 1.71-1.12.66-.27 1.39-.4 2.18-.4zm.05 1.97c-.62 0-1.12.17-1.51.52-.39.35-.63.87-.71 1.56h4.3c-.06-.69-.27-1.21-.63-1.56-.36-.35-.84-.52-1.45-.52zm-2.35-4.49h5v1.37h-5V4.65z" />
                </svg>
                View on Behance
              </a>
              <p className="mt-3 text-xs text-[var(--muted)]">
                Opens in a new tab · Published October 2019
              </p>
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
            href="/work/future-of-library"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Next Project →
          </Link>
        </div>
      </div>
    </div>
  );
}

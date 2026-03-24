"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BEHANCE_URL = "https://www.behance.net/gallery/78711875/Flowering-Trees-of-Bangalore";
const GREEN = "#4ade80";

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
    <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-[#4ade80]">
      {children}
    </span>
  );
}

const designProcess = [
  {
    title: "Grouping Principles",
    sub: "Colour & Time based",
    icon: "🌿",
  },
  {
    title: "Data Analysis",
    sub: "Data segregation",
    icon: "📊",
  },
  {
    title: "Project Consideration",
    sub: "Establishing Do's & Don'ts",
    icon: "📋",
  },
  {
    title: "Interaction Framework",
    sub: "Task Flows, Postures & Mediums",
    icon: "🔗",
  },
  {
    title: "UI Design & Development",
    sub: "Interface, Visual design/prototyping",
    icon: "🎨",
  },
  {
    title: "User Testing & Feedback",
    sub: "Redesigning Elements based on feedbacks",
    icon: "🔄",
  },
];

const treeTypes = [
  {
    name: "Cassia Spectabilis",
    commonName: "Golden Shower Tree",
    color: "#F59E0B",
    bloom: "March – May",
    desc: "A widespread ornamental tree celebrated for its cascading clusters of bright yellow flowers that blanket the canopy in spring.",
  },
  {
    name: "Delonix Regia",
    commonName: "Gulmohar / Royal Poinciana",
    color: "#EF4444",
    bloom: "April – June",
    desc: "One of Bangalore's most iconic flowering trees, known for its brilliant flame-red blossoms that line the city's avenues.",
  },
  {
    name: "Jacaranda Mimosifolia",
    commonName: "Jacaranda",
    color: "#8B5CF6",
    bloom: "February – April",
    desc: "Renowned for its canopy of purple-blue trumpet-shaped blooms, creating a dreamy violet haze on Bangalore's streets.",
  },
  {
    name: "Lagerstroemia Speciosa",
    commonName: "Pride of India",
    color: "#EC4899",
    bloom: "May – July",
    desc: "Adorned with clusters of crinkled pink-to-lavender blossoms, this tree is a beloved fixture in Bangalore's parks.",
  },
];

const appFeatures = [
  {
    icon: "🔤",
    title: "Alphabet Navigation",
    desc: "Users tap any letter from an interactive A–Z dot selector to instantly browse trees whose common names begin with that letter.",
  },
  {
    icon: "🌍",
    title: "World Distribution Map",
    desc: "Each tree profile includes a world map highlighting the regions where the species is natively found or commonly grown.",
  },
  {
    icon: "🌳",
    title: "Tree Profiles",
    desc: "Rich cards with the tree's scientific name, common name, bloom season, description, and a high-fidelity rendered illustration.",
  },
  {
    icon: "🎨",
    title: "Seasonal Colour Coding",
    desc: "Trees are colour-coded by their flowering season — making it easy to identify which trees are in bloom at any time of year.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* ─── Hero ─── */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
        {/* Botanical SVG Pattern */}
        <div className="pointer-events-none absolute inset-0">
          <svg className="h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="botanicalPattern" width="140" height="140" patternUnits="userSpaceOnUse">
                {/* Leaf shapes */}
                <ellipse cx="30" cy="30" rx="16" ry="8" transform="rotate(-45 30 30)" fill="none" stroke={GREEN} strokeWidth="1" />
                <ellipse cx="110" cy="80" rx="14" ry="7" transform="rotate(30 110 80)" fill="none" stroke={GREEN} strokeWidth="1" />
                <ellipse cx="70" cy="120" rx="12" ry="6" transform="rotate(-20 70 120)" fill="none" stroke={GREEN} strokeWidth="1" />
                {/* Stems */}
                <line x1="30" y1="38" x2="30" y2="60" stroke={GREEN} strokeWidth="0.8" />
                <line x1="110" y1="87" x2="110" y2="105" stroke={GREEN} strokeWidth="0.8" />
                {/* Flower dots */}
                <circle cx="55" cy="55" r="3" fill={GREEN} />
                <circle cx="90" cy="20" r="2.5" fill={GREEN} />
                <circle cx="15" cy="100" r="2" fill={GREEN} />
                <circle cx="130" cy="130" r="3" fill={GREEN} />
                {/* Petal clusters */}
                <circle cx="90" cy="20" r="6" fill="none" stroke={GREEN} strokeWidth="0.7" />
                <circle cx="55" cy="55" r="5" fill="none" stroke={GREEN} strokeWidth="0.7" />
                {/* Branch lines */}
                <path d="M0,70 Q20,50 40,70 Q60,90 80,70" fill="none" stroke={GREEN} strokeWidth="0.5" />
                <path d="M60,0 Q80,20 70,40" fill="none" stroke={GREEN} strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#botanicalPattern)" />
          </svg>
        </div>

        {/* Treeline at bottom */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full opacity-20">
          <img
            src="/case-studies/bangalore-garden-city/treeline-silhouette.png"
            alt=""
            className="h-32 w-full object-cover object-bottom"
            style={{ filter: "invert(1)" }}
          />
        </div>

        {/* Green glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(74,222,128,0.08) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          {/* Badges */}
          <FadeUp>
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              {["Data Visualisation", "UX / UI Design", "Adobe XD", "NID Bangalore", "2019"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </FadeUp>

          {/* Title */}
          <FadeUp delay={0.1}>
            <h1 className="mb-4 text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Bangalore,
              <br />
              <span style={{ color: GREEN }}>The Garden City</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-white/60 md:text-xl">
              An interactive data visualisation app exploring the flowering trees of Bangalore — making nature&apos;s calendar discoverable, letter by letter.
            </p>
          </FadeUp>

          {/* Behance link */}
          <FadeUp delay={0.3}>
            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/70 transition-all hover:border-[#4ade80]/40 hover:bg-[#4ade80]/10 hover:text-[#4ade80]"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View on Behance
            </a>
          </FadeUp>

          {/* Hero tree image */}
          <FadeUp delay={0.4}>
            <div className="mt-16">
              <img
                src="/case-studies/bangalore-garden-city/hero-tree.png"
                alt="Learn common trees in Bangalore"
                className="mx-auto w-full max-w-lg object-contain drop-shadow-2xl"
                style={{ filter: "drop-shadow(0 30px 60px rgba(74,222,128,0.15))" }}
              />
            </div>
          </FadeUp>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* ─── Project Details ─── */}
      <section className="border-t border-white/5 bg-[#060606] py-16">
        <FadeUp>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-6 sm:grid-cols-4">
            {[
              { label: "Category", value: "Data Visualisation" },
              { label: "Tool", value: "Adobe XD" },
              { label: "Institution", value: "NID Bangalore" },
              { label: "Year", value: "2019" },
            ].map((d) => (
              <div key={d.label} className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
                <p className="mb-1 text-xs uppercase tracking-widest text-white/30">{d.label}</p>
                <p className="text-base font-semibold text-white">{d.value}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* ─── About the Project ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <FadeUp>
              <div>
                <SectionLabel>Overview</SectionLabel>
                <h2 className="mb-6 text-3xl font-bold md:text-4xl">Bangalore — a city of trees</h2>
                <p className="leading-relaxed text-white/60">
                  Bangalore, fondly known as &quot;The Garden City of India,&quot; is famous for its rich tree cover — over 1.2 million trees lining its avenues, parks, and lakebanks. Yet most residents cannot identify these trees by name.
                </p>
                <p className="mt-4 leading-relaxed text-white/60">
                  This project set out to make that knowledge accessible. Designed and built at the National Institute of Design (NID) Bangalore in 2019, it is an interactive data visualisation app that lets users discover common flowering trees through an A–Z browsable interface.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div>
                <SectionLabel>The Challenge</SectionLabel>
                <h2 className="mb-6 text-3xl font-bold md:text-4xl">Making nature&apos;s data tangible</h2>
                <p className="leading-relaxed text-white/60">
                  Tree data is vast, scattered across botanical texts, and inaccessible to the casual observer. The design challenge was to organise this data in an intuitive, visually engaging system — one that anyone could use to identify a tree in bloom while walking down a Bangalore street.
                </p>
                <p className="mt-4 leading-relaxed text-white/60">
                  The solution: classify trees by their common first letter, colour-code them by bloom season, and pair each with a world distribution map — bridging local familiarity with global botanical knowledge.
                </p>
              </div>
            </FadeUp>
          </div>

          {/* NID Logo */}
          <FadeUp delay={0.1}>
            <div className="mt-16 flex justify-center">
              <div className="rounded-2xl border border-white/5 bg-white p-6 px-10">
                <img
                  src="/case-studies/bangalore-garden-city/nid-logo.png"
                  alt="National Institute of Design"
                  className="h-10 w-auto"
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── The Question ─── */}
      <section className="bg-[#060606] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>The Brief</SectionLabel>
          </FadeUp>
          <FadeUp delay={0.05}>
            <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-2">
              <img
                src="/case-studies/bangalore-garden-city/question-slide.png"
                alt="How to learn about common name of flowering trees in Bangalore?"
                className="w-full rounded-2xl object-contain"
              />
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-lg leading-relaxed text-white/50">
              The central question that drove the entire design and data architecture of the project.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ─── Flowering Trees of Bangalore ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>The Subject</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Iconic flowering trees of Bangalore</h2>
            <p className="mb-12 max-w-2xl leading-relaxed text-white/50">
              Bangalore&apos;s botanical identity is shaped by a collection of spectacular flowering trees. Each has a unique bloom season, colour, and character.
            </p>
          </FadeUp>
          <div className="grid gap-6 sm:grid-cols-2">
            {treeTypes.map((tree, i) => (
              <FadeUp key={tree.name} delay={i * 0.08}>
                <div className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:border-white/10 hover:bg-white/[0.04]">
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: tree.color, boxShadow: `0 0 12px ${tree.color}60` }}
                    />
                    <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: tree.color }}>
                      {tree.bloom}
                    </span>
                  </div>
                  <h3 className="mb-1 text-lg font-bold text-white">{tree.commonName}</h3>
                  <p className="mb-3 text-sm italic text-white/30">{tree.name}</p>
                  <p className="text-sm leading-relaxed text-white/50">{tree.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Gulmohar tree with typography */}
          <FadeUp delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-2">
              <img
                src="/case-studies/bangalore-garden-city/typography.png"
                alt="Delonix Regia (Gulmohar) with typography pairing"
                className="w-full rounded-2xl object-contain"
              />
            </div>
            <p className="mt-3 text-center text-xs text-white/30">
              Typography pairing: Lato + Trueno — used throughout the app interface
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ─── Design Process ─── */}
      <section className="bg-[#060606] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>Design Process</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">A data-driven design methodology</h2>
            <p className="mb-12 max-w-2xl leading-relaxed text-white/50">
              The project followed a structured six-stage design process — from data classification through iterative user testing.
            </p>
          </FadeUp>

          {/* Process diagram */}
          <FadeUp delay={0.05}>
            <div className="mb-12 overflow-hidden rounded-3xl border border-white/5 bg-white p-6">
              <img
                src="/case-studies/bangalore-garden-city/design-process.png"
                alt="Design process diagram"
                className="w-full object-contain"
              />
            </div>
          </FadeUp>

          {/* Process steps */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {designProcess.map((step, i) => (
              <FadeUp key={step.title} delay={i * 0.07}>
                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all hover:border-[#4ade80]/20 hover:bg-[#4ade80]/[0.03]">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#4ade80]/10 text-xl">
                    {step.icon}
                  </div>
                  <p className="mb-1 font-semibold text-white">{step.title}</p>
                  <p className="text-xs leading-relaxed text-white/40">{step.sub}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Prototype Video ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>Live Prototype</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">See the app in action</h2>
            <p className="mb-10 max-w-2xl leading-relaxed text-white/50">
              A screen recording of the interactive Adobe XD prototype demonstrating the full user flow — from the home screen, through the alphabet navigation, to individual tree profiles.
            </p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-black shadow-2xl" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src="https://www.youtube.com/embed/-sZ6yuGElFI?autoplay=1&mute=1&loop=1&playlist=-sZ6yuGElFI&controls=1&rel=0&modestbranding=1&playsinline=1"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
                style={{ border: "none" }}
              />
            </div>
            <p className="mt-3 text-center text-xs text-white/30">
              Adobe XD interactive prototype — recorded April 2019
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ─── App Screens ─── */}
      <section className="bg-[#060606] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>App Screens</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Interface design</h2>
            <p className="mb-12 max-w-2xl leading-relaxed text-white/50">
              A clean, minimal interface that lets the tree imagery take centre stage — light backgrounds, bold typography, and a dot-based alphabet selector for intuitive navigation.
            </p>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-2">
            <FadeUp delay={0.05}>
              <div className="overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-2">
                <img
                  src="/case-studies/bangalore-garden-city/screen-home.png"
                  alt="App home screen — Learn common trees name in Bangalore"
                  className="w-full rounded-2xl object-contain"
                />
              </div>
              <p className="mt-3 text-center text-xs text-white/30">Home screen with A–Z alphabet dot navigation</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-2">
                <img
                  src="/case-studies/bangalore-garden-city/screen-mockup.png"
                  alt="App screens mockup showing all three key screens"
                  className="w-full rounded-2xl object-contain"
                />
              </div>
              <p className="mt-3 text-center text-xs text-white/30">Three-screen flow: Home → Tree Browser → Species Detail</p>
            </FadeUp>
          </div>

          {/* App Features */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {appFeatures.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.07}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4ade80]/10 text-xl">
                    {f.icon}
                  </div>
                  <div>
                    <p className="mb-1 font-semibold text-white">{f.title}</p>
                    <p className="text-sm leading-relaxed text-white/50">{f.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── World Map ─── */}
      <section className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]">
          <img
            src="/case-studies/bangalore-garden-city/world-map.png"
            alt=""
            className="h-full w-full object-contain"
            style={{ filter: "invert(1)" }}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>Distribution</SectionLabel>
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">A global context for local trees</h2>
            <p className="max-w-2xl leading-relaxed text-white/50">
              Each tree profile within the app features a world distribution map — contextualising Bangalore&apos;s botanical diversity within a global framework. Visitors can see whether a tree is native to the Indian subcontinent, introduced from South America, or cultivated from Southeast Asia.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="mt-12 grid grid-cols-3 gap-6 sm:grid-cols-3">
              {[
                { stat: "100+", label: "Tree Species in Bangalore" },
                { stat: "A–Z", label: "Alphabet Navigation" },
                { stat: "6", label: "Bloom Seasons" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 text-center">
                  <p className="text-3xl font-bold md:text-4xl" style={{ color: GREEN }}>{s.stat}</p>
                  <p className="mt-2 text-sm text-white/40">{s.label}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── Reflection ─── */}
      <section className="bg-[#060606] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>Reflection</SectionLabel>
            <h2 className="mb-12 text-3xl font-bold md:text-4xl">Key learnings</h2>
          </FadeUp>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                n: "01",
                title: "Data Classification is Design",
                body: "Deciding how to group and label data (by letter, season, colour) is a fundamental design decision — it shapes the entire user mental model and navigation logic.",
              },
              {
                n: "02",
                title: "Visuals Carry the Data",
                body: "For a nature-based data project, high-fidelity tree illustrations were not decorative — they were the primary data layer. Investing in visual quality was essential to the product's success.",
              },
              {
                n: "03",
                title: "Interaction Without Overload",
                body: "With 100+ tree species, information architecture and progressive disclosure were critical. The A–Z filter allowed users to narrow scope without ever feeling overwhelmed by scale.",
              },
              {
                n: "04",
                title: "Locality + Globality",
                body: "Pairing the local (Bangalore street trees) with the global (world distribution maps) gave depth to what could have been a simple identification guide — turning it into a richer educational experience.",
              },
            ].map((item, i) => (
              <FadeUp key={item.n} delay={i * 0.07}>
                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                  <p className="mb-3 text-3xl font-bold text-white/10">{item.n}</p>
                  <p className="mb-2 font-semibold text-white">{item.title}</p>
                  <p className="text-sm leading-relaxed text-white/50">{item.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Footer CTA ─── */}
      <section className="py-24">
        <FadeUp>
          <div className="mx-auto max-w-2xl px-6 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-white/30">
              View the original project
            </p>
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">See it on Behance</h2>
            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4ade80] px-7 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View on Behance
            </a>
            <div className="mt-12 border-t border-white/5 pt-12">
              <Link
                href="/work"
                className="text-sm font-medium text-white/40 transition-colors hover:text-white"
              >
                ← Back to all work
              </Link>
            </div>
          </div>
        </FadeUp>
      </section>
    </main>
  );
}

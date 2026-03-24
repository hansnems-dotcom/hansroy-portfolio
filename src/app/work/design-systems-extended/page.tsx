"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BASE = "/case-studies/design-systems-extended";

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

function AimCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <FadeUp>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
        <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
          {number}
        </span>
        <h3 className="mb-2 font-semibold text-[var(--foreground)]">{title}</h3>
        <p className="text-sm leading-relaxed text-[var(--muted)]">{description}</p>
      </div>
    </FadeUp>
  );
}

export default function DesignSystemsExtendedPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ── Hero ── */}
      <div className="relative flex min-h-[60vh] items-end overflow-hidden pt-16" style={{ background: "#000000" }}>
        {/* Subtle design-systems pattern */}
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="ds-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              {/* Component box */}
              <rect x="8" y="8" width="30" height="22" rx="3" stroke="white" fill="none" strokeWidth="1" />
              <line x1="8" y1="15" x2="38" y2="15" stroke="white" strokeWidth="0.6" />
              <rect x="12" y="18" width="8" height="6" rx="1" stroke="white" fill="none" strokeWidth="0.6" />
              <rect x="23" y="18" width="11" height="3" rx="1" stroke="white" fill="none" strokeWidth="0.6" />
              {/* Token circles */}
              <circle cx="70" cy="18" r="7" stroke="white" fill="none" strokeWidth="1" />
              <circle cx="70" cy="18" r="3" fill="white" fillOpacity="0.3" />
              {/* Grid lines (spacing rules) */}
              <line x1="55" y1="45" x2="95" y2="45" stroke="white" strokeWidth="0.5" />
              <line x1="55" y1="51" x2="90" y2="51" stroke="white" strokeWidth="0.5" />
              <line x1="55" y1="57" x2="85" y2="57" stroke="white" strokeWidth="0.5" />
              {/* Variable brackets */}
              <path d="M8 50 L4 56 L8 62" stroke="white" fill="none" strokeWidth="1" />
              <path d="M32 50 L36 56 L32 62" stroke="white" fill="none" strokeWidth="1" />
              <line x1="12" y1="56" x2="28" y2="56" stroke="white" strokeWidth="0.5" strokeDasharray="2,2" />
              {/* Grid */}
              <line x1="0" y1="99" x2="100" y2="99" stroke="white" strokeWidth="0.4" />
              <line x1="99" y1="0" x2="99" y2="100" stroke="white" strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ds-pattern)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Link href="/work" className="mb-8 inline-block text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
              ← Back to Work
            </Link>
            <span className="mb-3 block text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
              Design Systems
            </span>
            <h1 className="font-[family-name:var(--font-instrument-serif)] text-5xl font-normal text-[var(--foreground)] md:text-7xl">
              Design Systems<br />— Extended
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
              Extending the Industries Experience Framework (IEF) with a scalable
              Base Template Library, token architecture, and dynamic design components
              for Salesforce cloud platforms.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Project Details ── */}
      <div className="border-b border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { label: "Duration", value: "July 2025 – Ongoing" },
              { label: "My Contribution", value: "UI Design · Design Systems · Token Architecture · Component Library · Templates" },
              { label: "Team", value: "IEF (Designers, Lead Designer, Sr Director, UXE)" },
            ].map((item) => (
              <div key={item.label}>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">{item.label}</p>
                <p className="text-sm leading-relaxed text-[var(--foreground)]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── The Team ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>The Team</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            IEF — Industries Experience Framework
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            The IEF team is responsible for building and maintaining the sub-design system that powers Salesforce cloud platforms and portals.
          </p>
        </FadeUp>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { img: `${BASE}/team-designers.png`, role: "Designers", bg: "bg-[#c0a883]" },
            { img: `${BASE}/team-lead-designer.png`, role: "Lead Designer", bg: "bg-[#ffd80b]" },
            { img: `${BASE}/team-sr-director.png`, role: "Sr Director", bg: "bg-[#f0ece6]/20" },
            { img: `${BASE}/team-uxe.png`, role: "UXE", bg: "bg-[#3ba181]" },
          ].map((member) => (
            <FadeUp key={member.role}>
              <div className={`flex items-center gap-4 rounded-2xl border border-white/10 p-4`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.img}
                  alt={member.role}
                  className="h-14 w-14 rounded-full object-cover shrink-0"
                />
                <p className="font-semibold text-[var(--foreground)]">{member.role}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── The Ecosystem ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Context</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              The IEF Ecosystem
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              IEF sits between Salesforce&apos;s Lightning Design System and XP Cloud —
              acting as a sub-design system that supplies portals like Customer Self Service,
              Employee Portal, Partner Portal, and Client Portal Builder.
            </p>
          </FadeUp>

          {/* Ecosystem flow */}
          <FadeUp>
            <div className="grid gap-4 md:grid-cols-3 items-stretch">
              {[
                {
                  img: `${BASE}/ecosystem-lightning-ds.png`,
                  label: "Lightning Design System",
                  sub: "Clouds Console",
                  tag: "Foundation",
                },
                {
                  img: `${BASE}/ecosystem-ief-portal.png`,
                  label: "IEF — The Sub-Design System",
                  sub: "Customer Self Service · Employee Portal · Partner Portal",
                  tag: "IEF",
                },
                {
                  img: `${BASE}/ecosystem-xp-cloud.png`,
                  label: "XP Cloud",
                  sub: "Client Portal Builder",
                  tag: "Output",
                },
              ].map((item, i) => (
                <div key={item.label} className="relative">
                  <div className="rounded-2xl border border-white/10 bg-[var(--card-bg)] overflow-hidden h-full flex flex-col">
                    <div className="h-44 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.img} alt={item.label} className="h-full w-full object-cover object-top" />
                    </div>
                    <div className="p-5 flex-1">
                      <span className="mb-2 inline-block rounded-full bg-[var(--accent)]/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                        {item.tag}
                      </span>
                      <h3 className="mb-1 font-semibold text-[var(--foreground)]">{item.label}</h3>
                      <p className="text-xs text-[var(--muted)]">{item.sub}</p>
                    </div>
                  </div>
                  {i < 2 && (
                    <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-white text-xs">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Two streams */}
          <FadeUp className="mt-10">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">IEF</p>
                <h3 className="mb-2 text-2xl font-bold text-[var(--foreground)]">IEF</h3>
                <p className="text-sm text-[var(--muted)]">Provides Portal templates for XP Cloud</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#8fa1ff]/10 p-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#8fa1ff]">Stream 1</p>
                <h3 className="mb-2 text-2xl font-bold text-[var(--foreground)]">IES</h3>
                <p className="text-sm text-[var(--muted)]">IEF design system library — Atoms / Molecules / Organisms</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#ffcafd]/10 p-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#ffcafd]">Stream 2</p>
                <h3 className="mb-2 text-2xl font-bold text-[var(--foreground)]">ISK</h3>
                <p className="text-sm text-[var(--muted)]">Portals Design Review Process</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── ISK: The Challenge + Vision + Aims ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Stream 2 — ISK</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Portal Design Review Process
          </h2>
        </FadeUp>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 mb-16">
          <FadeUp>
            <h3 className="mb-3 font-semibold text-[var(--foreground)]">The Challenge</h3>
            <p className="leading-relaxed text-[var(--muted)]">
              Designers often face the challenge of scattered resources and inconsistent
              guidelines, leading to inefficiencies and a fragmented design process.
              This initiative addresses these pain points by establishing a centralised
              hub for templates, resources, and guidelines.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h3 className="mb-3 font-semibold text-[var(--foreground)]">The Vision</h3>
            <p className="leading-relaxed text-[var(--muted)]">
              To empower designers with a comprehensive and intelligent Base Template
              Library, streamlining their workflow and fostering design excellence
              across cloud platforms.
            </p>
          </FadeUp>
        </div>

        <FadeUp className="mb-6">
          <h3 className="font-semibold text-[var(--foreground)]">Aims</h3>
        </FadeUp>
        <div className="grid gap-4 md:grid-cols-3">
          <AimCard
            number="01"
            title="Extensive Industry Coverage"
            description="Achieve 70–80% coverage of industry use cases, providing relevant templates for designers across diverse cloud platforms."
          />
          <AimCard
            number="02"
            title="Intuitive User Workflow"
            description="Create a seamless design process, from template selection to final design, by integrating the Base Template Library with an intuitive, guided workflow."
          />
          <AimCard
            number="03"
            title="Smart and Dynamic Templates"
            description="Develop intelligent and adaptable base templates using Figma's advanced capabilities, including Components, Instances, Variants and Variables."
          />
        </div>
      </section>

      {/* ── Review Process & Library ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-10">
            <SectionLabel>Architecture</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Review Process & Library
            </h2>
          </FadeUp>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <FadeUp>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${BASE}/iceberg-diagram.png`} alt="IEF review process iceberg diagram" className="w-full object-contain" />
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="space-y-6">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <span className="inline-block rounded-full bg-[#ffea00] px-2 py-0.5 text-[10px] font-bold uppercase text-black">NEW</span>
                    <h3 className="font-semibold text-[var(--foreground)]">Base Template Library</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    Cloud Designers collaborating with the IEF team can leverage the Base
                    Template Library — pre-built templates and workflows that significantly
                    accelerate development.
                  </p>
                </div>
                <div>
                  <h3 className="mb-3 font-semibold text-[var(--foreground)]">Industries Experience Sub-System</h3>
                  <div className="space-y-2">
                    {[
                      { level: "Organisms", items: "Header / Product Card / Data table / Modal", color: "text-[#9050e9]" },
                      { level: "Molecules", items: "Button / Form Fields / Checkbox / Alert or Notification Banner", color: "text-[#6b48c4]" },
                      { level: "Atoms", items: "Typography / Color / Icon / Grids rules / Spacing rules", color: "text-[#4a3095]" },
                    ].map((row) => (
                      <div key={row.level} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                        <span className={`text-xs font-bold uppercase tracking-widest shrink-0 ${row.color}`}>
                          {row.level}
                        </span>
                        <span className="text-xs text-[var(--muted)]">{row.items}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Core of Base Template Library ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Library Structure</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Core of the Base Template Library
          </h2>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: "⬜",
              title: "Cloud Specific Pages",
              description: "Cloud Specific Template & Cloud Specific Flow — tailored to the exact needs of each Salesforce cloud product.",
            },
            {
              icon: "📄",
              title: "Generic Templates",
              description: "Most Generic templates & Most Generic Flows useful to everyone — the universal building blocks shared across all cloud platforms.",
            },
            {
              icon: "⬡",
              title: "Complex Organisms",
              description: "Common Design components like Check-Out card, Quick action card, Banner, Action Launcher etc.",
            },
          ].map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                <div className="mb-4 text-3xl">{item.icon}</div>
                <h3 className="mb-2 font-semibold text-[var(--foreground)]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── Building Dynamic Templates ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <FadeUp>
              <SectionLabel>Figma & Variables</SectionLabel>
              <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
                Building Dynamic Templates
              </h2>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                Using the power of Figma Components and Variables to create intelligent,
                adaptable templates. The IEF Base Template Library defines 249 Light &amp; Dark
                variables, 43 Responsive tokens, 203 IEF Primitives, and 1 Controls collection.
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE}/figma-variables.png`}
                  alt="Figma variables panel for IEF Base Template Library"
                  className="w-full object-contain"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Token Library Structure ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Token Architecture</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Token Library Structure
          </h2>
        </FadeUp>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "Theme Tokens", desc: "Sourcing theme colours for brand-specific styling.", color: "bg-[#ffcafd]/20 border-[#ffcafd]/40", label: "#ffcafd" },
            { name: "Primitive Tokens", desc: "Sourcing primitive colour palette (hex values).", color: "bg-[#ffd80b]/20 border-[#ffd80b]/40", label: "#ffd80b" },
            { name: "Responsive Tokens", desc: "Sourcing distance & spacing values for layout.", color: "bg-[#8fa1ff]/20 border-[#8fa1ff]/40", label: "#8fa1ff" },
            { name: "L&D Tokens", desc: "Sourcing neutral & notification colours for light/dark modes.", color: "bg-white/5 border-white/20", label: "black" },
          ].map((token, i) => (
            <FadeUp key={token.name} delay={i * 0.08}>
              <div className={`rounded-2xl border p-6 h-full ${token.color}`}>
                <h3 className="mb-2 font-semibold text-[var(--foreground)]">{token.name}</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{token.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── Next Steps ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-10">
            <SectionLabel>What&apos;s Next</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Next Steps
            </h2>
          </FadeUp>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { n: "01", text: "Add more resources to the library" },
              { n: "02", text: "Use AI + Variables logic to generate template" },
              { n: "03", text: "Build a Plugin that can generate colour palette from a brand color" },
            ].map((step) => (
              <FadeUp key={step.n}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">{step.n}</span>
                  <p className="leading-relaxed text-[var(--foreground)]">{step.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer nav ── */}
      <div className="border-t border-white/10 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between">
          <Link href="/work" className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
            ← Back to Work
          </Link>
          <Link href="/work/bath-baby-boris" className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
            Next Project →
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BASE = "/case-studies/cg-mobile-app";

// ─── reusable fade-up wrapper ────────────────────────────────────────────────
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

// ─── video/gif placeholder ────────────────────────────────────────────────────
function VideoPlaceholder({
  label,
  filename,
  aspect = "aspect-video",
}: {
  label: string;
  filename: string;
  aspect?: string;
}) {
  return (
    <div
      className={`${aspect} w-full flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/20 bg-white/5`}
    >
      <svg
        className="h-10 w-10 text-white/30"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
      <p className="text-sm font-medium text-white/40">{label}</p>
      <code className="rounded bg-white/10 px-2 py-0.5 text-xs text-white/30">
        {filename}
      </code>
    </div>
  );
}

// ─── section heading ──────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
      {children}
    </span>
  );
}

// ─── pull-quote ───────────────────────────────────────────────────────────────
function Quote({
  text,
  author,
}: {
  text: string;
  author: string;
}) {
  return (
    <FadeUp>
      <blockquote className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-base leading-relaxed text-[var(--foreground)] italic">
          &ldquo;{text}&rdquo;
        </p>
        <footer className="mt-4 text-sm font-semibold text-[var(--accent)]">
          — {author}
        </footer>
      </blockquote>
    </FadeUp>
  );
}

// ─── factor card ─────────────────────────────────────────────────────────────
function FactorCard({
  number,
  title,
  description,
  children,
}: {
  number: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <FadeUp>
      <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden">
        <div className="p-8 md:p-10">
          <span className="mb-4 block text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            Factor {number}
          </span>
          <h3 className="font-[family-name:var(--font-instrument-serif)] mb-3 text-2xl font-normal text-[var(--foreground)] md:text-3xl">
            {title}
          </h3>
          <p className="leading-relaxed text-[var(--muted)]">{description}</p>
        </div>
        {children && (
          <div className="border-t border-white/10">{children}</div>
        )}
      </div>
    </FadeUp>
  );
}

// ─── upgrade section ──────────────────────────────────────────────────────────
function UpgradeSection({
  number,
  title,
  description,
  children,
}: {
  number: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <FadeUp className="border-t border-white/10 py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
        <div>
          <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            {number}
          </span>
          <h3 className="font-[family-name:var(--font-instrument-serif)] mb-4 text-3xl font-normal text-[var(--foreground)] md:text-4xl">
            {title}
          </h3>
          {description && (
            <p className="leading-relaxed text-[var(--muted)]">{description}</p>
          )}
        </div>
        <div>{children}</div>
      </div>
    </FadeUp>
  );
}

// ─── page ─────────────────────────────────────────────────────────────────────
export default function CGMobileAppPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ── Hero ── */}
      <div
        className="relative flex min-h-[60vh] items-end overflow-hidden pt-16"
        style={{ background: "#000000" }}
      >
        {/* Consumer goods SVG pattern background */}
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="cg-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              {/* Shopping bag */}
              <g transform="translate(10,8)" stroke="white" fill="none" strokeWidth="1.2">
                <rect x="4" y="10" width="24" height="22" rx="2" />
                <path d="M9 10 C9 4 23 4 23 10" />
                <line x1="12" y1="18" x2="20" y2="18" />
              </g>
              {/* Barcode — tight vertical lines */}
              <g transform="translate(60,12)" fill="white">
                {[0,3,5,8,10,12,15,17,20,23].map((x, i) => (
                  <rect key={i} x={x} y={0} width={i % 3 === 0 ? 2 : 1} height={20} />
                ))}
              </g>
              {/* Product bottle / can silhouette */}
              <g transform="translate(8,60)" stroke="white" fill="none" strokeWidth="1.2">
                <path d="M8 8 L6 14 L6 32 C6 34 10 36 12 36 C14 36 18 34 18 32 L18 14 L16 8 Z" />
                <line x1="6" y1="18" x2="18" y2="18" />
                <line x1="6" y1="24" x2="18" y2="24" />
              </g>
              {/* Price tag */}
              <g transform="translate(60,60)" stroke="white" fill="none" strokeWidth="1.2">
                <path d="M2 2 L18 2 L24 10 L18 18 L2 18 Z" />
                <circle cx="6" cy="10" r="2" fill="white" fillOpacity="0.4" />
                <line x1="10" y1="7" x2="20" y2="7" />
                <line x1="10" y1="10" x2="18" y2="10" />
                <line x1="10" y1="13" x2="16" y2="13" />
              </g>
              {/* Store shelf lines */}
              <line x1="0" y1="119" x2="120" y2="119" stroke="white" strokeWidth="0.5" />
              <line x1="119" y1="0" x2="119" y2="120" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cg-pattern)" />
        </svg>
        {/* gradient fade to black at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />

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
              Product Design
            </span>
            <h1 className="font-[family-name:var(--font-instrument-serif)] text-5xl font-normal text-[var(--foreground)] md:text-7xl">
              CG Mobile App
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
              Digitising Retail Execution — a digital co-pilot for field teams
              ensuring the right products reach the right stores, efficiently.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Project Details Strip ── */}
      <div className="border-b border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { label: "Duration", value: "Aug 2025 – Now" },
              {
                label: "My Contribution",
                value:
                  "UI Redesign · UX Improvement · Micro Interactions · Prototyping · Promotion Materials",
              },
              { label: "Team", value: "2 Members" },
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

      {/* ── Overview + Client Logos ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-start">
          <FadeUp>
            <SectionLabel>Overview</SectionLabel>
            <p className="text-lg leading-relaxed text-[var(--foreground)]">
              The CG ecosystem acts as a digital co-pilot for field teams,
              ensuring the right products get to the right stores efficiently.
              It replaces manual guesswork with a mobile app that guides sales
              reps and drivers through store visits, order taking, and daily
              tasks to boost sales.
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <SectionLabel>Used by</SectionLabel>
            <div className="flex flex-wrap items-center gap-6">
              {[
                { src: `${BASE}/client-2.png`, alt: "Client 2" },
                { src: `${BASE}/client-3.png`, alt: "Client 3" },
                { src: `${BASE}/client-4.png`, alt: "Client 4" },
              ].map((logo) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={logo.alt}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-16 w-auto max-w-[140px] object-contain grayscale brightness-150 opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                />
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Why We're Redesigning ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Research & PAC — In Partnership with R&I Team</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Why We&apos;re Redesigning
            </h2>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Customer Concerns with the App",
                subtitle: "Direct feedback from field reps",
                img: `${BASE}/research-customer-concerns.jpg`,
              },
              {
                title: "Customer Expectations are Evolving",
                subtitle: "The bar for mobile UX has risen",
                img: `${BASE}/research-expectations.jpg`,
              },
              {
                title: "Competitors Offering Better Experiences",
                subtitle: "Aforza & others raised the standard",
                img: `${BASE}/competitor-aforza.jpg`,
              },
            ].map((card, i) => (
              <FadeUp key={card.title} delay={i * 0.1}>
                <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[var(--card-bg)]">
                  <div className="h-52 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-1 font-semibold text-[var(--foreground)]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)]">{card.subtitle}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Factors Driving the Redesign ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Research Findings</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Factors Driving the Redesign
          </h2>
        </FadeUp>

        <div className="space-y-6">
          {/* Factor 1 */}
          <FactorCard
            number="01"
            title="Unintuitive Workflows"
            description="The existing app had complex, non-linear navigation that confused field reps during time-constrained store visits. Critical tasks were buried under layers of menus."
          >
            <div className="p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}/old-app-mobile.jpg`}
                alt="Old mobile app UI"
                className="w-full rounded-xl object-contain"
              />
            </div>
          </FactorCard>

          {/* Factor 2 */}
          <FactorCard
            number="02"
            title="Dated Experience"
            description="The mobile UI was visually outdated, cluttered, and did not meet the modern standards users expect from everyday apps."
          >
            <div className="grid grid-cols-3 gap-4 p-4">
              {[
                `${BASE}/old-app-dated-1.png`,
                `${BASE}/old-app-dated-2.png`,
                `${BASE}/old-app-dated-3.png`,
              ].map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt={`Old app screenshot ${i + 1}`}
                  className="w-full rounded-xl object-contain"
                />
              ))}
            </div>
          </FactorCard>

          {/* Factor 3 */}
          <FactorCard
            number="03"
            title="Lack of Configurability & Extensibility"
            description="Different enterprise customers needed different configurations. The app couldn't adapt — and had no integration path for tools like Teams, WhatsApp, or Slack that field reps relied on daily."
          >
            <div className="flex items-center justify-center gap-8 p-8">
              {[
                { src: `${BASE}/icon-teams.png`, label: "MS Teams" },
                { src: `${BASE}/icon-whatsapp.png`, label: "WhatsApp" },
                { src: `${BASE}/icon-slack.png`, label: "Slack" },
                { src: `${BASE}/icon-camera.png`, label: "Camera" },
              ].map((icon) => (
                <div key={icon.label} className="flex flex-col items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={icon.src} alt={icon.label} className="h-14 w-14 rounded-2xl object-contain" />
                  <span className="text-xs text-[var(--muted)]">{icon.label}</span>
                </div>
              ))}
            </div>
          </FactorCard>

          {/* Factor 4 */}
          <FactorCard
            number="04"
            title="Lack of AI-powered Experiences"
            description="Workshop feedback highlighted user demand for dynamic checklists, location-based insights, in-visit AI alerts, and automation of compliance workflows."
          >
            <div className="grid md:grid-cols-3">
              {[
                { src: `${BASE}/workshop-ai-1.jpg`, alt: "Workshop feedback board" },
                { src: `${BASE}/workshop-ai-2.jpg`, alt: "Researcher at wall" },
                { src: `${BASE}/workshop-ai-3.jpg`, alt: "Post-it close-up" },
              ].map((img) => (
                <div key={img.alt} className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-52 w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </FactorCard>
        </div>
      </section>

      {/* ── CG Northstar ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-10 text-center">
            <SectionLabel>Vision</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              CG Northstar
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">
              A vision video created to align stakeholders on the redesign
              direction and get buy-in for the new experience.
            </p>
          </FadeUp>
          <FadeUp>
            <VideoPlaceholder
              label="Northstar Vision Video"
              filename="northstar-video.mp4"
              aspect="aspect-video"
            />
          </FadeUp>
        </div>
      </section>

      {/* ── Key Upgrades ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-4">
          <SectionLabel>What I Worked On</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Key Upgrades
          </h2>
          <p className="mt-3 text-[var(--muted)]">
            Which I personally worked on...
          </p>
        </FadeUp>

        {/* upgrade pill list */}
        <FadeUp delay={0.1} className="mt-6 flex flex-wrap gap-3">
          {[
            "Tablet UI",
            "Mobile UI",
            "Card Flexibility",
            "Components Creation",
            "Drawer Redefinitions",
            "Calendar Interactions",
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-[var(--foreground)]"
            >
              {tag}
            </span>
          ))}
        </FadeUp>

        {/* 6 upgrade sections */}
        <UpgradeSection
          number="01 — Tablet UI"
          title="Tablet UI"
          description="A new tablet-optimised layout designed for iPads used by field teams during in-store visits, providing a richer data view without sacrificing speed."
        >
          <VideoPlaceholder
            label="Tablet UI Prototype"
            filename="tablet-ui.mp4"
            aspect="aspect-[4/3]"
          />
        </UpgradeSection>

        <UpgradeSection
          number="02 — Mobile UI"
          title="Mobile UI"
          description="Complete mobile UI redesign — cleaner navigation, improved information hierarchy, and a personalised daily dashboard that puts the most important tasks front and centre."
        >
          <VideoPlaceholder
            label="Mobile UI Prototype"
            filename="mobile-ui.mp4"
            aspect="aspect-[9/16]"
          />
        </UpgradeSection>

        <UpgradeSection
          number="03 — Card Flexibility"
          title="Card Flexibility"
          description="Customisation for different customers to configure the app as per their needs. Building design components that can adapt to different formats across enterprise clients."
        >
          <VideoPlaceholder
            label="Card Flexibility Demo"
            filename="card-flexibility.mp4"
            aspect="aspect-video"
          />
        </UpgradeSection>

        <UpgradeSection
          number="04 — Components Creation"
          title="Components Creation"
          description="Built a comprehensive component library — buttons (Brand, Neutral, Base, Destructive, Icon), button groups, headers, task rows, and survey components — enabling consistent UI across all surfaces."
        >
          <div className="overflow-hidden rounded-2xl border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/thumbnails/cg-mobile-app.png"
              alt="CG Mobile App components"
              className="w-full object-cover"
            />
          </div>
        </UpgradeSection>

        {/* Drawer Redefinitions — two sub-types */}
        <FadeUp className="border-t border-white/10 py-16">
          <div className="mb-10">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              05 — Drawer Redefinitions
            </span>
            <h3 className="font-[family-name:var(--font-instrument-serif)] text-3xl font-normal text-[var(--foreground)] md:text-4xl">
              Drawer Redefinitions
            </h3>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              Two distinct drawer patterns were defined based on task complexity
              and context, each with a clear scenario and rationale.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h4 className="mb-2 font-semibold text-[var(--foreground)]">
                Bottom Sheet
              </h4>
              <div className="mb-4 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Scenario
                </p>
                <ul className="list-disc pl-4 text-sm text-[var(--muted)] space-y-1">
                  <li>Quick actions tied to the current screen</li>
                  <li>AI agent suggestions (e.g. personalised recommendations)</li>
                  <li>Temporary views like Sort &amp; Filter</li>
                </ul>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Why
                </p>
                <ul className="list-disc pl-4 text-sm text-[var(--muted)] space-y-1">
                  <li>Keep context — fast selection</li>
                  <li>Ephemeral + Contextual</li>
                  <li>Lightweight</li>
                </ul>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h4 className="mb-2 font-semibold text-[var(--foreground)]">
                Full Screen
              </h4>
              <div className="mb-4 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Scenario
                </p>
                <ul className="list-disc pl-4 text-sm text-[var(--muted)] space-y-1">
                  <li>Multi-field form</li>
                  <li>Long textual content</li>
                  <li>Complex editor (Profile, settings, order creation)</li>
                </ul>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Why
                </p>
                <ul className="list-disc pl-4 text-sm text-[var(--muted)] space-y-1">
                  <li>Space + Focus needed</li>
                  <li>Readability</li>
                  <li>Deep task</li>
                </ul>
              </div>
            </div>
          </div>
        </FadeUp>

        <UpgradeSection
          number="06 — Calendar Interactions"
          title="Calendar Interactions"
          description="Leverage the power of micro-interactions. Calendar views with drag-and-drop visit scheduling, week/day views, and smooth animated transitions between states."
        >
          <VideoPlaceholder
            label="Calendar Interactions Recording"
            filename="calendar-interactions.mp4"
            aspect="aspect-[9/16]"
          />
        </UpgradeSection>
      </section>

      {/* ── Milestones ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Outcomes</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Milestones
            </h2>
          </FadeUp>

          <div className="grid gap-12 lg:grid-cols-3">
            {/* Achievements */}
            <FadeUp delay={0}>
              <h3 className="mb-4 font-semibold text-[var(--foreground)]">
                Achievements 🎉
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  New UI led to new customers buying in for the vision of the project
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  New UI launched for Unilever in Belgium for merchandisers
                </li>
              </ul>
            </FadeUp>

            {/* Client Feedbacks */}
            <FadeUp delay={0.1} className="space-y-4">
              <h3 className="mb-4 font-semibold text-[var(--foreground)]">
                Client Feedbacks 💬
              </h3>
              <Quote
                text="...Very modern and intuitive...it's really different from what we saw before, and it captured all our feedback."
                author="Wanessa Ghedini Correa"
              />
              <Quote
                text="...It's like a black and white concept...really impressive. A game changer, especially with third-party image recognition apps for KPIs."
                author="Luca Palermo"
              />
              <Quote
                text="...really a major improvement versus today...big kudos for the work already done."
                author="Peter Krijnen"
              />
            </FadeUp>

            {/* Personal Learnings */}
            <FadeUp delay={0.2}>
              <h3 className="mb-4 font-semibold text-[var(--foreground)]">
                Personal Learnings 📚
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                {[
                  "Learning the vast ecosystem of Consumer Goods Cloud",
                  "Time management under tight deadlines",
                  "Hands-on UI/UX design for AI-powered features",
                  "Designing complex apps within the restrictive real-estate of mobile screens",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                  Feedback Video
                </p>
                <VideoPlaceholder
                  label="Wanessa Ghedini Correa — Unilever"
                  filename="feedback-wanessa.mp4"
                  aspect="aspect-video"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Footer nav ── */}
      <div className="border-t border-white/10 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/work"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            ← Back to Work
          </Link>
          <Link
            href="/work/design-systems-extended"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Next Project →
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const PDF_URL = "/case-studies/getmega/getmega-design-system.pdf";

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

const designSystemComponents = [
  { name: "Layout Rules", desc: "Responsive 12-column grid (960px normal, 1140px extended). Consistent placement for menu, nav bar, and content blocks.", pages: "42–49" },
  { name: "Button Guide", desc: "Primary, Secondary, and Delete button styles. Defined states: default, hover, loading, disabled.", pages: "50–54" },
  { name: "Color Rule", desc: "Full color palette covering brand, state (error, success, warning), neutral, and background colors.", pages: "55–62" },
  { name: "Iconography", desc: "Standardised icon set in consistent style and size rules across the entire platform.", pages: "63–67" },
  { name: "Text Format", desc: "Typography scale, font families, line heights, and hierarchy rules for every text element.", pages: "68–70" },
  { name: "Text Field", desc: "Input field states: default, active, error, correct, disabled — with helper text and label positioning.", pages: "71–78" },
  { name: "Select & Dropdown", desc: "Single and multi-select dropdown components with search, filtering, and disabled states.", pages: "79–84" },
  { name: "Progress Tracker", desc: "Step-by-step progress indicator with completed, current, and upcoming states using colour and icons.", pages: "85–86" },
  { name: "Checkbox Design", desc: "Checkbox states: unchecked, checked, pressed, checked-disabled, indeterminate.", pages: "87–88" },
  { name: "Tab Style", desc: "Tab navigation variants for separating major content sections, with active and inactive states.", pages: "89–90" },
  { name: "Tag Style", desc: "High-visibility tag components for labelling and categorisation with distinct colour usage.", pages: "91–93" },
  { name: "Toggle Rules", desc: "On/off toggle switches with clear state differentiation and disabled variants.", pages: "94–95" },
  { name: "Notifications", desc: "Section messages and notification banners for success, error, warning, and informational states.", pages: "96–101" },
  { name: "Side Screen & Pop-up", desc: "Modal and side panel components with correct sizing relative to the platform viewport.", pages: "102–106" },
  { name: "Tooltips", desc: "Contextual tooltip components with arrow direction variants and character limit guidance.", pages: "107–108" },
  { name: "Table Rules", desc: "Table spacing, expandable rows, alternating row colours, filters, and search bar integration.", pages: "109–112" },
  { name: "Lozenges", desc: "Status indicator pills for compact, inline status communication.", pages: "113–114" },
  { name: "Avatar", desc: "User avatar component with size variants, fallback initials, and status dot overlays.", pages: "115–117" },
  { name: "Sliders", desc: "Range slider components for numerical input with min/max labels and thumb styles.", pages: "118–119" },
  { name: "Pagination", desc: "Page navigation component with previous/next controls and page number display.", pages: "120–121" },
  { name: "Page Header", desc: "Standardised page title area with breadcrumb, action buttons, and filter slot.", pages: "122–124" },
  { name: "Badges", desc: "Notification badge overlays for count indicators on icons and avatar components.", pages: "125–126" },
  { name: "Loading Animation", desc: "Spinner and skeleton loading states to reduce perceived wait time and improve feedback.", pages: "127–129" },
];

const findings = [
  { area: "Layout", issue: "Doesn't follow any grid rules and is not responsive to different screen sizes." },
  { area: "Tables", issue: "Spacing structure lacks consistency across different pages." },
  { area: "Icons", issue: "Not standardised in style or size — inconsistent across the platform." },
  { area: "Modals", issue: "Pop-up sizing is incorrect and needs cross-referencing with other platforms." },
  { area: "Timeline", issue: "Needs more states: disabled, error, wrong, etc." },
  { area: "Calendars", issue: "Needs a full redesign for better UI and interaction usability." },
  { area: "Forms", issue: "Missing interaction states: error, correct, validation feedback." },
  { area: "Text", issue: "Hierarchy and sizes are inconsistent across the platform." },
  { area: "Tags", issue: "Colours are too light — not prominent enough to fulfil the tagging function." },
  { area: "Buttons", issue: "Sizes inconsistent, missing states: loading, hover, disabled." },
];

const pilots = [
  {
    name: "Task & Reward",
    desc: "A space where the Getmega team can create and manage tasks and rewards for players (cash goals, event participation, referrals, etc.).",
    why: "Focuses heavily on long form input — understanding form interactions was essential to the design system.",
    improvements: [
      "Break long forms into sections to reduce boredom",
      "Collapsable menus to reduce content overload",
      "Remove unnecessary UI like redundant breadcrumbs",
      "Short descriptions guiding users through each section",
      "Break down numerical inputs (e.g. milestone breakdown)",
      "Assist users with clear error messages",
      "Colour and icon-coded interactive timeline",
    ],
  },
  {
    name: "Collusion",
    desc: "Identifies misuse or fraud and enables the team to take action against offending players listed in a table.",
    why: "Table-heavy module — defining all interactive table patterns (expandable rows, filters, search) was critical.",
    improvements: [
      "Expandable rows for additional player information",
      "Proper row separation for readability",
      "Search bar and filters for easier navigation",
      "Improved colour usage within tables",
      "Bulk action feature for efficient moderation",
    ],
  },
  {
    name: "Pulse",
    desc: "Monthly pulse meetings between employees and managers to discuss problems, difficulties, and company performance.",
    why: "Introduced graph and data visualisation elements — key for the broader design system's data display rules.",
    improvements: [
      "Improved colour hierarchy for data clarity",
      "Developed diagrams to summarise table data",
      "Profile pictures for quick user reference",
      "Ability to hide/show columns for focused consumption",
      "Integrated NPS score tooltip with formula explanation",
      "Timeline graph in dropdown for additional context",
    ],
  },
];

const personas = [
  {
    name: "Mayank Kumar",
    age: 39,
    role: "CEO, Getmega",
    emoji: "🎯",
    bio: "Mayank is the founder of Getmega. Previously led Curefit. His passion for games drove him to create a gaming platform where people can play together and earn money.",
    goal: "Bring Getmega to an international level. First step: build the Getmega Internal Platform to unify all departments.",
    frustration: "Competing platforms are growing fast. Gambling regulations in India are tightening — going global is urgent.",
    quote: "Leader of Getmega. Motivational character & always driven to do more.",
  },
  {
    name: "Muktai Joshi",
    age: 37,
    role: "Lead Designer, Getmega",
    emoji: "✏️",
    bio: "Muktai is a perfectionist by heart. Her eye for detail misses nothing. She is a people's person who knows how to manage a team and bring out their true potential.",
    goal: "Come up with guides and rules as building blocks for the platform. Build a team that easily understands and follows these rules.",
    frustration: "The internal platform is a big project. Without a design system, keeping the design and development process smooth is nearly impossible.",
    quote: "Head designer at Getmega. Inspired by Japanese design culture & dog lover.",
  },
  {
    name: "Farahan Masqati",
    age: 28,
    role: "UX Designer, Getmega",
    emoji: "🖥️",
    bio: "Farahan has 4 years of digital platform design experience. He joined Getmega for his love of gaming and the new doors it would open.",
    goal: "Design a system that handles the UI interactions so he can focus his effort on the UX of the project.",
    frustration: "Managing both UI and UX of the project in a limited timeframe is overwhelming. He needs a visual designer and a proper system.",
    quote: "Loves to convert complex problems into beautiful and easy solutions.",
  },
];

export default function GetmegaPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ── Hero ── */}
      <div
        className="relative flex min-h-[65vh] items-end overflow-hidden pt-16"
        style={{ background: "#000000" }}
      >
        {/* Design system grid pattern */}
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full opacity-[0.05]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="ds-grid"
              x="0"
              y="0"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              {/* Column grid lines */}
              <line x1="0" y1="0" x2="0" y2="80" stroke="white" strokeWidth="0.4" />
              <line x1="20" y1="0" x2="20" y2="80" stroke="white" strokeWidth="0.2" />
              <line x1="40" y1="0" x2="40" y2="80" stroke="white" strokeWidth="0.2" />
              <line x1="60" y1="0" x2="60" y2="80" stroke="white" strokeWidth="0.2" />
              {/* Row lines */}
              <line x1="0" y1="0" x2="80" y2="0" stroke="white" strokeWidth="0.4" />
              <line x1="0" y1="20" x2="80" y2="20" stroke="white" strokeWidth="0.2" />
              <line x1="0" y1="40" x2="80" y2="40" stroke="white" strokeWidth="0.2" />
              <line x1="0" y1="60" x2="80" y2="60" stroke="white" strokeWidth="0.2" />
              {/* Component placeholder rects */}
              <rect x="5" y="5" width="30" height="10" rx="2" stroke="white" fill="none" strokeWidth="0.6" />
              <rect x="5" y="25" width="18" height="18" rx="9" stroke="white" fill="none" strokeWidth="0.6" />
              <rect x="45" y="25" width="30" height="6" rx="1" stroke="white" fill="none" strokeWidth="0.6" />
              <rect x="45" y="35" width="20" height="6" rx="1" stroke="white" fill="none" strokeWidth="0.6" />
              <rect x="5" y="50" width="10" height="10" rx="1" stroke="white" fill="none" strokeWidth="0.6" />
              <rect x="20" y="50" width="10" height="10" rx="1" stroke="white" fill="none" strokeWidth="0.6" />
              <rect x="35" y="50" width="10" height="10" rx="1" stroke="white" fill="none" strokeWidth="0.6" />
              <rect x="50" y="50" width="25" height="10" rx="5" stroke="white" fill="none" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ds-grid)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />

        <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden opacity-25 lg:opacity-35">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/thumbnails/getmega.png"
            alt="GETMEGA Design System"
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
              Design Systems · Internal Platform · M.Des Degree Project
            </span>
            <h1 className="font-[family-name:var(--font-instrument-serif)] text-5xl font-normal text-[var(--foreground)] md:text-7xl">
              GETMEGA Internal<br />Design System
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
              A complete UI design system — 23 component categories — built from scratch
              for GETMEGA&apos;s internal platform. Sponsored by Megashots Internet Pvt Ltd,
              developed as a Master of Design degree project at NID Bengaluru.
            </p>
            <div className="mt-8">
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Full Design System (PDF)
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Project Details ── */}
      <div className="border-b border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Client", value: "Megashots Internet Pvt Ltd (GETMEGA)" },
              { label: "Duration", value: "6 Months · Aug 2020 – Feb 2021" },
              { label: "My Role", value: "Interaction & Visual Designer" },
              { label: "Institution", value: "National Institute of Design, Bengaluru (M.Des)" },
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

      {/* ── About GETMEGA ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-start">
          <FadeUp>
            <SectionLabel>The Client</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Who is GETMEGA?
            </h2>
            <div className="mt-4 flex items-center gap-4">
              <span className="rounded-full bg-[var(--accent)]/20 px-3 py-1 text-sm font-semibold text-[var(--accent)]">
                ⭐ 4.7 Rating
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-[var(--muted)]">
                50M+ Downloads
              </span>
            </div>
            <p className="mt-6 leading-relaxed text-[var(--muted)]">
              GETMEGA is an RMG (Real Money Gaming) entertainment platform offering
              skill-based games. It brings the joy of gaming with the thrill of real
              money — delivering a unique entertainment experience across Cards, Casual,
              and Trivia game categories.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              Safety, trust, and fair play are at the core of the platform — equipped
              with an internationally certified Random Number Generator and 100%
              verified profiles.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h3 className="mb-4 font-semibold text-[var(--foreground)]">Game Categories</h3>
            <div className="space-y-4">
              {[
                { icon: "🃏", name: "Card Games", desc: "Poker and Rummy with certified RNG shuffle mechanics. Friendly for beginners and advanced players alike." },
                { icon: "🎮", name: "Casual Games", desc: "Carrom, Pool, and childhood favourites that let players relive memories while showcasing their skills." },
                { icon: "🧠", name: "Trivia Games", desc: "Quiz-based games across themes like maths and general knowledge — using mental skills to earn money." },
              ].map((cat) => (
                <div key={cat.name} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="text-2xl">{cat.icon}</span>
                  <div>
                    <h4 className="font-semibold text-[var(--foreground)]">{cat.name}</h4>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">{cat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Internal Platform ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>The Brief</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              The Internal Platform
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              As GETMEGA scales exponentially — including plans to expand internationally —
              it needed one smart system to connect all its products and departments.
            </p>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-3">
            <FadeUp>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                <h3 className="mb-3 font-semibold text-[var(--foreground)]">What it does</h3>
                <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">
                  A multi-functional software used by all departments — HR, Growth, Analytics —
                  to view and edit information that affects the GETMEGA platform.
                </p>
                <ul className="space-y-1.5">
                  {[
                    "Identify and act against potential fraudsters",
                    "Create offers for customers",
                    "Ensure seamless transactions",
                    "Schedule contests and tournaments",
                    "Track employee performance and HR functions",
                  ].map((fn) => (
                    <li key={fn} className="flex items-start gap-2 text-sm">
                      <span className="mt-1 text-[var(--accent)]">›</span>
                      <span className="text-[var(--muted)]">{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                <h3 className="mb-3 font-semibold text-[var(--foreground)]">Problem Statement</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  Designing a cohesive User Interface guidelines system for the internal
                  product of GETMEGA — ensuring consistency across all departments while
                  keeping the experience efficient, enjoyable, and scalable.
                </p>
                <div className="mt-4 rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 p-4">
                  <p className="text-sm font-semibold text-[var(--foreground)]">Objective</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Keep the experience consistent across all functions performed by various departments.
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.16}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full">
                <h3 className="mb-3 font-semibold text-[var(--foreground)]">Deliverables</h3>
                <ul className="space-y-2">
                  {[
                    "UI style-guide based on user personas",
                    "Complete UI library kit — form fields, widgets, iconography",
                    "Micro-interaction definitions",
                    "A sense of delight to decrease boredom and increase productivity",
                  ].map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm">
                      <span className="mt-1 text-[var(--accent)]">✓</span>
                      <span className="text-[var(--muted)]">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Research ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Research</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Understanding Design Systems
          </h2>
        </FadeUp>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeUp>
            <h3 className="mb-4 font-semibold text-[var(--foreground)]">Secondary Research — References</h3>
            <p className="mb-6 text-sm text-[var(--muted)]">
              Five world-class design systems were studied to understand best practices
              in component architecture, documentation, and scalability.
            </p>
            <div className="space-y-3">
              {[
                { name: "Apple HIG", desc: "Human Interface Guidelines for anyone building iOS apps — a gold standard for platform-specific design." },
                { name: "Polaris (Shopify)", desc: "E-commerce specific design system — built for its specific users and customers. A great example of audience-first thinking." },
                { name: "Material Design (Google)", desc: "Unified interface for Android and Google products like Gmail and Google Maps. Widely adopted beyond Google." },
                { name: "Atlassian Design System", desc: "Covers voice, tone, grammar, style, and UI components with clear, conversational language." },
                { name: "Lightning Design System (Salesforce)", desc: "Guidelines, components, accessibility standards, tokens, and icons — a comprehensive enterprise system." },
              ].map((ref) => (
                <div key={ref.name} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="mb-1 font-semibold text-sm text-[var(--foreground)]">{ref.name}</p>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">{ref.desc}</p>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h3 className="mb-4 font-semibold text-[var(--foreground)]">Primary Research — Stakeholder Interviews</h3>
            <p className="mb-6 text-sm text-[var(--muted)]">
              Conducted via Slack (the team&apos;s communication platform during COVID-19 remote work).
              3 stakeholders from different positions were interviewed.
            </p>
            <div className="space-y-4">
              {[
                { name: "Mayank (CEO)", frustration: "Slow production time & product launch", want: "Eliminate UI reviews", success: "Focus on correcting big problems instead of small ones" },
                { name: "Muktai (Design Head)", frustration: "Bad planning and deadline failure", want: "Preset & style guide to follow", success: "Faster designs & faster review time" },
                { name: "Vinil (UI/UX Design)", frustration: "Loads of work becoming overwhelming", want: "Templates — less UI work, more UX focus", success: "Streamlined workflow" },
              ].map((s) => (
                <div key={s.name} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="mb-2 font-semibold text-sm text-[var(--foreground)]">{s.name}</p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                    <div><span className="text-[var(--accent)]">Frustration: </span><span className="text-[var(--muted)]">{s.frustration}</span></div>
                    <div><span className="text-[var(--accent)]">Wants: </span><span className="text-[var(--muted)]">{s.want}</span></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Research Focus</p>
              <p className="text-sm text-[var(--muted)]">
                1. How to increase <strong className="text-[var(--foreground)]">transparency</strong> to supervise and organise information for customers and employees.
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                2. How to make a design system <strong className="text-[var(--foreground)]">scalable</strong> across every product an organisation produces.
              </p>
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
              Personas
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              The design system serves three types of internal users —
              each with different motivations, pain points, and relationships with the system.
            </p>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-3">
            {personas.map((p, i) => (
              <FadeUp key={p.name} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 h-full flex flex-col">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)]/15 text-2xl">
                      {p.emoji}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--foreground)]">{p.name}</h3>
                      <p className="text-xs text-[var(--muted)]">{p.age} · {p.role}</p>
                    </div>
                  </div>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-[var(--muted)]">{p.bio}</p>
                  <div className="space-y-3">
                    <div className="rounded-xl bg-[var(--accent)]/5 border border-[var(--accent)]/20 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] mb-1">Goal</p>
                      <p className="text-xs text-[var(--muted)]">{p.goal}</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)] mb-1">Frustration</p>
                      <p className="text-xs text-[var(--muted)]">{p.frustration}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interface Inventory & Findings ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Analysis</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Interface Inventory & Findings
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Before building the design system, an analysis of the existing platform broke
            down every screen into individual components to identify exactly what needed
            to be redesigned and standardised.
          </p>
        </FadeUp>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
          {findings.map((f, i) => (
            <FadeUp key={f.area} delay={i * 0.04}>
              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                <span className="mt-0.5 shrink-0 rounded-lg bg-[var(--accent)]/20 px-2 py-1 text-xs font-bold text-[var(--accent)]">
                  {f.area}
                </span>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{f.issue}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-6">
          <div className="rounded-2xl border border-white/10 bg-[var(--accent)]/5 p-6">
            <p className="font-semibold text-[var(--foreground)]">Overall Conclusion</p>
            <p className="mt-2 leading-relaxed text-[var(--muted)]">
              The UI needs a refreshed modern look and better interaction patterns to become
              more user-friendly. The design system must enforce consistency, scalability,
              and delight across every screen.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* ── Heat Map Priorities ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Kickoff Workshop</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              Team Heat Map — Priorities
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              After the research, a kickoff workshop gathered all stakeholders to vote on which
              design system deliverables were most important. Results were mapped into a heat map.
            </p>
          </FadeUp>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Sketch UI Files", priority: "Very Important", color: "border-[#ff4d4d]/40 bg-[#ff4d4d]/10", dot: "bg-[#ff4d4d]", desc: "A Sketch file for designers to pick and use components directly." },
              { label: "UI Document", priority: "Very Important", color: "border-[#ff8c00]/40 bg-[#ff8c00]/10", dot: "bg-[#ff8c00]", desc: "A document explaining how to use all components correctly." },
              { label: "Sketch Templates", priority: "Key", color: "border-[#ffd700]/40 bg-[#ffd700]/10", dot: "bg-[#ffd700]", desc: "A Sketch file for designers to pick screen-level templates." },
              { label: "Code for Components", priority: "Key", color: "border-[#ffd700]/40 bg-[#ffd700]/10", dot: "bg-[#ffd700]", desc: "A code library of every component for developer use." },
              { label: "Design System Online Platform", priority: "Key", color: "border-[#ffd700]/40 bg-[#ffd700]/10", dot: "bg-[#ffd700]", desc: "An online platform where everyone can access the design system." },
              { label: "Publish Official Book", priority: "Less Important", color: "border-white/10 bg-white/5", dot: "bg-[var(--muted)]", desc: "A published physical book version of the design system." },
              { label: "Sketch Plugin", priority: "Less Important", color: "border-white/10 bg-white/5", dot: "bg-[var(--muted)]", desc: "A plugin for Sketch giving direct access to the design system." },
            ].map((item, i) => (
              <FadeUp key={item.label} delay={i * 0.06}>
                <div className={`rounded-2xl border p-5 h-full ${item.color}`}>
                  <div className={`mb-3 h-2.5 w-2.5 rounded-full ${item.dot}`} />
                  <p className="mb-1 font-semibold text-sm text-[var(--foreground)]">{item.label}</p>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[var(--muted)]">{item.priority}</p>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pilot Project ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <FadeUp className="mb-12">
          <SectionLabel>Ideation</SectionLabel>
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Pilot Project — 3 Modules
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Before building the design system, I joined the UX team working closely with
            developers on three modules of the platform. Working on these first gave a
            deep understanding of interaction patterns that would inform the entire system.
          </p>
        </FadeUp>

        <div className="space-y-6">
          {pilots.map((pilot, i) => (
            <FadeUp key={pilot.name} delay={i * 0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
                <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
                  <div>
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                      Module {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mb-3 text-xl font-semibold text-[var(--foreground)]">{pilot.name}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{pilot.desc}</p>
                    <div className="rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] mb-1">Why this module?</p>
                      <p className="text-xs leading-relaxed text-[var(--muted)]">{pilot.why}</p>
                    </div>
                  </div>
                  <div>
                    <p className="mb-3 text-sm font-semibold text-[var(--foreground)]">UX Improvements Made</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {pilot.improvements.map((imp) => (
                        <div key={imp} className="flex items-start gap-2 text-sm">
                          <span className="mt-1 shrink-0 text-[var(--accent)]">✓</span>
                          <span className="text-[var(--muted)]">{imp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── Design System Showcase ── */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <FadeUp className="mb-12">
            <SectionLabel>Design System</SectionLabel>
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
              23 Component Categories
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--muted)]">
              The complete design system was documented across 87 pages — covering every
              component, rule, and interaction pattern needed to build the GETMEGA
              Internal Platform consistently and at scale.
            </p>
          </FadeUp>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {designSystemComponents.map((comp, i) => (
              <FadeUp key={comp.name} delay={(i % 6) * 0.05}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 h-full">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-sm text-[var(--foreground)]">{comp.name}</h3>
                    <span className="shrink-0 rounded-full border border-white/10 px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
                      p.{comp.pages}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">{comp.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* PDF CTA */}
          <FadeUp className="mt-12">
            <div className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-8 text-center">
              <h3 className="mb-2 text-xl font-semibold text-[var(--foreground)]">
                View the Full Design System
              </h3>
              <p className="mb-6 text-[var(--muted)]">
                The complete 136-page design system document — including all component specs,
                measurements, states, and guidelines — is available as a PDF.
              </p>
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Open GETMEGA Design System PDF
              </a>
              <p className="mt-3 text-xs text-[var(--muted)]">
                Opens in a new tab · 136 pages · M.Des Degree Project, NID Bengaluru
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

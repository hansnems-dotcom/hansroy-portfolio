"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BEHANCE_URL = "https://www.behance.net/gallery/87416105/MIG%28motivate-inspire-grow%29";
const TEAL = "#00BCD4";
const TEAL_LIGHT = "#26C6DA";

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
    <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: TEAL }}>
      {children}
    </span>
  );
}

const researchFindings = [
  { rank: 1, label: "Motivation", width: "w-full", shade: "bg-[#0097A7]" },
  { rank: 2, label: "Information", width: "w-[90%]", shade: "bg-[#00ACC1]" },
  { rank: 3, label: "Instructor", width: "w-[78%]", shade: "bg-[#00BCD4]" },
  { rank: 4, label: "Infrastructure", width: "w-[65%]", shade: "bg-[#26C6DA]" },
  { rank: 5, label: "Healthy Food", width: "w-[55%]", shade: "bg-[#4DD0E1]" },
  { rank: 6, label: "Medical Assistant", width: "w-[46%]", shade: "bg-[#80DEEA]" },
  { rank: 7, label: "Activities", width: "w-[40%]", shade: "bg-[#B2EBF2]" },
];

const personas = [
  {
    name: "Arjun",
    role: "The Fitness Enthusiast",
    img: "/case-studies/making-nid-healthier/persona-athlete.png",
    age: "22",
    bg: "#FFF8E1",
    goal: "Wants to organise fitness sessions for batchmates and build a campus fitness community.",
    pain: "No centralised platform to coordinate sessions, find participants, or track progress.",
    quote: "\"If my friends knew when I was working out, they'd join me every time.\"",
  },
  {
    name: "Priya",
    role: "The Motivated Student",
    img: "/case-studies/making-nid-healthier/persona-student.png",
    age: "20",
    bg: "#E0F7FA",
    goal: "Wants to build a healthier routine but struggles with consistency without peer motivation.",
    pain: "Lacks accountability, doesn't know about campus resources, gets demotivated alone.",
    quote: "\"I'd go to the gym more if I knew someone was going with me.\"",
  },
  {
    name: "Dr. Mehta",
    role: "The Professional",
    img: "/case-studies/making-nid-healthier/persona-professional.png",
    age: "38",
    bg: "#EDE7F6",
    goal: "Wants to share health knowledge and guidance with the NID student community.",
    pain: "No efficient channel to reach students; information gets lost in generic campus notices.",
    quote: "\"Students need accessible, trusted health guidance — not just gym tips.\"",
  },
];

const platformPillars = [
  {
    icon: "💬",
    title: "Communication Platform",
    items: ["NID Students sharing fitness knowledge", "Medical Professionals sharing health info", "Fitness Professionals organising sessions"],
  },
  {
    icon: "📅",
    title: "Calendar",
    items: ["View & plan fitness sessions", "Option to attend or decline sessions", "Organise your own sessions"],
  },
  {
    icon: "👤",
    title: "User Profile",
    items: ["Personal details & NID info", "Rewards & achievements", "Track progress & session history"],
  },
];

const features = [
  {
    gif: "/case-studies/making-nid-healthier/feature-splash.gif",
    title: "Splash & Sign In",
    desc: "On onboarding, users choose between a Participant or Professional role — unlocking a tailored experience based on their relationship with campus fitness.",
    tag: "Onboarding",
  },
  {
    gif: "/case-studies/making-nid-healthier/feature-login.gif",
    title: "Accessing the Menu",
    desc: "The main menu provides access to the user's profile, calendar, portal, chat room, and the social posts feed — all the key touchpoints in one place.",
    tag: "Navigation",
  },
  {
    gif: "/case-studies/making-nid-healthier/feature-attend.gif",
    title: "Attend a Session",
    desc: "Users can browse and attend fitness sessions organised by their friends. They receive a reward for attending their very first session — reinforcing the habit.",
    tag: "Social Fitness",
  },
  {
    gif: "/case-studies/making-nid-healthier/feature-create.gif",
    title: "Create a Session",
    desc: "Any user can create their own fitness session for friends to join. The organiser earns rewards when friends attend, creating a cycle of mutual motivation.",
    tag: "Community",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* ─── Hero ─── */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
        {/* Teal glow gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(ellipse 70% 60% at 50% 20%, ${TEAL}18 0%, transparent 65%)` }}
        />

        {/* Subtle bubble SVG pattern */}
        <div className="pointer-events-none absolute inset-0">
          <svg className="h-full w-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="bubbles" width="200" height="200" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="30" fill="none" stroke={TEAL} strokeWidth="1.5" />
                <circle cx="40" cy="40" r="55" fill="none" stroke={TEAL} strokeWidth="0.8" />
                <circle cx="160" cy="130" r="22" fill="none" stroke={TEAL} strokeWidth="1.5" />
                <circle cx="160" cy="130" r="40" fill="none" stroke={TEAL} strokeWidth="0.8" />
                <circle cx="100" cy="180" r="10" fill={TEAL} opacity="0.5" />
                <circle cx="170" cy="30" r="6" fill={TEAL} opacity="0.4" />
                <circle cx="15" cy="150" r="8" fill={TEAL} opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#bubbles)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          {/* Badges */}
          <FadeUp>
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              {["UI/UX Design", "Mobile App", "Social Fitness", "Adobe XD", "NID Bangalore", "2019"].map((tag) => (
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
          <FadeUp delay={0.08}>
            <h1 className="mb-2 text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Making NID
            </h1>
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight md:text-7xl" style={{ color: TEAL }}>
              Healthier
            </h1>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p className="mx-auto mb-4 max-w-xl text-base font-semibold uppercase tracking-widest" style={{ color: TEAL }}>
              MIG — Motivate · Inspire · Grow
            </p>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-white/60 md:text-xl">
              A social fitness app designed for the NID Bangalore campus community — connecting students, coaches, and health professionals to build a culture of wellness through peer motivation.
            </p>
          </FadeUp>

          {/* Behance link */}
          <FadeUp delay={0.22}>
            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/70 transition-all hover:border-[#00BCD4]/40 hover:bg-[#00BCD4]/10 hover:text-[#00BCD4]"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View on Behance
            </a>
          </FadeUp>

          {/* Hero phone */}
          <FadeUp delay={0.3}>
            <div className="mt-14">
              <img
                src="/case-studies/making-nid-healthier/hero-phone.jpg"
                alt="MIG app splash screen on iPhone"
                className="mx-auto w-full max-w-xs object-contain drop-shadow-2xl md:max-w-sm"
                style={{ filter: `drop-shadow(0 30px 60px ${TEAL}30)` }}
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
              { label: "Category", value: "UI/UX Design" },
              { label: "Tools", value: "Adobe XD · Ps · Ai · Ae" },
              { label: "Institution", value: "NID Bangalore" },
              { label: "Year", value: "2019" },
            ].map((d) => (
              <div key={d.label} className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
                <p className="mb-1 text-xs uppercase tracking-widest text-white/30">{d.label}</p>
                <p className="text-sm font-semibold text-white">{d.value}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* ─── Brand Banner ─── */}
      <section className="py-0">
        <FadeUp>
          <div className="overflow-hidden">
            <img
              src="/case-studies/making-nid-healthier/brand-banner.jpg"
              alt="MIG — Motivate Inspire Grow brand banner"
              className="w-full object-cover"
              style={{ maxHeight: 280 }}
            />
          </div>
        </FadeUp>
      </section>

      {/* ─── Overview ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <FadeUp>
              <SectionLabel>The Problem</SectionLabel>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">NID students weren&apos;t living healthy</h2>
              <p className="leading-relaxed text-white/60">
                The National Institute of Design is an intense, deadline-driven environment. Despite a gym and sports facilities on campus, student engagement with fitness was low — not because students didn&apos;t want to be healthy, but because they lacked motivation, community, and accessible information.
              </p>
              <p className="mt-4 leading-relaxed text-white/60">
                Research showed that students were most motivated by their peers. If a friend was working out, they&apos;d join. If a professional was sharing a health tip, they&apos;d read it. The missing piece was a connected platform.
              </p>
            </FadeUp>
            <FadeUp delay={0.12}>
              <SectionLabel>The Solution</SectionLabel>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">MIG — a social fitness ecosystem</h2>
              <p className="leading-relaxed text-white/60">
                MIG (Motivate, Inspire, Grow) is a mobile app designed to embed fitness into the social fabric of NID campus life. It connects students with each other and with health and fitness professionals — creating a loop of peer motivation, expert guidance, and trackable progress.
              </p>
              <p className="mt-4 leading-relaxed text-white/60">
                The core mechanic is simple: create or join a fitness session, earn rewards for participating, and build healthy streaks with your community.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ─── Research ─── */}
      <section className="bg-[#060606] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>Research Findings</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">What drives students to be healthy?</h2>
            <p className="mb-12 max-w-2xl leading-relaxed text-white/50">
              Interviews and surveys across NID Bangalore revealed a clear hierarchy of factors students considered most important for living healthily on campus.
            </p>
          </FadeUp>

          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            {/* Bar chart visual */}
            <FadeUp delay={0.05}>
              <div className="space-y-3">
                {researchFindings.map((item, i) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="w-6 shrink-0 text-xs text-white/30">{String(item.rank).padStart(2, "0")}</span>
                    <div className="flex-1">
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-sm font-medium text-white/80">{item.label}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: item.width.replace("w-[", "").replace("]", "").replace("w-full", "100%") }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: i * 0.07 }}
                          className={`h-full rounded-full ${item.shade}`}
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <p className="pt-2 text-xs text-white/30">Priority order based on student survey (FIRST → LAST)</p>
              </div>
            </FadeUp>

            {/* Research image */}
            <FadeUp delay={0.1}>
              <div className="overflow-hidden rounded-3xl border border-white/5 bg-white p-6">
                <img
                  src="/case-studies/making-nid-healthier/research-chart.png"
                  alt="Research findings bar chart"
                  className="w-full object-contain"
                />
              </div>
              <div className="mt-6 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                <div className="mb-3 flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full" style={{ backgroundColor: TEAL }} />
                  <p className="text-sm leading-relaxed text-white/60">
                    <strong className="text-white">Key insight:</strong> Motivation was ranked the #1 factor — significantly ahead of infrastructure and equipment. This validated the core design hypothesis: a social motivation layer would drive more fitness engagement than any facility upgrade.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ─── Personas ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>User Personas</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Who uses MIG?</h2>
            <p className="mb-12 max-w-2xl leading-relaxed text-white/50">
              Three distinct user types emerged from research — each with unique goals, pain points, and motivations for engaging with campus health.
            </p>
          </FadeUp>
          <div className="grid gap-6 md:grid-cols-3">
            {personas.map((p, i) => (
              <FadeUp key={p.name} delay={i * 0.1}>
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02]">
                  <div className="flex items-center gap-4 p-6 pb-0">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white p-2">
                      <img src={p.img} alt={p.name} className="h-full w-full object-contain" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-white">{p.name}</p>
                      <p className="text-sm" style={{ color: TEAL }}>{p.role}</p>
                      <p className="text-xs text-white/30">Age {p.age}</p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/30">Goal</p>
                      <p className="text-sm leading-relaxed text-white/60">{p.goal}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/30">Pain Point</p>
                      <p className="text-sm leading-relaxed text-white/60">{p.pain}</p>
                    </div>
                    <div className="mt-auto rounded-xl border border-white/5 bg-white/[0.03] p-3">
                      <p className="text-sm italic text-white/50">{p.quote}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Platform Architecture ─── */}
      <section className="bg-[#060606] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>Platform Architecture</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Three pillars of the MIG platform</h2>
            <p className="mb-12 max-w-2xl leading-relaxed text-white/50">
              MIG is structured around three core modules — each serving a distinct function in the community fitness ecosystem.
            </p>
          </FadeUp>

          <div className="grid gap-6 md:grid-cols-3">
            {platformPillars.map((pillar, i) => (
              <FadeUp key={pillar.title} delay={i * 0.09}>
                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:border-[#00BCD4]/20 hover:bg-[#00BCD4]/[0.03]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00BCD4]/10 text-2xl">
                    {pillar.icon}
                  </div>
                  <h3 className="mb-4 font-semibold text-white">{pillar.title}</h3>
                  <ul className="space-y-2">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-white/50">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: TEAL }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Architecture diagram */}
          <FadeUp delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-3xl border border-white/5 bg-white p-6">
              <img
                src="/case-studies/making-nid-healthier/platform-architecture.jpg"
                alt="MIG platform architecture diagram"
                className="mx-auto w-full max-w-md object-contain"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── All Screens ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>App Screens</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">A connected fitness experience</h2>
            <p className="mb-10 max-w-2xl leading-relaxed text-white/50">
              Five key screens make up the MIG experience — each designed to reinforce community, visibility, and positive health habits.
            </p>
          </FadeUp>
          <FadeUp delay={0.06}>
            <div className="overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-2">
              <img
                src="/case-studies/making-nid-healthier/screens-overview.jpg"
                alt="MIG app — Posts, Profile, Calendar, Chat Room, and Portal screens"
                className="w-full rounded-2xl object-contain"
              />
            </div>
            <p className="mt-3 text-center text-xs text-white/30">
              Posts · Profile · Calendar · Chat Room · Portal — the five core modules
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ─── Key Features (GIFs) ─── */}
      <section className="bg-[#060606] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>Key Features</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">How the app works</h2>
            <p className="mb-12 max-w-2xl leading-relaxed text-white/50">
              Four core interaction flows form the backbone of the MIG experience — from first sign-in to creating and joining fitness sessions.
            </p>
          </FadeUp>

          <div className="grid gap-8 md:grid-cols-2">
            {features.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.08}>
                <div className="group overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] transition-all hover:border-[#00BCD4]/20">
                  <div className="overflow-hidden bg-white">
                    <img
                      src={f.gif}
                      alt={f.title}
                      className="w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                        style={{ backgroundColor: `${TEAL}20`, color: TEAL }}
                      >
                        {f.tag}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-white">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-white/50">{f.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Diet Planning Flow ─── */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel>Diet Planning</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Plan your meals, fuel your sessions</h2>
            <p className="mb-10 max-w-2xl leading-relaxed text-white/50">
              Users can create custom diet plans or choose pre-defined meal plans tailored to their fitness goal. The app acts as a meal-time reminder — connecting nutrition with session planning for a holistic health experience.
            </p>
          </FadeUp>
          <FadeUp delay={0.06}>
            <div className="overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-2">
              <img
                src="/case-studies/making-nid-healthier/diet-flow.jpg"
                alt="MIG diet planning circular flow — multiple screens showing meal planning"
                className="w-full rounded-2xl object-contain"
              />
            </div>
            <p className="mt-3 text-center text-xs text-white/30">
              Diet planning flow — create, customise, and get reminded of your meal plan
            </p>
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
                title: "Social Mechanics Drive Behaviour",
                body: "The research confirmed what the design intuited: people are far more likely to adopt healthy behaviours when they can see friends doing the same. Social visibility is a design feature, not just a bonus.",
              },
              {
                n: "02",
                title: "Reward Systems Need to Feel Earned",
                body: "Designing the rewards system required careful balancing — rewards had to feel meaningful without turning the app into a gamification gimmick. Anchoring rewards to real social actions (attending a friend's session) kept them authentic.",
              },
              {
                n: "03",
                title: "Role-Based Onboarding Matters",
                body: "Asking users to identify as Participant or Professional at sign-up was a crucial design decision. It immediately personalised the experience and set expectations — professionals see content-sharing tools, students see discovery and social features.",
              },
              {
                n: "04",
                title: "Community Infrastructure Unlocks Individual Goals",
                body: "Individual wellness goals are hard to sustain alone. By designing a platform that made community fitness visible and easy to join, MIG lowered the barrier to action — showing that infrastructure design can shift culture.",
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
              className="inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ backgroundColor: TEAL }}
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

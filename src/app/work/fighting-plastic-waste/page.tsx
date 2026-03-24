"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const GREEN = "#2d7a4f";
const GREEN_LIGHT = "#4ade80";
const BRAND_DARK = "#1f213b";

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

function SectionLabel({ children, green }: { children: React.ReactNode; green?: boolean }) {
  return (
    <span
      className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em]"
      style={{ color: green ? GREEN_LIGHT : "var(--accent)" }}
    >
      {children}
    </span>
  );
}

function StatCard({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6 text-center">
      <p className="text-3xl font-bold text-green-400">{value}</p>
      <p className="mt-1 text-sm font-semibold text-white">{label}</p>
      {sub && <p className="mt-1 text-xs text-white/50">{sub}</p>}
    </div>
  );
}

const personas = [
  {
    name: "Sandeep Kumar",
    age: 56,
    role: "Plastic Industrialist",
    location: "Mumbai",
    status: "Married",
    traits: ["Hard-working", "Leadership", "Achievement-driven"],
    goal: "Start recycling plastic to make his industry look sustainable — needs qualified people and new machinery.",
    frustration: "Negative public image being created around the plastic industry.",
    quote: "How will I change people's minds about the plastic industry?",
    color: "border-blue-500/30 bg-blue-500/5",
    accent: "text-blue-400",
    icon: "🏭",
  },
  {
    name: "Sana",
    age: 29,
    role: "Recycling Company Owner",
    location: "Pune",
    status: "Single",
    traits: ["Passionate", "Determined", "Environmentalist"],
    goal: "Correct the way people throw their waste and dream of a pollution-free India.",
    frustration: "Spends too much money on manually segregating waste because the public won't follow disposal rules.",
    quote: "I believe Indian people will realise their mistake about nature.",
    color: "border-green-500/30 bg-green-500/5",
    accent: "text-green-400",
    icon: "♻️",
  },
  {
    name: "Rajesh Malou",
    age: 27,
    role: "Mall Operations Manager",
    location: "Bengaluru",
    status: "Single",
    traits: ["Friendly", "Responsible", "Empathetic"],
    goal: "Protect the health of his 30 staff members who burn toxic plastic waste on-site.",
    frustration: "Workers developing lung disease, cancers and asthma from burning mixed waste including plastics.",
    quote: "I feel bad for the health of my people.",
    color: "border-orange-500/30 bg-orange-500/5",
    accent: "text-orange-400",
    icon: "🏪",
  },
];

const appFlows = [
  {
    step: "01",
    title: "Find a BINX Bin",
    desc: "Users open the BINX app and can scan their surroundings to detect the nearest bin, let the app auto-detect bins in the area, or navigate to one via a Google Maps-style route.",
    icon: "📍",
    features: ["AR Scan surroundings", "Auto-detect nearby bins", "Turn-by-turn navigation"],
  },
  {
    step: "02",
    title: "Connect & Deposit",
    desc: "At the bin, users activate the in-app scanner, locate the QR code on the machine to sync their phone to it, then deposit their PET bottles through the opening slot.",
    icon: "📱",
    features: ["QR code sync", "Bottle slot deposit", "Crush mechanism maximises capacity"],
  },
  {
    step: "03",
    title: "Earn BINX Credits",
    desc: "Each bottle disposed earns 10 BINX credits. Credits accumulate in the app and can be exchanged for real money — 30 credits equals ₹5. Progress graphs track monthly activity.",
    icon: "💳",
    features: ["1 bottle = 10 credits", "30 credits = ₹5", "Monthly progress tracking"],
  },
  {
    step: "04",
    title: "Location Notifications",
    desc: "When a user enters a zone where BINX bins are installed (such as a mall or supermarket), the app sends a push notification reminding them to dispose of any bottles on hand.",
    icon: "🔔",
    features: ["Geo-fenced zones", "Smart reminders", "Opt-in push notifications"],
  },
];

const extraFeatures = [
  {
    title: "BINX Play",
    icon: "🎮",
    color: "border-purple-500/30 bg-purple-500/5",
    accent: "text-purple-400",
    desc: "A gamified betting feature where multiple users wager BINX credits against each other on who can dispose the most bottles within a set time. Transforms recycling from a chore into a competitive activity.",
  },
  {
    title: "BINX Care",
    icon: "🌱",
    color: "border-green-500/30 bg-green-500/5",
    accent: "text-green-400",
    desc: "A crowdfunding platform within BINX, exclusively for environmental projects. Users can donate BINX credits to support inventors and entrepreneurs solving environmental problems. Government bodies can also fund projects here.",
  },
  {
    title: "BINX Store",
    icon: "🛒",
    color: "border-teal-500/30 bg-teal-500/5",
    accent: "text-teal-400",
    desc: "An eco-product marketplace within the app. Merchants sell solar water heaters, composting equipment, LED bulbs, garden tools and other sustainable products. BINX takes a percentage of each sale as revenue.",
  },
];

const stakeholders = [
  { label: "General Public", icon: "👥", desc: "Dispose bottles at BINX bins, earn credits, exchange for money." },
  { label: "Beverage Companies", icon: "🥤", desc: "Coca-Cola, Nestlé, PepsiCo fund the credit rewards as CSR / plastic responsibility." },
  { label: "Recycling Factories", icon: "🏭", desc: "Collect the sorted PET bottles from BINX bins — quality segregated plastic, ready to process." },
  { label: "Government / Municipality", icon: "🏛️", desc: "Co-fund the system as a smart city initiative; BINX helps meet recycling targets." },
  { label: "Sponsors", icon: "🤝", desc: "Swiggy, Zomato, BookMyShow and restaurant chains redeem credits as vouchers to drive footfall." },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#080f0a]">

      {/* ── Hero ── */}
      <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden">
        {/* Nature / leaf SVG pattern */}
        <div className="pointer-events-none absolute inset-0">
          <svg className="h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="leaves" width="120" height="120" patternUnits="userSpaceOnUse">
                {/* Leaf shapes */}
                <path d="M30,10 Q50,0 60,20 Q70,40 50,50 Q30,60 20,40 Q10,20 30,10Z" fill="none" stroke="#4ade80" strokeWidth="1" />
                <path d="M90,60 Q110,50 120,70 Q130,90 110,100 Q90,110 80,90 Q70,70 90,60Z" fill="none" stroke="#4ade80" strokeWidth="1" />
                <circle cx="60" cy="60" r="3" fill="#4ade80" />
                <circle cx="15" cy="90" r="2" fill="#4ade80" />
                <circle cx="105" cy="20" r="2.5" fill="#4ade80" />
                {/* Bottle outline */}
                <rect x="52" y="85" width="16" height="24" rx="3" fill="none" stroke="#4ade80" strokeWidth="0.8" />
                <rect x="55" y="80" width="10" height="8" rx="2" fill="none" stroke="#4ade80" strokeWidth="0.8" />
                {/* Recycle arrows */}
                <path d="M5,40 Q8,35 12,38 L10,42 Q8,38 5,40Z" fill="#4ade80" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#leaves)" />
          </svg>
        </div>

        {/* Green glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-600 opacity-[0.07] blur-[140px]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080f0a]/70 via-transparent to-[#080f0a]" />

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 lg:flex-row lg:items-center">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <FadeUp>
              <SectionLabel green>UI/UX Design · Systems Thinking · Product Design</SectionLabel>
              <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
                Fighting<br />Plastic Waste
              </h1>
              <p className="mt-4 text-xl font-semibold text-green-400">BINX — The Smart Bottle Bin</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                A systems-design approach to India&rsquo;s plastic bottle crisis — a smart bin hardware product
                paired with a mobile app that rewards users with real money for recycling, making the right
                behaviour the easy and profitable behaviour.
              </p>
            </FadeUp>
            <FadeUp delay={0.15} className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              {["Interaction Design", "UX Research", "Product Design", "Branding"].map((tag) => (
                <span key={tag} className="rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-300">
                  {tag}
                </span>
              ))}
            </FadeUp>
          </div>

          {/* Hero product image */}
          <FadeUp delay={0.2} className="flex-1">
            <img
              src="/case-studies/fighting-plastic-waste/hero.jpg"
              alt="BINX Smart Bin and App"
              className="w-full max-w-lg mx-auto drop-shadow-2xl"
            />
          </FadeUp>
        </div>
      </section>

      {/* ── Project Details ── */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <FadeUp>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { label: "Course", value: "DP3 — Systems Approach" },
              { label: "Faculty", value: "Mamata Rao & Jagriti Galphade" },
              { label: "Domain", value: "Waste Management" },
              { label: "Category", value: "UI/UX + Product Design" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-green-500/20 bg-green-500/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-green-400">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* ── Chapter 01: The Problem ── */}
      <section className="bg-[#0a120c] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel green>Chapter 01</SectionLabel>
            <h2 className="text-3xl font-bold text-white">Understanding the Reality of Plastic Waste</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The project began with a deep research phase into India&rsquo;s plastic waste crisis — exploring
              production volumes, mismanagement rates, environmental impact, and the gap between what is produced
              and what is actually recycled.
            </p>
          </FadeUp>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <FadeUp delay={0.05}><StatCard value="335M" label="Tonnes of plastic produced globally per year" sub="2017, up from near zero in 1950" /></FadeUp>
            <FadeUp delay={0.1}><StatCard value="26,000T" label="Plastic waste generated in India per day" sub="India is 15th biggest polluter globally" /></FadeUp>
            <FadeUp delay={0.15}><StatCard value="Only 60%" label="Of India's plastic waste is recycled" sub="9 million tonnes generated per year" /></FadeUp>
            <FadeUp delay={0.2}><StatCard value="8M T/yr" label="Plastic entering the world's oceans" sub="Affecting 344+ marine species" /></FadeUp>
          </div>

          {/* Research areas */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: "🌏",
                title: "India's Position",
                items: [
                  "2nd most populated country (17.1% of world)",
                  "Plastic industry: ₹1,10,000 Cr, 30,000+ units",
                  "4M+ people employed in plastics",
                  "Delhi: highest plastic waste in India",
                  "Mumbai, Kerala seas among world's most polluted",
                ],
              },
              {
                icon: "🔄",
                title: "The Recycling Gap",
                items: [
                  "13M tonnes of plastic consumed per year",
                  "9M tonnes of waste generated",
                  "60% recycled — 40% landfilled or littered",
                  "India & South Asia: 15.9% of global mismanaged waste",
                  "80–90% of waste in South Asia improperly disposed",
                ],
              },
              {
                icon: "🐠",
                title: "Environmental Impact",
                items: [
                  "344+ marine species affected by entanglement",
                  "233+ marine species affected by ingestion",
                  "Microplastics in mussels, fish, and human food chains",
                  "Landfill gas: 90–98% CO₂ and methane",
                  "99.5M tonnes of coastal plastic at ocean-risk per year",
                ],
              },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-green-500/20 bg-white/[0.03] p-6 h-full">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="text-base font-bold text-white mb-4">{item.title}</h3>
                  <ul className="space-y-2">
                    {item.items.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-white/60">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Singapore case study callout */}
          <FadeUp delay={0.1} className="mt-8">
            <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className="text-3xl">🇸🇬</span>
                <div>
                  <h3 className="text-lg font-bold text-white">Singapore: A Benchmark in Waste Management</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    Singapore&rsquo;s waste system was studied as a best-in-class model: waste-to-energy incineration
                    reduces volume by 90%, recovers electricity, and ash is barged to Semakau Landfill. The key lesson —
                    successful waste management requires alignment between government, private sector, and the public.
                    Singapore recycles 99% of construction waste but only 22% of domestic waste, proving that
                    behaviour change remains the hardest challenge even in advanced systems.
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 02: Design Brief ── */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeUp>
            <SectionLabel green>Chapter 02</SectionLabel>
            <h2 className="text-3xl font-bold text-white">Defining the Brief</h2>
          </FadeUp>
          <FadeUp delay={0.1} className="mt-8">
            <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-green-400 mb-4">Research Conclusion & Design Brief</p>
              <blockquote className="text-xl font-semibold text-white leading-relaxed border-l-4 border-green-400 pl-6">
                &ldquo;Rethink a new way to encourage people to dispose of plastic in the right way. Bring a smart city initiative and use smart technology to improve the system. Build a platform where authorities can join forces to avoid waste ending up in our environment.&rdquo;
              </blockquote>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "Make people dispose of plastic in the right way",
                  "Design a rewarding system to keep public engagement",
                  "Identify hotspot places where intervention is necessary",
                  "Help ease the segregation of plastic bottle waste",
                ].map((c) => (
                  <div key={c} className="flex items-start gap-2 text-sm text-white/70">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 03: Personas ── */}
      <section className="bg-[#0a120c] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel green>Chapter 03</SectionLabel>
            <h2 className="text-3xl font-bold text-white">User Personas</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              Three stakeholders were identified across the plastic waste ecosystem — a manufacturer,
              a recycler, and a facilities manager — each with distinct pain points and motivations.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {personas.map((p, i) => (
              <FadeUp key={p.name} delay={i * 0.1}>
                <div className={`rounded-2xl border ${p.color} p-6 h-full flex flex-col`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{p.icon}</span>
                    <div>
                      <h3 className={`text-base font-bold text-white`}>{p.name}</h3>
                      <p className="text-xs text-white/50">{p.role} · {p.age} · {p.location}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.traits.map((t) => (
                      <span key={t} className={`rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs ${p.accent}`}>{t}</span>
                    ))}
                  </div>

                  <div className="space-y-4 flex-1">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-1">Goal</p>
                      <p className="text-sm text-white/70">{p.goal}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-1">Frustration</p>
                      <p className="text-sm text-white/70">{p.frustration}</p>
                    </div>
                  </div>

                  <blockquote className={`mt-4 border-l-2 pl-3 text-sm italic ${p.accent} border-current opacity-80`}>
                    &ldquo;{p.quote}&rdquo;
                  </blockquote>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Stakeholder ecosystem */}
          <FadeUp delay={0.1} className="mt-12">
            <h3 className="text-lg font-bold text-white mb-6">The Stakeholder Ecosystem</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {stakeholders.map((s, i) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <p className="text-sm font-semibold text-white">{s.label}</p>
                  <p className="mt-1 text-xs text-white/50">{s.desc}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 04: The BINX Solution ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel green>Chapter 04</SectionLabel>
            <h2 className="text-3xl font-bold text-white">The Solution — Introducing BINX</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              BINX is a whole system of its own — a smart bin hardware product paired with a mobile app.
              Together they create a closed loop: deposit bottles → earn credits → exchange for real money,
              while the bins channel segregated PET plastic directly to recycling factories.
            </p>
          </FadeUp>

          {/* Product hero */}
          <FadeUp delay={0.1} className="mt-12">
            <div className="rounded-2xl border border-green-500/20 bg-white/[0.03] overflow-hidden">
              <div className="flex items-center justify-center bg-white/5 p-8 sm:p-12">
                <img
                  src="/case-studies/fighting-plastic-waste/hero.jpg"
                  alt="BINX Smart Bin and App Ecosystem"
                  className="max-h-[540px] w-full object-contain"
                />
              </div>
              <div className="border-t border-white/10 p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-green-400">Product Overview</p>
                <h3 className="mt-1 text-lg font-bold text-white">BINX Bin + BINX App — The Complete Ecosystem</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  The BINX Bin is a smart kiosk installed in public spaces — malls, supermarkets, campuses,
                  and beaches. Users connect through the BINX app via QR code and deposit PET bottles into
                  the slot. The bin&rsquo;s internal crushing mechanism compresses bottles to maximise capacity.
                  Every deposit is instantly tracked and credited in the app.
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Credit system */}
          <FadeUp delay={0.1} className="mt-8">
            <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-5">The BINX Credit System</p>
              <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                <div className="flex flex-col items-center rounded-2xl border border-green-500/30 bg-green-500/10 px-8 py-5">
                  <span className="text-3xl">🍶</span>
                  <p className="mt-2 text-2xl font-bold text-green-400">1 Bottle</p>
                  <p className="text-xs text-white/50">disposed in BINX bin</p>
                </div>
                <div className="text-2xl text-green-400 font-bold">→</div>
                <div className="flex flex-col items-center rounded-2xl border border-green-500/30 bg-green-500/10 px-8 py-5">
                  <span className="text-3xl">⭐</span>
                  <p className="mt-2 text-2xl font-bold text-green-400">10 Credits</p>
                  <p className="text-xs text-white/50">earned instantly</p>
                </div>
                <div className="text-2xl text-green-400 font-bold">→</div>
                <div className="flex flex-col items-center rounded-2xl border border-green-500/30 bg-green-500/10 px-8 py-5">
                  <span className="text-3xl">💰</span>
                  <p className="mt-2 text-2xl font-bold text-green-400">₹5</p>
                  <p className="text-xs text-white/50">per 30 credits</p>
                </div>
              </div>
              <p className="mt-6 text-sm text-white/60">
                Credits are funded by a coalition of beverage companies (Coca-Cola, Nestlé, PepsiCo),
                government/municipality bodies, and recycling factories — all of whom benefit from higher
                quality sorted plastic feedstock and a cleaner public environment.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 05: Branding ── */}
      <section className="bg-[#0a120c] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel green>Chapter 05</SectionLabel>
            <h2 className="text-3xl font-bold text-white">Brand Identity</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The BINX visual identity was designed to communicate nature, technology, and reward — an approachable,
              modern system that makes recycling feel like a benefit rather than a duty.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Logo */}
            <FadeUp delay={0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-4">Logotype</p>
                <div className="rounded-xl bg-[#1f213b] flex items-center justify-center py-10 px-6 mb-4">
                  <div className="text-center">
                    <p className="text-5xl font-black tracking-tight text-white" style={{ fontFamily: "system-ui, sans-serif", letterSpacing: "-0.02em" }}>BINX</p>
                    <p className="text-xs text-white/40 mt-2">Trueno Black (Modified)</p>
                  </div>
                </div>
                <p className="text-sm text-white/60">
                  The wordmark uses Trueno Black — custom kerning, adjusted letter heights, and curved
                  endpoints for visual balance. <strong className="text-white">The &ldquo;X&rdquo; marks the location</strong> — a direct reference
                  to the app&rsquo;s core function of locating the nearest BINX bin.
                </p>
              </div>
            </FadeUp>

            {/* Colors */}
            <FadeUp delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-4">Colour Palette</p>
                <div className="space-y-3">
                  {[
                    { name: "Brand Dark", hex: "#1f213b", desc: "Primary dark — trustworthy, stable" },
                    { name: "Nature Green", hex: "#2d7a4f", desc: "Core accent — growth, environment" },
                    { name: "Leaf Green", hex: "#4ade80", desc: "Highlight — energy, reward" },
                    { name: "Off White", hex: "#f0f4f0", desc: "Background — clean, breathable" },
                  ].map((c) => (
                    <div key={c.hex} className="flex items-center gap-3">
                      <div className="h-8 w-8 flex-shrink-0 rounded-lg border border-white/10" style={{ background: c.hex }} />
                      <div>
                        <p className="text-xs font-semibold text-white">{c.name} <span className="text-white/40">{c.hex}</span></p>
                        <p className="text-xs text-white/50">{c.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-white/40">
                  A complement of green colours was chosen to reflect BINX&rsquo;s philosophy of protecting nature.
                </p>
              </div>
            </FadeUp>

            {/* Typography + Pattern */}
            <FadeUp delay={0.15}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col gap-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-4">Typography</p>
                  <div className="space-y-2">
                    {[
                      { weight: "Regular", size: "text-base" },
                      { weight: "Light", size: "text-base font-light" },
                      { weight: "Bold", size: "text-base font-bold" },
                      { weight: "Black", size: "text-base font-black" },
                    ].map((t) => (
                      <div key={t.weight} className="flex items-center justify-between">
                        <p className={`text-white ${t.size}`} style={{ fontFamily: "system-ui" }}>Lato {t.weight}</p>
                        <span className="text-xs text-white/30">{t.weight}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">Pattern Design</p>
                  <p className="text-sm text-white/60">
                    The leaf motif from the BINX logo mark is extracted and tiled into a repeating surface pattern —
                    used across physical bin surfaces, packaging, and app background elements.
                  </p>
                  <div className="mt-3 h-16 rounded-lg overflow-hidden" style={{
                    backgroundImage: "repeating-linear-gradient(45deg, #2d7a4f11 0px, #2d7a4f11 2px, transparent 2px, transparent 20px), repeating-linear-gradient(-45deg, #4ade8011 0px, #4ade8011 2px, transparent 2px, transparent 20px)",
                  }} />
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Chapter 06: The BINX App ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel green>Chapter 06</SectionLabel>
            <h2 className="text-3xl font-bold text-white">The BINX App — Core Flows</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The app connects users to the physical bin ecosystem. Four primary flows make up the core
              experience — each designed to be fast, rewarding, and frictionless.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {appFlows.map((flow, i) => (
              <FadeUp key={flow.step} delay={i * 0.08}>
                <div className="group rounded-2xl border border-green-500/20 bg-white/[0.03] p-6 h-full transition-all duration-300 hover:border-green-500/40 hover:bg-green-500/5">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 rounded-xl border border-green-500/30 bg-green-500/10 px-3 py-2">
                      <span className="text-2xl">{flow.icon}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-green-400">Step {flow.step}</p>
                      <h3 className="text-base font-bold text-white">{flow.title}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/60">{flow.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {flow.features.map((f) => (
                      <span key={f} className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-300">{f}</span>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Onboarding note */}
          <FadeUp delay={0.1} className="mt-8">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-3">Onboarding</p>
              <p className="text-sm leading-relaxed text-white/60">
                A carefully designed 4-step onboarding sequence welcomes new users: thanking them for choosing BINX,
                explaining how the bin works, how credits are earned through gameplay, and how crowdfunding works.
                Users then sign in via social login and link their bank account for credit withdrawals.
                Onboarding was intentionally brief to prevent drop-off before the user reaches the core experience.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 07: Extended Features ── */}
      <section className="bg-[#0a120c] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel green>Chapter 07</SectionLabel>
            <h2 className="text-3xl font-bold text-white">Beyond the Bin — Platform Features</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              BINX extends beyond a simple rewards app into a platform ecosystem — gamification, crowdfunding,
              and an eco-product marketplace all work together to deepen user engagement and diversify revenue.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {extraFeatures.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.1}>
                <div className={`rounded-2xl border ${f.color} p-6 h-full flex flex-col`}>
                  <div className="text-4xl mb-4">{f.icon}</div>
                  <h3 className={`text-lg font-bold mb-3 ${f.accent}`}>{f.title}</h3>
                  <p className="text-sm leading-relaxed text-white/60 flex-1">{f.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Business model */}
          <FadeUp delay={0.1} className="mt-8">
            <div className="rounded-2xl border border-green-500/20 bg-white/[0.03] p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-5">Strategic Business Model</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Credit Ecosystem Revenue",
                    desc: "Beverage companies, recycling factories, and government bodies fund the credits pool — paying BINX to manage sorted plastic collection on their behalf.",
                  },
                  {
                    title: "BINX Care (20% of fundraises)",
                    desc: "BINX takes 20% commission on every successful crowdfunding campaign hosted on the platform. Projects must be environment-focused to qualify.",
                  },
                  {
                    title: "BINX Store (% per sale)",
                    desc: "Merchants list eco-friendly products on the BINX Store. BINX earns a small percentage of each transaction, creating a sustainable recurring revenue stream.",
                  },
                ].map((b) => (
                  <div key={b.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-bold text-white">{b.title}</p>
                    <p className="mt-2 text-xs leading-relaxed text-white/60">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Chapter 08: The BINX Bin Hardware ── */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <FadeUp>
            <SectionLabel green>Chapter 08</SectionLabel>
            <h2 className="text-3xl font-bold text-white">The BINX Bin — Hardware Design</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The physical bin is the centrepiece of the system. Every hardware decision was driven by
              the need to be user-friendly in public spaces, durable, and operationally efficient for
              collection partners.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "📺",
                title: "Interactive Screen",
                desc: "A large touchscreen on the front face displays the BINX welcome screen, brand messaging, and QR code for user connection. Acts as both a functional interface and a billboard.",
              },
              {
                icon: "🔗",
                title: "QR Code Sync",
                desc: "Each bin has a unique QR code. Users scan it with the BINX app to pair their account to the machine — ensuring credits are assigned to the correct user for each deposit.",
              },
              {
                icon: "🗜️",
                title: "Crushing Mechanism",
                desc: "An internal mechanical crusher compresses deposited bottles to a fraction of their original size — dramatically increasing the number of bottles each bin can hold before requiring a collection visit.",
              },
              {
                icon: "♻️",
                title: "Sorted Collection",
                desc: "The bin only accepts PET plastic bottles — ensuring that what is collected is a clean, sorted feedstock ready for the recycling factory, with no manual segregation required downstream.",
              },
              {
                icon: "📡",
                title: "App Connected",
                desc: "The bin communicates with the BINX app in real-time — confirming each deposit, registering credits, and signalling when the bin is nearly full so operations can schedule a collection.",
              },
              {
                icon: "🏙️",
                title: "Public Space Design",
                desc: "The form factor is designed for high-footfall locations: malls, campuses, beach promenades, and supermarkets. The green branded exterior makes the bin immediately recognisable.",
              },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.06}>
                <div className="rounded-2xl border border-green-500/20 bg-white/[0.03] p-5 h-full">
                  <div className="text-2xl mb-3">{item.icon}</div>
                  <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reflection ── */}
      <section className="bg-[#0a120c] py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeUp>
            <SectionLabel green>Reflection</SectionLabel>
            <h2 className="text-3xl font-bold text-white">What I Learnt</h2>
          </FadeUp>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                title: "Systems Thinking Over Product Thinking",
                desc: "A single app or bin doesn't solve the problem. The project forced thinking across the entire ecosystem — users, businesses, government, recyclers — and designing the connections between them.",
              },
              {
                title: "Behaviour Change Requires Incentive",
                desc: "Research showed that education alone doesn't change behaviour at scale. BINX proved the value of an economic incentive — making the environmentally correct action also the personally profitable one.",
              },
              {
                title: "Research as a Design Tool",
                desc: "The depth of desk research (global data, case studies, regulations, lifecycle analysis) directly shaped which problem to solve and why plastic bottles specifically deserved focus.",
              },
              {
                title: "Personas Reveal Systemic Gaps",
                desc: "Building personas across the supply chain — not just the end user — revealed that the problem wasn't just consumer behaviour. Rajesh's story showed that even well-intentioned operators lacked infrastructure.",
              },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-green-500/20 bg-white/5 p-6">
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
                <svg className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7-7-7 7 7 7" />
                </svg>
                All Projects
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}

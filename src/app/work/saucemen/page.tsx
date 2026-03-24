"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const RED = "#E31837";
const RED_LIGHT = "#FF4D6A";
const FILE_KEY = "Z9VQ3Mqmf65fILU9eh1Fyx";
const SHARE_TOKEN = "ixOUHNSRI0njxS0M-1";

function figmaEmbedUrl(nodeId: string) {
  const nodeParam = nodeId.replace(":", "-");
  return `https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/design/${FILE_KEY}/Saucemen?node-id=${nodeParam}%26t=${SHARE_TOKEN}`;
}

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
      style={{ color: RED }}
    >
      {children}
    </span>
  );
}

/* ─── Phone Frame Wrapper ─── */
function PhoneFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-[#1a1a2e] bg-[#1a1a2e] shadow-[0_20px_60px_rgba(0,0,0,0.5)]" style={{ width: 220, height: 460 }}>
        {/* Notch */}
        <div className="absolute left-1/2 top-3 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-[#1a1a2e]" />
        <div className="h-full w-full overflow-hidden rounded-[2rem] bg-white">
          {children}
        </div>
      </div>
      <p className="text-center text-xs font-medium text-white/50">{label}</p>
    </div>
  );
}

/* ─── Splash Screen ─── */
function SplashScreen() {
  return (
    <div className="flex h-full w-full items-center justify-center" style={{ background: "linear-gradient(135deg, #EBF4F8 0%, #F5FBFF 100%)" }}>
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1a1a2e]">
        <span className="font-bold text-white text-2xl" style={{ fontFamily: "serif", fontStyle: "italic" }}>S</span>
      </div>
    </div>
  );
}

/* ─── Home Screen ─── */
function HomeScreen() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden text-[8px]" style={{ background: "#fff", fontFamily: "sans-serif" }}>
      {/* Header */}
      <div className="flex-shrink-0 px-3 pt-7 pb-1">
        <div className="flex items-center gap-1 text-[7px] text-gray-800 font-semibold">
          <span>📍</span> Home
        </div>
        <p className="text-[6px] text-gray-400">Neeladri Main Road, Bengaluru, Karnataka...</p>
      </div>
      {/* Search bar */}
      <div className="flex-shrink-0 mx-3 mb-2 flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1.5">
        <span className="text-gray-400">🔍</span>
        <span className="text-[6.5px] text-gray-400">Chef name, cuisine...</span>
      </div>
      {/* Banner */}
      <div className="flex-shrink-0 mx-3 mb-2 overflow-hidden rounded-xl p-2" style={{ background: "#FFF8EE" }}>
        <p className="text-[6px] text-gray-500">Upto</p>
        <p className="text-[8px] font-bold text-gray-800">60% off <span className="font-normal text-[6.5px]">All premium range of chefs</span></p>
        <div className="mt-1 inline-block rounded bg-black px-1.5 py-0.5 text-[6px] text-white">BOOK NOW ›</div>
      </div>
      {/* Cooking Services */}
      <div className="flex-shrink-0 mx-3 mb-1">
        <p className="mb-1.5 text-[7.5px] font-semibold text-gray-800">🧑‍🍳 Cooking Services</p>
        <div className="flex gap-1.5">
          {["One dish", "Full day", "Multiple days"].map((s, i) => (
            <div key={s} className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-lg py-1.5" style={{ background: i === 1 ? "#e8f2f8" : "#e8f2f8" }}>
              <span className="text-base">{i === 0 ? "🍽️" : i === 1 ? "🥘" : "📅"}</span>
              <span className="text-center text-[5.5px] font-medium text-gray-700 leading-tight">{s}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Occasions */}
      <div className="flex-shrink-0 mx-3 mb-1">
        <p className="mb-1.5 text-[7px] text-gray-700">Occasions</p>
        <div className="flex gap-2 overflow-hidden">
          {["🎂 Birthday", "💍 Wedding", "🍼 Baby Shower"].map((o) => (
            <div key={o} className="flex flex-col items-center gap-0.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-50 text-xs">{o.split(" ")[0]}</div>
              <span className="text-center text-[5px] text-gray-600">{o.split(" ").slice(1).join(" ")}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Top Chefs */}
      <div className="flex-shrink-0 mx-3 mt-1">
        <p className="mb-1.5 text-[7.5px] font-semibold text-gray-800">Top Chef's Around you</p>
        <div className="flex gap-1.5">
          {[
            { name: "John", cuisine: "Multi-cuisine" },
            { name: "Adesh", cuisine: "Indian cuisine" },
            { name: "Jenny", cuisine: "Multi-cuisine" },
          ].map(({ name, cuisine }) => (
            <div key={name} className="flex flex-1 flex-col items-center">
              <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200 flex items-center justify-center text-lg">👨‍🍳</div>
              <p className="mt-0.5 text-[6px] font-medium text-gray-800">{name}</p>
              <p className="text-[5.5px] text-gray-400">{cuisine}</p>
              <p className="text-[5.5px] text-yellow-500">★ 4.2</p>
            </div>
          ))}
        </div>
      </div>
      {/* Bottom nav */}
      <div className="mt-auto flex-shrink-0 border-t border-gray-100 px-4 pb-2 pt-2">
        <div className="flex justify-around">
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-[10px]">S</span>
            <span className="text-[5.5px] font-medium" style={{ color: RED }}>Saucemen</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 opacity-40">
            <span className="text-[10px]">👤</span>
            <span className="text-[5.5px] text-gray-400">Profile</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Chef Profile Screen ─── */
function ChefProfileScreen() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden" style={{ background: "#fff", fontFamily: "sans-serif" }}>
      {/* Hero food photo */}
      <div className="flex-shrink-0 relative h-24 overflow-hidden">
        <div className="h-full w-full" style={{ background: "linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #CD853F 100%)" }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50">
              <span className="text-white text-xs">▶</span>
            </div>
          </div>
        </div>
        {/* Chef avatar */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-amber-100 flex items-center justify-center text-2xl">
          👨‍🍳
        </div>
      </div>
      {/* Chef info */}
      <div className="flex-shrink-0 pt-6 px-3 text-center">
        <p className="text-[9px] font-bold text-gray-900">Chef John Matthew</p>
        <p className="text-[6px] text-gray-400 mt-0.5">Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
        <div className="mt-2 flex justify-center gap-4 text-center">
          {[{ v: "4.2", l: "Rating", icon: "⭐" }, { v: "100-150/Job", l: "Price" }, { v: "2-3 Yrs", l: "Experience" }].map(({ v, l, icon }) => (
            <div key={l}>
              <p className="text-[7.5px] font-bold text-gray-800">{icon ?? ""}{v}</p>
              <p className="text-[5.5px] text-gray-400">{l}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Tabs */}
      <div className="flex-shrink-0 mx-3 mt-2 flex gap-0 border-b border-gray-100">
        {["About", "Feed", "Review"].map((t, i) => (
          <div key={t} className="flex-1 pb-1 text-center">
            <span className="text-[6.5px]" style={{ color: i === 0 ? RED : "#888", borderBottom: i === 0 ? `1.5px solid ${RED}` : "none", paddingBottom: "2px" }}>{t}</span>
          </div>
        ))}
      </div>
      {/* Details */}
      <div className="flex-1 overflow-hidden px-3 pt-2 space-y-1.5">
        {[
          { icon: "🎓", label: "Qualification", val: "BHM — Culinary Arts" },
          { icon: "🗣️", label: "Language", val: "Tamil, English, Hindi" },
          { icon: "🍛", label: "Cuisine", val: "North Indian, Chinese" },
          { icon: "🏆", label: "Achievements", val: "BHM with Culinary Arts" },
        ].map(({ icon, label, val }) => (
          <div key={label} className="flex gap-2 items-start">
            <span className="text-[9px]">{icon}</span>
            <div>
              <p className="text-[5.5px] text-gray-400">{label}</p>
              <p className="text-[7px] font-medium text-gray-800">{val}</p>
            </div>
          </div>
        ))}
      </div>
      {/* CTA */}
      <div className="flex-shrink-0 flex gap-2 border-t border-gray-100 p-2">
        <div className="flex-1 rounded-lg py-1.5 text-center text-[7px] font-semibold text-white" style={{ background: "#1a1a2e" }}>View Menu</div>
        <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 text-[10px]">♡</div>
      </div>
    </div>
  );
}

/* ─── Services Screen ─── */
function ServicesScreen() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden" style={{ background: "#fff", fontFamily: "sans-serif" }}>
      <div className="flex-shrink-0 px-3 pt-7 pb-2 flex items-center gap-2">
        <span className="text-gray-400">←</span>
        <p className="text-[9px] font-semibold text-gray-800">Cooking Services</p>
      </div>
      {/* Service type pills */}
      <div className="flex-shrink-0 mx-3 mb-2 flex gap-1.5">
        {["One dish", "Full day", "Multiple days"].map((s, i) => (
          <div key={s} className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-lg py-2" style={{ background: "#e8f2f8" }}>
            <span className="text-[11px]">{i === 0 ? "🍽️" : i === 1 ? "🥘" : "📅"}</span>
            <span className="text-center text-[5.5px] font-medium text-gray-700 leading-tight">{s}</span>
          </div>
        ))}
      </div>
      {/* Occasions */}
      <div className="flex-shrink-0 mx-3 mb-2">
        <p className="mb-1.5 text-[7px] text-gray-700">Occasions</p>
        <div className="grid grid-cols-3 gap-1.5">
          {["🎂 Birthday", "💍 Wedding", "🍼 Baby Shower", "🎂 Birthday", "💍 Wedding", "🍼 Baby Shower"].map((o, i) => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-sm">{o.split(" ")[0]}</div>
              <span className="text-center text-[5px] text-gray-600">{o.split(" ").slice(1).join(" ")}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Others */}
      <div className="flex-shrink-0 mx-3 mb-2">
        <p className="mb-1.5 text-[7px] text-gray-700">Others</p>
        <div className="grid grid-cols-2 gap-1.5">
          {["🔥 Barbeque", "🍹 Cocktail", "🥗 Vegan", "🌶️ Spicy"].map((o) => (
            <div key={o} className="flex items-center gap-1.5 overflow-hidden rounded-lg" style={{ height: 36, background: "#e8f2f8" }}>
              <span className="pl-2 text-sm">{o.split(" ")[0]}</span>
              <span className="text-[6px] font-medium text-gray-700">{o.split(" ").slice(1).join(" ")}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Bottom nav */}
      <div className="mt-auto flex-shrink-0 border-t border-gray-100 px-4 pb-2 pt-2">
        <div className="flex justify-around">
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-[10px] font-bold" style={{ color: RED }}>S</span>
            <span className="text-[5.5px]" style={{ color: RED }}>Saucemen</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 opacity-40">
            <span className="text-[10px]">👤</span>
            <span className="text-[5.5px] text-gray-400">Profile</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const screens = [
  { id: "splash", label: "Splash Screen", component: <SplashScreen /> },
  { id: "home", label: "Home", component: <HomeScreen /> },
  { id: "services", label: "Cooking Services", component: <ServicesScreen /> },
  { id: "chef", label: "Chef Profile", component: <ChefProfileScreen /> },
];

const problemPoints = [
  {
    icon: "👨‍🍳",
    title: "Chefs lack a direct-to-customer channel",
    body: "Skilled chefs in India depend on word-of-mouth, social media, or placement agencies to find work. There's no owned channel to showcase their profile, set their price, or manage bookings.",
  },
  {
    icon: "🔍",
    title: "Customers have no trusted discovery platform",
    body: "Finding a verified, experienced private chef for a birthday dinner, wedding, or daily cooking is difficult. Search results are fragmented, unverified, and lack price transparency.",
  },
  {
    icon: "📅",
    title: "Booking is informal and friction-heavy",
    body: "Arrangements happen over WhatsApp, phone calls, or through middlemen — with no contracts, no reviews, no cancellation policies, and no payment protection.",
  },
];

const features = [
  {
    icon: "🔎",
    title: "Chef Discovery",
    desc: "Search by name, cuisine type, occasion, or service type. Filter by availability, price range, and location.",
  },
  {
    icon: "📋",
    title: "Rich Chef Profiles",
    desc: "Each chef gets a full profile with qualification, language, cuisine expertise, portfolio photos, ratings, and menu.",
  },
  {
    icon: "🍽️",
    title: "Service Types",
    desc: "Book a chef for a single dish, a full day of cooking, or multiple days for events and celebrations.",
  },
  {
    icon: "🎉",
    title: "Occasion-based Booking",
    desc: "Purpose-built filters for birthdays, weddings, baby showers, and special occasions — matching chef specialisations.",
  },
  {
    icon: "🏷️",
    title: "Transparent Pricing",
    desc: "Chefs list their per-job price openly. Promotional coupons (Buy 2 Get 1 Free) are applied automatically.",
  },
  {
    icon: "⭐",
    title: "Ratings & Reviews",
    desc: "Verified post-booking reviews build trust on both sides of the marketplace.",
  },
];

const designDecisions = [
  {
    num: "01",
    title: "Occasion-first IA",
    desc: "Information architecture was built around 'occasions' rather than chef categories — because customers think in terms of events (birthday party) not chef types. This dramatically improved discovery.",
  },
  {
    num: "02",
    title: "Trust signals up front",
    desc: "Rating, price range, and years of experience are shown on every entry point before the user even visits the chef's profile — reducing decision fatigue in a trust-sensitive marketplace.",
  },
  {
    num: "03",
    title: "Service type clarity",
    desc: "The One Dish / Full Day / Multiple Days model removes pricing ambiguity — a common pain point in informal chef hiring. Users know exactly what they're getting before they book.",
  },
  {
    num: "04",
    title: "Chef as a personal brand",
    desc: "Each chef profile is designed to feel like a personal brand page (hero photo, video, portfolio feed, review tab) — giving chefs agency and pride in their listing, which improves supply-side engagement.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#030303] text-white">

      {/* ─── Hero ─── */}
      <section className="relative flex min-h-screen flex-col items-start justify-end overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0008] via-[#0d0005] to-[#030303]" />
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="absolute inset-0 h-full w-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="foodPattern" width="100" height="100" patternUnits="userSpaceOnUse">
                <text x="10" y="30" fontSize="20">🍽️</text>
                <text x="55" y="70" fontSize="18">👨‍🍳</text>
                <text x="10" y="85" fontSize="16">🍛</text>
                <text x="60" y="20" fontSize="14">⭐</text>
                <circle cx="90" cy="90" r="3" fill={RED} opacity="0.6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#foodPattern)" />
          </svg>
        </div>

        {/* Logo — top right */}
        <div className="absolute right-0 top-0 h-full w-1/2 pointer-events-none flex items-center justify-end pr-8 md:pr-16">
          <div className="relative">
            <div className="absolute inset-0 rounded-full opacity-20 blur-3xl" style={{ background: RED }} />
            <img
              src="/case-studies/saucemen/logo.png"
              alt="Saucemen"
              className="relative h-56 w-auto object-contain opacity-80 md:h-80"
            />
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full px-6 pb-16 md:px-16 lg:px-24">
          <FadeUp>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Product Design", "Co-Founded", "Marketplace", "Mobile App", "UX/UI"].map((tag) => (
                <span key={tag} className="rounded-full border px-3 py-1 text-xs font-medium" style={{ borderColor: `${RED}50`, backgroundColor: `${RED}15`, color: RED_LIGHT }}>
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mb-2 text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">Saucemen</h1>
            <p className="mb-2 text-xl font-medium md:text-2xl" style={{ color: RED_LIGHT }}>The Chef Booking App</p>
            <p className="mb-8 max-w-xl text-lg text-white/60 md:text-xl">
              A marketplace connecting skilled private chefs with customers in Hyderabad — for private dinners, events, catering, and everyday cooking.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap gap-6 border-t border-white/10 pt-8">
              {[
                { label: "Role", value: "Co-Founder, Product Design" },
                { label: "Platform", value: "Android / iOS" },
                { label: "Location", value: "Hyderabad, India" },
                { label: "Category", value: "Marketplace · Food Tech" },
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

      {/* ─── Overview ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <FadeUp>
              <SectionLabel>Overview</SectionLabel>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">Uber for chefs — built for India</h2>
              <p className="mb-4 text-base leading-relaxed text-white/60">
                Saucemen is a two-sided marketplace connecting professional and home chefs with customers who want personalised culinary experiences — from a single home-cooked meal to full catering for weddings and corporate events.
              </p>
              <p className="text-base leading-relaxed text-white/60">
                As co-founder and lead product designer, I was responsible for end-to-end product design: from defining the information architecture and user flows to delivering high-fidelity UI screens for the Android app.
              </p>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8">
                <p className="mb-6 text-xs font-semibold uppercase tracking-widest" style={{ color: RED }}>The Challenge</p>
                <p className="text-4xl font-black leading-tight text-white/10">"</p>
                <p className="text-lg font-medium leading-relaxed text-white/80">
                  India has millions of skilled chefs and home cooks with no platform to reach customers directly. Customers who want a private chef experience have no trusted, transparent way to find and book one.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ─── The Problem ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>The Problem</SectionLabel>
            <h2 className="mb-12 text-3xl font-bold md:text-4xl">A broken hiring experience on both sides</h2>
          </FadeUp>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {problemPoints.map(({ icon, title, body }, i) => (
              <FadeUp key={title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="mb-4 block text-3xl">{icon}</span>
                  <h3 className="mb-3 font-bold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-white/50">{body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── App Screens ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>The Product</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">App screens — Phase 1 design</h2>
            <p className="mb-16 max-w-2xl text-base text-white/60 md:text-lg">
              The Phase 1 design focused on the core discovery and booking flows — building confidence with a clean, food-first aesthetic and clear service categorisation.
            </p>
          </FadeUp>

          <div className="flex flex-wrap justify-center gap-8">
            {screens.map(({ id, label, component }, i) => (
              <FadeUp key={id} delay={i * 0.08}>
                <PhoneFrame label={label}>
                  {component}
                </PhoneFrame>
              </FadeUp>
            ))}
          </div>

          {/* Figma link */}
          <FadeUp delay={0.3} className="mt-12 text-center">
            <a
              href={`https://www.figma.com/design/${FILE_KEY}/Saucemen?node-id=975-16237&t=${SHARE_TOKEN}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-all hover:bg-red-500/10"
              style={{ borderColor: `${RED}50`, color: RED_LIGHT }}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.02s-1.354-3.02-3.019-3.02h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.491S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.02s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 10.981c-1.665 0-3.019 1.354-3.019 3.019s1.354 3.02 3.019 3.02h3.117v-6.039H8.148zm9.227 0c-2.476 0-4.49 2.014-4.49 4.49s2.014 4.49 4.49 4.49 4.49-2.014 4.49-4.49-2.014-4.49-4.49-4.49z" />
              </svg>
              View Full Design in Figma
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ─── Core Features ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Core Features</SectionLabel>
            <h2 className="mb-12 text-3xl font-bold md:text-4xl">What the app does</h2>
          </FadeUp>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon, title, desc }, i) => (
              <FadeUp key={title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
                  <span className="mb-4 block text-3xl">{icon}</span>
                  <h3 className="mb-2 font-bold" style={{ color: RED_LIGHT }}>{title}</h3>
                  <p className="text-sm leading-relaxed text-white/50">{desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Design Decisions ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Design Thinking</SectionLabel>
            <h2 className="mb-12 text-3xl font-bold md:text-4xl">Key decisions behind the design</h2>
          </FadeUp>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {designDecisions.map(({ num, title, desc }) => (
              <FadeUp key={num} delay={0.05}>
                <div className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="mt-0.5 shrink-0 text-3xl font-black" style={{ color: `${RED}25` }}>{num}</span>
                  <div>
                    <h3 className="mb-2 font-bold text-white">{title}</h3>
                    <p className="text-sm leading-relaxed text-white/50">{desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Learnings ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Reflection</SectionLabel>
            <h2 className="mb-10 text-3xl font-bold md:text-4xl">Co-founding a product startup</h2>
          </FadeUp>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                title: "Design and business are inseparable",
                body: "Co-founding Saucemen meant I couldn't design in a vacuum. Every UX decision had a business implication — pricing display affects conversion, review placement affects retention, service categorisation affects supply acquisition.",
              },
              {
                title: "Marketplace products require dual-sided empathy",
                body: "I had to simultaneously design for chefs (who needed a platform that made them feel proud and professional) and customers (who needed trust signals and simplicity). These goals sometimes conflicted and required deliberate trade-offs.",
              },
              {
                title: "Speed vs. perfection in early-stage design",
                body: "As a startup, Phase 1 needed to ship fast. Learning when to polish and when to move forward was a constant tension — the design review feedback captured in Figma shows exactly where those compromises were made and what we planned to iterate.",
              },
              {
                title: "Real-world constraints shape UX",
                body: "Features like 'Buy 2 Get 1 Free' coupons, multilingual chefs, and occasion-based booking weren't from a UX audit — they came from speaking to actual chefs and customers in Hyderabad. Research grounded every design decision.",
              },
            ].map(({ title, body }) => (
              <FadeUp key={title} delay={0.05}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="mb-2 font-bold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-white/50">{body}</p>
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
          style={{ color: RED }}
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

"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const AMBER = "#f59e0b";
const AMBER_LIGHT = "#fcd34d";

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
      style={{ color: AMBER }}
    >
      {children}
    </span>
  );
}

function StatCard({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 text-center">
      <p className="text-3xl font-bold" style={{ color: AMBER_LIGHT }}>{value}</p>
      <p className="mt-1 text-sm font-semibold text-white">{label}</p>
      {sub && <p className="mt-1 text-xs text-white/50">{sub}</p>}
    </div>
  );
}

const observations = [
  {
    icon: "🏚️",
    title: "Housing",
    color: "#f59e0b",
    desc: "Families live in makeshift structures built from brick, tarpaulin, and salvaged materials. Homes lack proper ventilation, sanitation, and legal land ownership.",
    photos: ["field-03.jpg", "field-04.jpg"],
    captions: ["A resident at the entrance of his makeshift home in Rajnagar", "A mother and her son inside a cramped one-room dwelling"],
  },
  {
    icon: "🪪",
    title: "Identity",
    color: "#a78bfa",
    desc: "Residents lack formal addresses and official identity documents — making them invisible to government services, banking, and healthcare systems.",
    photos: ["field-08.jpg", "field-09.jpg"],
    captions: ["A schoolgirl — the next generation navigating both worlds", "A slum resident on the unpaved road between the community and the city"],
  },
  {
    icon: "⚡",
    title: "Infrastructure",
    color: "#60a5fa",
    desc: "Water access is limited, electricity meters are improvised and shared, and cooking happens on open fires made from stones and scavenged fuel.",
    photos: ["field-06.jpg", "field-15.jpg"],
    captions: ["Cooking on an open stone fire — a daily necessity", "Improvised electricity meters stacked on a crumbling wall"],
  },
  {
    icon: "📋",
    title: "Information",
    color: "#34d399",
    desc: "Community members have little access to government scheme information, healthcare resources, or emergency contact systems. Language and literacy barriers compound this further.",
    photos: ["field-02.jpg", "field-14.jpg"],
    captions: ["A woman washing dishes — daily life close to the ground", "A community shrine — faith and culture remain strong amid hardship"],
  },
];

const solutionFeatures = [
  { icon: "🪪", label: "Identity", desc: "GO Code + QR Code — a unique digital address for every household" },
  { icon: "🏠", label: "Infrastructure", desc: "Water & electricity tokens, gas connection requests — all from one point" },
  { icon: "📋", label: "Information", desc: "Government policies, health facilities, and community services at a glance" },
  { icon: "📞", label: "Emergency Line", desc: "Free calling booth to Shankha and emergency numbers" },
  { icon: "⛈️", label: "Weather Alerts", desc: "Hazard updates to keep the community informed and safe" },
  { icon: "💸", label: "Financial Services", desc: "Transfer of money and bill payments through the Bfam App" },
  { icon: "📶", label: "Wi-Fi", desc: "Enabled telecom access for the entire community cluster" },
  { icon: "🏛️", label: "Government", desc: "Direct connection to policies and civic programmes" },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#030303] text-white">

      {/* ─── Hero ─── */}
      <section className="relative flex min-h-screen flex-col items-start justify-end overflow-hidden">
        {/* Background: field photo with dark overlay */}
        <div className="absolute inset-0">
          <img
            src="/case-studies/inequalities-indian-cities/hands.jpg"
            alt="Hands reaching out"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        </div>

        {/* SVG city/people dot pattern */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="absolute right-0 top-0 h-full w-1/2 opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cityGrid" width="80" height="80" patternUnits="userSpaceOnUse">
                <rect x="5" y="40" width="14" height="28" rx="1" fill="none" stroke={AMBER} strokeWidth="1" />
                <rect x="25" y="30" width="18" height="38" rx="1" fill="none" stroke={AMBER} strokeWidth="1" />
                <rect x="50" y="20" width="12" height="48" rx="1" fill="none" stroke={AMBER} strokeWidth="1" />
                <rect x="65" y="35" width="10" height="33" rx="1" fill="none" stroke={AMBER} strokeWidth="1" />
                <circle cx="10" cy="72" r="1.5" fill={AMBER} />
                <circle cx="30" cy="72" r="1.5" fill={AMBER} />
                <circle cx="55" cy="72" r="1.5" fill={AMBER} />
                <circle cx="70" cy="72" r="1.5" fill={AMBER} />
                <line x1="0" y1="72" x2="80" y2="72" stroke={AMBER} strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cityGrid)" />
          </svg>
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full px-6 pb-16 md:px-16 lg:px-24">
          <FadeUp>
            <div className="flex flex-wrap gap-2 mb-6">
              {["ICT4D", "UX Research", "Social Design", "Field Research", "Product Design"].map((tag) => (
                <span key={tag} className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
              Deleting Inequalities<br />
              <span style={{ color: AMBER_LIGHT }}>in Indian Cities</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-white/70 md:text-xl">
              Using ICT4D to bridge the digital divide in slum communities — from field research in Ahmedabad to a solar-powered community kiosk.
            </p>
            <a
              href="https://www.behance.net/gallery/87020717/Deleting-inequalities-in-cities-using-ICT4D-UIUX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 px-5 py-2.5 text-sm font-semibold text-amber-300 transition-all hover:bg-amber-500/10"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 1.2.836 1.98 2.117 1.98.855 0 1.45-.43 1.695-1.02L23.726 17zm-5.38-3.498c-.058-1.21-.8-1.94-1.895-1.94-1.096 0-1.84.73-1.976 1.94h3.871zM7 8.5c0 .965.772 1.5 2 1.5h.5c1.228 0 2-.535 2-1.5S10.728 7 9.5 7H9C7.772 7 7 7.535 7 8.5zM3 17h6c2.757 0 4-1.243 4-4s-1.243-4-4-4H3v8zm3-6h3c.967 0 1.5.5 1.5 1.5S9.967 14 9 14H6v-3z" />
              </svg>
              View on Behance
            </a>
          </FadeUp>

          {/* Project detail strip */}
          <FadeUp delay={0.2}>
            <div className="mt-12 flex flex-wrap gap-6 border-t border-white/10 pt-8">
              {[
                { label: "Institution", value: "NID Ahmedabad" },
                { label: "Programme", value: "International Open Elective" },
                { label: "Year", value: "2019" },
                { label: "Location", value: "Ahmedabad, India" },
                { label: "Category", value: "UX / ICT4D" },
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

      {/* ─── Context & Scale ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>The Context</SectionLabel>
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">India's invisible millions</h2>
            <p className="mb-12 max-w-2xl text-base text-white/60 md:text-lg">
              Despite India's rapid urban growth and technological advancement, nearly <strong className="text-white">64 million people</strong> live in slum communities — without formal addresses, identity, access to basic infrastructure, or government services.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <FadeUp delay={0.1}>
              <StatCard value="64M" label="People live in slums in India" sub="Out of 1.32 billion total population" />
            </FadeUp>
            <FadeUp delay={0.2}>
              <StatCard value="1 in 6" label="Urban Indians in informal settlements" sub="The scale of the invisible city" />
            </FadeUp>
            <FadeUp delay={0.3}>
              <StatCard value="2 Days" label="Immersive field research" sub="Across 2 slum communities in Ahmedabad" />
            </FadeUp>
          </div>

          {/* Stat infographic */}
          <FadeUp delay={0.2} className="mt-12">
            <div className="overflow-hidden rounded-2xl bg-white p-6 md:p-10">
              <img
                src="/case-studies/inequalities-indian-cities/stat-infographic.png"
                alt="1 in 6 or 64 million people in India live in slums"
                className="w-full object-contain max-h-[220px]"
              />
            </div>
          </FadeUp>

          {/* City skyline illustration */}
          <FadeUp delay={0.3} className="mt-6">
            <div className="overflow-hidden rounded-2xl bg-white/[0.03] border border-white/10">
              <img
                src="/case-studies/inequalities-indian-cities/city-skyline.png"
                alt="Indian city skyline illustration"
                className="w-full object-contain max-h-[280px]"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── Institution Logos ─── */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-10 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-center">
            <p className="text-xs uppercase tracking-widest text-white/40">In collaboration with</p>
            <div className="overflow-hidden rounded-xl bg-white px-6 py-3">
              <img
                src="/case-studies/inequalities-indian-cities/institutions.png"
                alt="NID Ahmedabad and Global Digital MOJO"
                className="h-10 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Field Research ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Field Research</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Going where the people are</h2>
            <p className="mb-12 max-w-2xl text-base text-white/60 md:text-lg">
              Over two days in January 2019, the team conducted immersive field visits to two slum communities in Ahmedabad — observing daily life, conducting interviews, and documenting the realities of urban inequality up close.
            </p>
          </FadeUp>

          {/* Research area maps */}
          <FadeUp delay={0.1} className="mb-16">
            <div className="overflow-hidden rounded-2xl bg-white p-6 md:p-10">
              <img
                src="/case-studies/inequalities-indian-cities/research-areas.png"
                alt="Research areas: Rajnagar behind NID and Hollywood Basti, Gulbai Tekra"
                className="w-full object-contain"
              />
            </div>
          </FadeUp>

          {/* Day 1 Gallery */}
          <FadeUp delay={0.1}>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-amber-500/20" />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: AMBER }}>
                Day 1 — Rajnagar, Behind NID · Jan 22, 2019
              </span>
              <div className="h-px flex-1 bg-amber-500/20" />
            </div>
          </FadeUp>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 mb-16">
            {[
              { src: "field-01.jpg", caption: "A child resting on a charpoy outdoors" },
              { src: "field-02.jpg", caption: "A woman washing dishes on open ground" },
              { src: "field-03.jpg", caption: "A boy at the entrance of his makeshift home" },
              { src: "field-04.jpg", caption: "A family inside their single-room dwelling" },
              { src: "field-05.jpg", caption: "A toddler on a push cart — the slum street" },
              { src: "field-06.jpg", caption: "Cooking on an open stone fire" },
              { src: "field-07.jpg", caption: "Schoolgirl with her grandmother — education exists" },
              { src: "field-08.jpg", caption: "A school student portrait — green uniform, muddy ground" },
              { src: "field-09.jpg", caption: "A woman on the dirt road separating slum from city" },
            ].map(({ src, caption }, i) => (
              <FadeUp key={src} delay={i * 0.04}>
                <div className="group relative overflow-hidden rounded-xl">
                  <img
                    src={`/case-studies/inequalities-indian-cities/${src}`}
                    alt={caption}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <p className="absolute bottom-0 left-0 right-0 translate-y-2 p-3 text-xs text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {caption}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Day 2 Gallery */}
          <FadeUp delay={0.1}>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-amber-500/20" />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: AMBER }}>
                Day 2 — Hollywood Basti, Gulbai Tekra · Jan 23, 2019
              </span>
              <div className="h-px flex-1 bg-amber-500/20" />
            </div>
          </FadeUp>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { src: "field-10.jpg", caption: "An elderly man at the local community market" },
              { src: "field-11.jpg", caption: "A mother with young children on a traditional charpoy" },
              { src: "field-12.jpg", caption: "An elderly woman walking the street with a cane" },
              { src: "field-13.jpg", caption: "A makeshift kitchen — improvised, functional, resilient" },
              { src: "field-14.jpg", caption: "A community shrine — faith and culture remain strong" },
              { src: "field-15.jpg", caption: "Improvised and shared electricity meters" },
              { src: "field-16.jpg", caption: "Livestock at the community market" },
            ].map(({ src, caption }, i) => (
              <FadeUp key={src} delay={i * 0.04}>
                <div className="group relative overflow-hidden rounded-xl">
                  <img
                    src={`/case-studies/inequalities-indian-cities/${src}`}
                    alt={caption}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <p className="absolute bottom-0 left-0 right-0 translate-y-2 p-3 text-xs text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {caption}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Key Observations ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Key Observations</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Four dimensions of inequality</h2>
            <p className="mb-16 max-w-2xl text-base text-white/60 md:text-lg">
              Field immersion revealed that inequalities in slum communities cluster around four interconnected dimensions — each reinforcing the others.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {observations.map(({ icon, title, color, desc, photos, captions }, i) => (
              <FadeUp key={title} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl text-xl" style={{ backgroundColor: `${color}18`, border: `1px solid ${color}40` }}>
                      {icon}
                    </span>
                    <h3 className="text-xl font-bold" style={{ color }}>{title}</h3>
                  </div>
                  <p className="mb-5 text-sm leading-relaxed text-white/60">{desc}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {photos.map((photo, j) => (
                      <div key={photo} className="overflow-hidden rounded-xl">
                        <img
                          src={`/case-studies/inequalities-indian-cities/${photo}`}
                          alt={captions[j]}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── The Solution: ICCJUT ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>The Solution</SectionLabel>
            <h2 className="mb-2 text-3xl font-bold md:text-4xl">ICCJUT — The Slum Community Kiosk</h2>
            <p className="mb-3 text-lg font-medium" style={{ color: AMBER_LIGHT }}>Integrated Communication Centre</p>
            <p className="mb-12 max-w-2xl text-base text-white/60 md:text-lg">
              A solar-powered ICT4D kiosk designed to be placed at the heart of each slum community. Through a simple GO Code + QR system, every household gets a digital identity — and with it, access to an integrated network of services.
            </p>
          </FadeUp>

          {/* Product thumbnail */}
          <FadeUp delay={0.1} className="mb-16">
            <div className="overflow-hidden rounded-2xl bg-white p-8">
              <img
                src="/thumbnails/inequalities-indian-cities.jpg"
                alt="ICCJUT — tablet interface and solar kiosk hardware"
                className="mx-auto max-h-[420px] w-full object-contain"
              />
            </div>
          </FadeUp>

          {/* Solution features grid */}
          <FadeUp delay={0.15}>
            <h3 className="mb-8 text-xl font-bold text-white">Services delivered through the kiosk</h3>
          </FadeUp>
          <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            {solutionFeatures.map(({ icon, label, desc }, i) => (
              <FadeUp key={label} delay={i * 0.05}>
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 h-full">
                  <span className="mb-3 block text-2xl">{icon}</span>
                  <p className="mb-1 text-sm font-bold text-amber-200">{label}</p>
                  <p className="text-xs leading-relaxed text-white/50">{desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Ecosystem diagram */}
          <FadeUp delay={0.2}>
            <h3 className="mb-6 text-xl font-bold text-white">The integrated ecosystem</h3>
            <div className="overflow-hidden rounded-2xl bg-white p-6 md:p-10">
              <img
                src="/case-studies/inequalities-indian-cities/solution-diagram.jpg"
                alt="ICCJUT solution ecosystem diagram showing all connected services"
                className="mx-auto w-full max-w-md object-contain"
              />
            </div>
          </FadeUp>

          {/* How GO Code works */}
          <FadeUp delay={0.2} className="mt-12">
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-8 md:p-12">
              <h3 className="mb-6 text-xl font-bold" style={{ color: AMBER_LIGHT }}>How the GO Code works</h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  { step: "01", title: "Unique Address", desc: "Every household in the slum receives a unique GO Code — like NM4C1XHOP — functioning as a digital street address." },
                  { step: "02", title: "QR Identity", desc: "Each household's code is printed as a QR label attached to the dwelling. Residents can carry a personal card for mobility." },
                  { step: "03", title: "Kiosk Scan", desc: "At the ICCJUT kiosk, residents scan their QR or enter their GO Code to unlock all connected services instantly." },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-4">
                    <span className="mt-0.5 text-3xl font-black text-amber-500/30">{step}</span>
                    <div>
                      <p className="mb-1 font-bold text-white">{title}</p>
                      <p className="text-sm text-white/50">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── Final Exhibition ─── */}
      <section className="bg-white/[0.02] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Final Presentation</SectionLabel>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Exhibited at NID · February 2019</h2>
            <p className="mb-10 max-w-2xl text-base text-white/60 md:text-lg">
              The project was presented at the International Open Elective end-exhibition at NID Ahmedabad, complete with a physical kiosk prototype, an interactive digital interface, and a full case study poster board.
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/case-studies/inequalities-indian-cities/exhibition.jpg"
                alt="Team presenting ICCJUT at NID Ahmedabad exhibition with prototype and poster"
                className="w-full object-cover"
              />
            </div>
            <p className="mt-3 text-center text-xs text-white/40">
              The ICCJUT team at the IOE 2019 exhibition — physical kiosk prototype, laptop interface, and case study poster
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ─── Reflection ─── */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <SectionLabel>Reflection</SectionLabel>
            <h2 className="mb-10 text-3xl font-bold md:text-4xl">What this project taught me</h2>
          </FadeUp>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                num: "01",
                title: "Design must meet people where they are",
                body: "Solutions don't work if they assume the people you're designing for have the same resources, literacy, or infrastructure that you do. Every assumption must be challenged through real observation.",
              },
              {
                num: "02",
                title: "ICT4D is about trust, not just technology",
                body: "A solar kiosk is just hardware until the community believes it's for them. The QR code system works only if people feel their identity is being respected — not surveilled.",
              },
              {
                num: "03",
                title: "Context is invisible until you go in",
                body: "Electricity meters stacked on crumbling walls, cooking on three stones — these realities are invisible in secondary research. Field immersion revealed insights no desktop study could have surfaced.",
              },
              {
                num: "04",
                title: "Systems thinking for social equity",
                body: "Individual interventions rarely scale. The ICCJUT ecosystem approach — connecting identity, infrastructure, information and financial services — showed how interconnected challenges need interconnected solutions.",
              },
            ].map(({ num, title, body }) => (
              <FadeUp key={num} delay={0.05}>
                <div className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="mt-0.5 shrink-0 text-2xl font-black" style={{ color: `${AMBER}40` }}>{num}</span>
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
          style={{ color: AMBER }}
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

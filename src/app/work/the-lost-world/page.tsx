"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BEHANCE_URL = "https://www.behance.net/gallery/52117593/The-prehistoric-age";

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

const inkIllustrations = [
  {
    src: "/case-studies/the-lost-world/dfcvg.jpg",
    title: "Tyrannosaurus Rex",
    desc: "Classic pen & ink study of the Tyrannosaurus Rex — detailed scale patterning and muscular anatomy rendered in bold linework.",
    style: "Pen & Ink",
    bg: "bg-white",
  },
  {
    src: "/case-studies/the-lost-world/sacsac.jpg",
    title: "Rex — Frontal Study",
    desc: "A commanding frontal composition of the T-Rex standing upright, emphasising the creature's sheer scale and posture.",
    style: "Pen & Ink",
    bg: "bg-white",
  },
  {
    src: "/case-studies/the-lost-world/zazx.jpg",
    title: "Velociraptor",
    desc: "A fully realised Velociraptor in a dynamic stance — capturing the agility and predatory tension of one of the most intelligent hunters.",
    style: "Pen & Ink",
    bg: "bg-white",
  },
  {
    src: "/case-studies/the-lost-world/asc.jpg",
    title: "Raptor Head — Portrait",
    desc: "Hyper-detailed close-up portrait of a raptor's head, showcasing the intricate bubbled scale texture and intense gaze.",
    style: "Pen & Ink",
    bg: "bg-white",
  },
  {
    src: "/case-studies/the-lost-world/rcfs.jpg",
    title: "Spinosaurus",
    desc: "The apex predator Spinosaurus in a low, aggressive crouch — the iconic neural spine sail rendered with layered crosshatching.",
    style: "Pen & Ink",
    bg: "bg-white",
  },
  {
    src: "/case-studies/the-lost-world/sac.jpg",
    title: "Smilodon",
    desc: "A prehistoric mammal joins the roster — the Saber-toothed cat in a stalking pose, fur rendered with fine stippling and hatching.",
    style: "Pen & Ink",
    bg: "bg-white",
  },
];

const scratchboardWork = [
  {
    src: "/case-studies/the-lost-world/asx.jpg",
    title: "T-Rex — Scratchboard",
    desc: "A white-on-black scratchboard technique creates a dramatic, high-contrast Rex — almost x-ray-like in its luminosity against the pure black ground.",
    style: "Scratchboard",
    bg: "bg-black",
  },
];

const colorPaintings = [
  {
    src: "/case-studies/the-lost-world/13_edited_edited.jpg",
    title: "Dinosaur Head — Portrait",
    desc: "A digital colour portrait of a large theropod, rendered with rich green scales and a piercing golden eye. The scale detail from ink studies is now brought to life with painted texture.",
    style: "Digital Painting",
  },
  {
    src: "/case-studies/the-lost-world/12_edited.jpg",
    title: "Mosasaurus",
    desc: "The great aquatic predator of the Cretaceous seas — painted in deep teal with an undulating serpentine form and exposed rows of teeth.",
    style: "Digital Painting",
  },
  {
    src: "/case-studies/the-lost-world/15_edited.jpg",
    title: "T-Rex — Full Colour",
    desc: "The Tyrannosaurus Rex from the ink studies, fully rendered in digital paint with naturalistic skin tones, muscle depth, and scale detail.",
    style: "Digital Painting",
  },
];

const mechaSeries = [
  {
    src: "/case-studies/the-lost-world/14.jpg",
    title: "Dino-Mech Variants",
    desc: "Two Dino-Mech designs for the T-Rex: a brushed silver/titanium variant and a red/gold Iron Man-inspired armour set. Each plate panel echoes real dinosaur anatomy re-engineered as mechanical armour.",
    style: "Concept Design",
    wide: true,
  },
];

const sceneIllustrations = [
  {
    src: "/case-studies/the-lost-world/18.jpg",
    title: "Nature vs Machine — The Face-Off",
    desc: "The series' centrepiece: a primordial T-Rex confronts its mechanical counterpart in a fog-drenched forest. The juxtaposition of organic scales against cold chrome is the core thesis of the project made visual.",
    style: "Scene Illustration",
    wide: true,
  },
  {
    src: "/case-studies/the-lost-world/20.jpg",
    title: "The Night Creature",
    desc: "A battle-scarred, undead-like prehistoric beast emerges from moonlit fog — exposed musculature visible beneath torn scales. A darker chapter exploring the horror genre within the prehistoric world.",
    style: "Scene Illustration",
    wide: true,
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {/* ── Hero ── */}
      <section className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden">
        {/* Background: fossil/bone SVG pattern */}
        <div className="pointer-events-none absolute inset-0">
          <svg
            className="h-full w-full opacity-[0.07]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="fossil"
                width="120"
                height="120"
                patternUnits="userSpaceOnUse"
              >
                {/* Bone shape */}
                <ellipse cx="30" cy="20" rx="10" ry="5" fill="none" stroke="#fff" strokeWidth="1.2" />
                <ellipse cx="90" cy="20" rx="10" ry="5" fill="none" stroke="#fff" strokeWidth="1.2" />
                <line x1="40" y1="20" x2="80" y2="20" stroke="#fff" strokeWidth="1.2" />
                <ellipse cx="30" cy="100" rx="10" ry="5" fill="none" stroke="#fff" strokeWidth="1.2" />
                <ellipse cx="90" cy="100" rx="10" ry="5" fill="none" stroke="#fff" strokeWidth="1.2" />
                <line x1="40" y1="100" x2="80" y2="100" stroke="#fff" strokeWidth="1.2" />
                {/* Scale/hexagon motif */}
                <polygon points="60,55 70,60 70,70 60,75 50,70 50,60" fill="none" stroke="#fff" strokeWidth="0.8" />
                <polygon points="20,55 30,60 30,70 20,75 10,70 10,60" fill="none" stroke="#fff" strokeWidth="0.8" />
                <polygon points="100,55 110,60 110,70 100,75 90,70 90,60" fill="none" stroke="#fff" strokeWidth="0.8" />
                {/* Claw marks */}
                <line x1="55" y1="30" x2="62" y2="42" stroke="#fff" strokeWidth="0.8" />
                <line x1="60" y1="30" x2="67" y2="42" stroke="#fff" strokeWidth="0.8" />
                <line x1="65" y1="30" x2="72" y2="42" stroke="#fff" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#fossil)" />
          </svg>
        </div>

        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]" />

        {/* Thumbnail faded behind */}
        <div
          className="pointer-events-none absolute inset-0 bg-center bg-cover opacity-20"
          style={{ backgroundImage: "url('/thumbnails/the-lost-world.jpg')" }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <FadeUp>
            <SectionLabel>Visual Design · Illustration</SectionLabel>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
              The Lost World
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              An exploration of prehistoric life through original illustration — from detailed pen &amp; ink studies
              to digital paintings and a speculative &ldquo;Dino-Mech&rdquo; concept that imagines what happens
              when ancient predators return through modern technology.
            </p>
          </FadeUp>

          <FadeUp delay={0.15} className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/70">
              Adobe Photoshop
            </span>
            <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/70">
              Pen &amp; Ink
            </span>
            <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/70">
              Digital Painting
            </span>
            <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/70">
              Concept Design
            </span>
            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.726zm-7.719-4.25h3.857c-.05-1.169-.74-2.006-1.93-2.006-1.23 0-1.79.75-1.927 2.006zM13 22H1v-2h12v2zm0-4H1v-2h12v2zm0-4H1V12h12v2zM3 6h9V4H3v2z" />
              </svg>
              View on Behance
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ── Project Details ── */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <FadeUp>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { label: "Medium", value: "Illustration & Digital Art" },
              { label: "Tools", value: "Adobe Photoshop" },
              { label: "Year", value: "2017" },
              { label: "Pieces", value: "13 Artworks" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* ── About ── */}
      <section className="mx-auto max-w-3xl px-6 pb-16">
        <FadeUp>
          <SectionLabel>About the Project</SectionLabel>
          <h2 className="text-3xl font-bold text-white">
            Bringing the Prehistoric Back to Life
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/70">
            <em>The Lost World</em> is a personal visual design project born from a fascination with prehistoric
            creatures and what it would mean if they existed today. The project spans two distinct disciplines:
            rigorous anatomical illustration through pen &amp; ink studies, and speculative concept design that
            reimagines these ancient predators as biomechanical machines.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Each piece begins with research into the creature&rsquo;s real anatomy — scale patterns, musculature,
            skeletal structure — before being translated into the chosen medium. The result is a collection that
            balances scientific curiosity with artistic expression, moving between monochrome line studies,
            colour portraits, dramatic scene compositions, and the &ldquo;Dino-Mech&rdquo; concept series.
          </p>
        </FadeUp>
      </section>

      {/* ── Ink Illustrations ── */}
      <section className="bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 01</SectionLabel>
            <h2 className="text-3xl font-bold text-white">
              Pen &amp; Ink Studies
            </h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The foundation of the project — each creature drawn from anatomical reference using traditional
              pen &amp; ink technique, then digitally cleaned. These studies informed all subsequent colour work.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {inkIllustrations.map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.07}>
                <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-[var(--accent)]/40 hover:bg-white/[0.06]">
                  <div className={`flex items-center justify-center p-6 ${item.bg}`} style={{ minHeight: 280 }}>
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-auto max-h-[260px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                      {item.style}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Scratchboard ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 02</SectionLabel>
            <h2 className="text-3xl font-bold text-white">
              Scratchboard — Light from Darkness
            </h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              Inverting the technique: instead of drawing dark marks on white, light is carved out of black.
              The scratchboard approach gives the T-Rex an otherworldly, almost luminescent quality.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="mt-12">
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-black transition-all duration-300 hover:border-[var(--accent)]/40">
              <div className="flex items-center justify-center bg-black p-10 sm:p-16">
                <img
                  src="/case-studies/the-lost-world/asx.jpg"
                  alt="T-Rex Scratchboard"
                  className="max-h-[480px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-white/10 p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Scratchboard
                </span>
                <h3 className="mt-1 text-lg font-bold text-white">T-Rex — Scratchboard</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  A white-on-black scratchboard study of the Tyrannosaurus Rex. The technique creates a dramatic,
                  high-contrast silhouette — luminous linework against a pure black ground, almost x-ray-like in
                  its revelation of surface detail.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Digital Colour Paintings ── */}
      <section className="bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 03</SectionLabel>
            <h2 className="text-3xl font-bold text-white">
              Digital Colour Paintings
            </h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The ink studies translated into full digital paintings using Adobe Photoshop. Colour, light, and
              texture breathe life into the creatures — making them feel tangible and alive.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {colorPaintings.map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.1}>
                <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-[var(--accent)]/40 hover:bg-white/[0.06]">
                  <div className="flex items-center justify-center bg-white p-6" style={{ minHeight: 320 }}>
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-auto max-h-[300px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                      {item.style}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dino-Mech Concept ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 04</SectionLabel>
            <h2 className="text-3xl font-bold text-white">
              The Dino-Mech Concept
            </h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              What if prehistoric predators returned — not as living flesh but as engineered machines?
              The Dino-Mech series applies armour plating and mechanical joints directly over real dinosaur
              anatomy. Two T-Rex variants were developed: a utilitarian titanium/silver build and a more
              iconic red-and-gold suit inspired by industrial design language.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="mt-12">
            <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-[var(--accent)]/40">
              <div className="flex items-center justify-center bg-white p-8 sm:p-12">
                <img
                  src="/case-studies/the-lost-world/14.jpg"
                  alt="Dino-Mech Variants"
                  className="max-h-[500px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-white/10 p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Concept Design
                </span>
                <h3 className="mt-1 text-lg font-bold text-white">
                  Dino-Mech T-Rex — Two Variants
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-semibold text-white">Variant A — Titanium</p>
                    <p className="mt-1 text-sm text-white/60">
                      Brushed silver and dark grey plating. Segmented armour panels echo the original rib and
                      scale structure. Designed for maximum protection — a war machine aesthetic.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-semibold text-white">Variant B — Combat Red</p>
                    <p className="mt-1 text-sm text-white/60">
                      Deep red and gold panelling with riveted joints. Draws on superhero and industrial mecha
                      design language — the predator as icon, as brand.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Scene Illustrations ── */}
      <section className="bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Chapter 05</SectionLabel>
            <h2 className="text-3xl font-bold text-white">
              Scene Illustrations
            </h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The culminating pieces — full scene compositions that place the creatures within atmospheric environments.
              These push beyond character studies into storytelling, raising questions about nature, technology, and survival.
            </p>
          </FadeUp>

          <div className="mt-12 flex flex-col gap-10">
            {sceneIllustrations.map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.1}>
                <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-[var(--accent)]/40">
                  <div className="overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      style={{ maxHeight: 560 }}
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                      {item.style}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60">{item.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Full Gallery ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <SectionLabel>Full Collection</SectionLabel>
            <h2 className="text-3xl font-bold text-white">All 13 Artworks</h2>
            <p className="mt-3 max-w-2xl text-base text-white/60">
              The complete set — every piece from the series displayed together.
            </p>
          </FadeUp>

          <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {[
              { src: "/case-studies/the-lost-world/18.jpg", alt: "T-Rex vs Mecha Face-Off", bg: "bg-[#1a1f1e]" },
              { src: "/case-studies/the-lost-world/15_edited.jpg", alt: "T-Rex Digital Painting", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/asx.jpg", alt: "T-Rex Scratchboard", bg: "bg-black" },
              { src: "/case-studies/the-lost-world/20.jpg", alt: "Night Creature", bg: "bg-[#0e1216]" },
              { src: "/case-studies/the-lost-world/13_edited_edited.jpg", alt: "Dino Head Portrait", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/12_edited.jpg", alt: "Mosasaurus", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/dfcvg.jpg", alt: "T-Rex Ink", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/rcfs.jpg", alt: "Spinosaurus Ink", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/zazx.jpg", alt: "Velociraptor Ink", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/asc.jpg", alt: "Raptor Head", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/sac.jpg", alt: "Saber-tooth Cat", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/sacsac.jpg", alt: "T-Rex Ink 2", bg: "bg-white" },
              { src: "/case-studies/the-lost-world/14.jpg", alt: "Mecha T-Rex Variants", bg: "bg-white" },
            ].map((item, i) => (
              <FadeUp key={i} delay={(i % 3) * 0.05} className="mb-6 break-inside-avoid">
                <div className={`group overflow-hidden rounded-2xl border border-white/10 ${item.bg} transition-all duration-300 hover:border-[var(--accent)]/50 hover:shadow-lg hover:shadow-[var(--accent)]/10`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reflection ── */}
      <section className="bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeUp>
            <SectionLabel>Reflection</SectionLabel>
            <h2 className="text-3xl font-bold text-white">What I Learnt</h2>
          </FadeUp>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                title: "Anatomy as Foundation",
                desc: "Every compelling creature design starts with an understanding of real anatomy. The ink studies built a vocabulary that made the colour work and concept designs feel grounded rather than arbitrary.",
              },
              {
                title: "Medium Shapes Meaning",
                desc: "The same T-Rex feels entirely different in ink vs scratchboard vs digital paint. The choice of medium carries as much meaning as the subject — an early lesson in intentional visual communication.",
              },
              {
                title: "The Value of a Series",
                desc: "Developing 13 connected pieces built a depth that single artworks cannot. A series creates its own internal logic, context, and progression — the whole is greater than the sum.",
              },
              {
                title: "Concept Design as Storytelling",
                desc: "The Dino-Mech concept required asking 'why' at every decision — why this plating, why these proportions. Translating narrative logic into design choices is a skill that carries directly into product and UX work.",
              },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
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
                <svg
                  className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7-7-7 7 7 7" />
                </svg>
                All Projects
              </Link>

              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                View on Behance
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}

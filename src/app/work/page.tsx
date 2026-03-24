"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";

const allProjects = [
  {
    title: "CG Mobile App",
    description:
      "A digital co-pilot for field teams, guiding sales reps and drivers through store visits, order taking, and daily tasks to boost sales.",
    href: "/work/cg-mobile-app",
    category: "Product Design",
    thumbnail: "/thumbnails/cg-mobile-app.png",
  },
  {
    title: "Design Systems — Extended",
    description:
      "Extending design systems with scalable UI components, navigation patterns, and visual consistency. July 2025 - Ongoing.",
    href: "/work/design-systems-extended",
    category: "Design Systems",
    thumbnail: "/thumbnails/design-systems-extended.png",
  },
  {
    title: "Bath Baby Boris",
    description:
      "An AR educational game teaching the basics of electronics to children aged 4–10 using physical figurines.",
    href: "/work/bath-baby-boris",
    category: "Game Design",
    thumbnail: "/thumbnails/bath-baby-boris.jpg",
  },
  {
    title: "GETMEGA Internal Design System",
    description:
      "Built an entire design system for GETMEGA's internal platform that manages and assists all its users in various ways.",
    href: "/work/getmega",
    category: "Design Systems",
    thumbnail: "/thumbnails/getmega.png",
  },
  {
    title: "The Future of Library",
    description:
      "A concept project exploring a new library experience using virtual reality technology alongside a new reading experience.",
    href: "/work/future-of-library",
    category: "UX / VR",
    thumbnail: "/thumbnails/future-of-library.jpg",
  },
  {
    title: "Mystical Places in India",
    description:
      "A data visualisation project exploring theories and rumors about mystical and magical stories in India for adventurous travellers.",
    href: "/work/mystical-places-india",
    category: "Data Visualisation",
    thumbnail: "/thumbnails/mystical-places-india.png",
  },
  {
    title: "Saucemen — The Chef Booking App",
    description:
      "Co-founded a platform for chefs to offer their services in Hyderabad, connecting culinary talent with customers.",
    href: "/work/saucemen",
    category: "Product Design",
    thumbnail: "/thumbnails/saucemen.png",
  },
  {
    title: "Bangalore, The Garden City",
    description:
      "An interactive data visualisation project exploring various types of flowering trees across Bangalore.",
    href: "/work/bangalore-garden-city",
    category: "Data Visualisation",
    thumbnail: "/thumbnails/bangalore-garden-city.png",
  },
  {
    title: "Making NID Healthier",
    description:
      "The MIG app promotes fitness and a healthy lifestyle through the motivation of the people around you.",
    href: "/work/making-nid-healthier",
    category: "UI/UX Design",
    thumbnail: "/thumbnails/making-nid-healthier.jpg",
  },
  {
    title: "Fighting Plastic Waste",
    description:
      "BINX aims to protect the environment by improving the plastic waste management system and changing how people dispose of waste.",
    href: "/work/fighting-plastic-waste",
    category: "UI/UX Design",
    thumbnail: "/thumbnails/fighting-plastic-waste.jpg",
  },
  {
    title: "Letterhunt",
    description:
      "Making the learning process of spelling exciting and adventurous rather than the normal repetitive exercise.",
    href: "/work/letterhunt",
    category: "Game Design",
    thumbnail: "/thumbnails/letterhunt.png",
  },
  {
    title: "Inequalities in Indian Cities",
    description:
      "Understanding difficulties faced by slum communities in India and using modern technology to improve their quality of life.",
    href: "/work/inequalities-indian-cities",
    category: "UX / ICT4D",
    thumbnail: "/thumbnails/inequalities-indian-cities.jpg",
  },
  {
    title: "The Lost World",
    description:
      "An exploration of prehistoric animals with the concept of their return — as dinosaur robots using modern technology.",
    href: "/work/the-lost-world",
    category: "Visual Design",
    thumbnail: "/thumbnails/the-lost-world.jpg",
  },
  {
    title: "An Alien Story",
    description:
      "A digital artwork exploring the aesthetic of alien creatures, creating a composition that tells a narrative.",
    href: "/work/an-alien-story",
    category: "Visual Design",
    thumbnail: "/thumbnails/an-alien-story.jpg",
  },
];

export default function WorkPage() {
  return (
    <div className="min-h-screen pt-16">
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            Work
          </h1>
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Case studies showcasing design thinking, UX process, and impact
            across design systems, product design, game design, and visual design.
          </p>
        </motion.div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.map((project, index) => (
            <ProjectCard key={project.href} {...project} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}

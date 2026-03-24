"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  description: string;
  href: string;
  category?: string;
  thumbnail?: string;
  featured?: boolean;
  index?: number;
}

export function ProjectCard({
  title,
  description,
  href,
  category,
  thumbnail,
  index = 0,
}: ProjectCardProps) {
  return (
    <motion.article
      className="h-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={href} className="block h-full">
        <motion.div
          className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--card-bg)] transition-all duration-300 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50"
          whileHover={{ y: -4 }}
          transition={{ duration: 0.25 }}
        >
          {/* Thumbnail */}
          {thumbnail && (
            <div className="px-4 pt-4">
              <div className="relative h-52 w-full overflow-hidden rounded-[14px] bg-[#0f0f0f]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbnail}
                  alt={title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--card-bg)] to-transparent" />
              </div>
            </div>
          )}

          {/* Card body — flex-col so the link always sits at the bottom */}
          <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
            {category && (
              <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-[var(--muted)]">
                {category}
              </span>
            )}
            <h3 className="font-[family-name:var(--font-instrument-serif)] text-2xl font-normal text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)] md:text-3xl">
              {title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
              {description}
            </p>
            <span className="mt-6 inline-block text-sm font-medium text-[var(--accent)] transition-all group-hover:translate-x-1">
              View case study →
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.article>
  );
}

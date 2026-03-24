import Link from "next/link";

interface CaseStudyLayoutProps {
  title: string;
  category?: string;
  children: React.ReactNode;
}

export function CaseStudyLayout({
  title,
  category,
  children,
}: CaseStudyLayoutProps) {
  return (
    <div className="min-h-screen pt-16">
      <article className="mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <Link
          href="/work"
          className="mb-12 inline-block text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)]"
        >
          ← Back to Work
        </Link>
        <header className="mb-16">
          {category && (
            <span className="mb-2 block text-sm font-medium uppercase tracking-wider text-[var(--muted)]">
              {category}
            </span>
          )}
          <h1 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal text-[var(--foreground)] md:text-5xl">
            {title}
          </h1>
        </header>
        <div className="prose prose-lg max-w-none">{children}</div>
      </article>
    </div>
  );
}

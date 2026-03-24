import { CaseStudyLayout } from "@/components/CaseStudyLayout";

export const metadata = {
  title: "Salesforce Design Subsystem | Hansroy Nemdharry",
  description:
    "Built a comprehensive design subsystem on the Salesforce Design System with the team.",
};

export default function SalesforceDesignSubsystemPage() {
  return (
    <CaseStudyLayout
      title="Salesforce Design Subsystem"
      category="Design Systems"
    >
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-instrument-serif)] mb-4 text-2xl font-normal text-[var(--foreground)]">
          Overview
        </h2>
        <p className="text-lg leading-relaxed text-[var(--foreground)]">
          One of the main projects my team and I worked on at Salesforce, where
          we built a comprehensive design subsystem on the Salesforce Design
          System, among other enhancements.
        </p>
        <ul className="mt-6 space-y-2 text-[var(--muted)]">
          <li><strong>Role:</strong> UI/UX Designer</li>
          <li><strong>Company:</strong> Salesforce</li>
          <li><strong>Period:</strong> Oct 2021 – Present</li>
        </ul>
      </section>

      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-instrument-serif)] mb-4 text-2xl font-normal text-[var(--foreground)]">
          Context
        </h2>
        <p className="text-lg leading-relaxed text-[var(--foreground)]">
          The Salesforce Design System serves as the foundation for products
          across the ecosystem. This project involved extending it with a
          subsystem tailored to specific product needs while maintaining
          consistency and scalability.
        </p>
      </section>

      <section>
        <h2 className="font-[family-name:var(--font-instrument-serif)] mb-4 text-2xl font-normal text-[var(--foreground)]">
          Let&apos;s Connect
        </h2>
        <p className="text-lg leading-relaxed text-[var(--foreground)]">
          I&apos;d be happy to discuss the details of this project, the design
          decisions, and the impact in a conversation. Feel free to reach out
          via the{" "}
          <a
            href="/contact"
            className="font-medium text-[var(--accent)] hover:underline"
          >
            Contact
          </a>{" "}
          page.
        </p>
      </section>
    </CaseStudyLayout>
  );
}

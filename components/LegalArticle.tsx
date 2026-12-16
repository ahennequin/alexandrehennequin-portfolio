import type { ReactNode } from "react";
import WaveformDivider from "@/components/WaveformDivider";

export default function LegalArticle({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  sections: { title: string; body: ReactNode[] }[];
}) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">
        {eyebrow}
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 font-mono text-xs text-graphite">{updated}</p>
      <WaveformDivider className="mt-10 text-signal" />

      <div className="mt-12 max-w-2xl space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              {section.title}
            </h2>
            {section.body.map((paragraph, index) => (
              <p key={index} className="mt-3 leading-relaxed text-graphite">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

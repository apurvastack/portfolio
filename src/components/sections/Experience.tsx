import Section from "@/components/ui/Section";
import { experience } from "@/data/profile";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="My Journey" title="Work" accent="Experience">
      <ol className="mx-auto max-w-3xl border-l border-border space-y-10 pl-6">
        {experience.map((e) => (
          <li key={e.org + e.period} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
            <p className="font-mono text-xs text-muted">{e.period}</p>
            <h3 className="font-semibold">{e.role} · <span className="text-muted">{e.org}</span></h3>
            <ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-muted">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}

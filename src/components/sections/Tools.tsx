import Section from "@/components/ui/Section";
import { tools, skillGroups } from "@/data/profile";

export default function Tools() {
  return (
    <Section id="tools" eyebrow="My Favorite Craft" title="Product Skills That" accent="Power My Work">
      <div className="mx-auto flex max-w-[700px] flex-wrap justify-center gap-4">
        {tools.map((t) => (
          <div key={t.name} className="flex h-40 w-28 flex-col items-center justify-center gap-3 rounded-[999px] border border-border bg-black/50 transition hover:-translate-y-1 hover:border-accent">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-blue to-accent text-xl">{t.icon}</span>
            <span className="px-2 text-center text-xs text-muted">{t.name}</span>
          </div>
        ))}
      </div>
      <div className="mt-14 space-y-5">
        {skillGroups.map((g) => (
          <div key={g.group} className="flex flex-wrap items-center justify-center gap-2">
            <span className="mr-2 font-mono text-xs uppercase tracking-wider text-accent2">{g.group}</span>
            {g.items.map((s) => <span key={s} className="rounded-full border border-border bg-card px-3 py-1 text-xs">{s}</span>)}
          </div>
        ))}
      </div>
    </Section>
  );
}

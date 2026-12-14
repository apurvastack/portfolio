"use client";
import { useState } from "react";
import Section from "@/components/ui/Section";
import { projects } from "@/data/profile";

const tabs = ["All", "Products", "AI", "Platform"];
const grads = ["from-indigo-500/30 to-purple-500/30", "from-purple-500/30 to-pink-500/20", "from-teal-500/25 to-blue-500/25"];

export default function Projects() {
  const [tab, setTab] = useState("All");
  const shown = projects.filter((p) => tab === "All" || p.category === tab);
  return (
    <Section id="projects" title="Recent" accent="Works">
      <div className="mb-10 flex justify-center gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-md px-4 py-1.5 text-xs font-medium transition ${tab === t ? "bg-gradient-to-r from-lime-300 to-teal-300 text-black" : "text-muted hover:text-foreground"}`}>{t}</button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <article key={p.title} className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:border-accent">
            <div className={`grid h-36 place-items-center bg-gradient-to-br ${grads[i % grads.length]} px-4 text-center`}>
              <p className="text-xl font-extrabold">{p.metric}</p>
            </div>
            <div className="p-5">
              <h3 className="font-semibold group-hover:text-accent">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((t) => <span key={t} className="font-mono text-xs text-accent2">#{t}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

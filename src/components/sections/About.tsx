import Section from "@/components/ui/Section";
import Avatar from "@/components/ui/Avatar";
import { profile, stats, education } from "@/data/profile";

export default function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Who is" accent={`${profile.name.split(" ")[0]}?`}>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="relative flex justify-center">
          <Avatar size={300} />
          <span className="absolute left-4 top-4 rounded-xl bg-white px-4 py-2 text-xs text-black shadow-lg">Impact<br /><b className="text-sm">₹30 Cr+</b></span>
          <span className="absolute bottom-4 right-4 rounded-full bg-white px-4 py-2 text-xs font-medium text-black shadow-lg">✅ CSPO Certified</span>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-muted">{profile.about}</p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-3xl font-extrabold">{s.value}</dt>
                <dd className="text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="pill-grad rounded-full px-5 py-2.5 text-sm">✉ {profile.email}</a>
            <a href={profile.resume} download className="rounded-full border border-border bg-card px-5 py-2.5 text-sm">⬇ Resume</a>
          </div>
          <p className="mt-6 text-xs text-muted">{education[0].degree} · {education[0].period}</p>
        </div>
      </div>
    </Section>
  );
}

import Section from "@/components/ui/Section";
import { profile } from "@/data/profile";
import ContactForm from "@/components/ui/ContactForm";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's" accent="Work Together">
      <div className="flex flex-col items-center text-center">
        <p className="text-muted">Open to opportunities and collaborations.</p>
        <a href={`mailto:${profile.email}`} className="mt-4 break-all text-2xl font-semibold gradient-green">{profile.email}</a>
        <a href={profile.resume} download className="mt-6 rounded-full pill-grad px-6 py-2.5 text-sm font-medium transition hover:opacity-90">Download resume</a>
        <ContactForm />
        <div className="mt-10 flex gap-5 text-sm text-muted">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">{s.label}</a>
          ))}
        </div>
      </div>
    </Section>
  );
}

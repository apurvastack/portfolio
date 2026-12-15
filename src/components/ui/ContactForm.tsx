"use client";
import { useState } from "react";
import { profile } from "@/data/profile";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${f.name}`);
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const field = "w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors";
  return (
    <form onSubmit={submit} className="mt-10 grid w-full max-w-xl gap-4 text-left">
      <label className="grid gap-1.5 text-sm text-muted">Name
        <input required value={f.name} onChange={set("name")} className={field} autoComplete="name" />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">Email
        <input required type="email" value={f.email} onChange={set("email")} className={field} autoComplete="email" />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">Message
        <textarea required rows={5} value={f.message} onChange={set("message")} className={field} />
      </label>
      <button className="justify-self-center rounded-full pill-grad px-6 py-2.5 text-sm font-medium hover:opacity-90 transition">
        Send message
      </button>
      <p className="text-center text-xs text-muted">Opens your email app with the message pre-filled.</p>
    </form>
  );
}

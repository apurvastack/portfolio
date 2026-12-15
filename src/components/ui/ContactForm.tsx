"use client";
import { useState } from "react";
import { profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "fallback";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const openMailClient = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${f.name}`);
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      if (res.ok) {
        setStatus("sent");
        setF({ name: "", email: "", message: "", website: "" });
        return;
      }
    } catch {
      /* network error: fall through to mailto */
    }
    setStatus("fallback");
    openMailClient();
  };

  const field = "w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors";

  if (status === "sent") {
    return (
      <div role="status" className="mt-10 w-full max-w-xl rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-lg font-semibold gradient-green">Message sent. Thank you!</p>
        <p className="mt-2 text-sm text-muted">I&apos;ll get back to you soon.</p>
        <button onClick={() => setStatus("idle")} className="mt-5 text-xs text-muted underline hover:text-foreground">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-10 grid w-full max-w-xl gap-4 text-left">
      {/* honeypot: hidden from people, filled by bots */}
      <input name="website" value={f.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <label className="grid gap-1.5 text-sm text-muted">Name
        <input required maxLength={100} value={f.name} onChange={set("name")} className={field} autoComplete="name" />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">Email
        <input required type="email" value={f.email} onChange={set("email")} className={field} autoComplete="email" />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">Message
        <textarea required minLength={5} maxLength={5000} rows={5} value={f.message} onChange={set("message")} className={field} />
      </label>
      <button disabled={status === "sending"} className="justify-self-center rounded-full pill-grad px-6 py-2.5 text-sm font-medium transition hover:opacity-90 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "fallback" && (
        <p role="status" className="text-center text-xs text-muted">
          Couldn&apos;t send directly, so I opened your email app instead. You can also write to {profile.email}.
        </p>
      )}
    </form>
  );
}

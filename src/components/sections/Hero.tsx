"use client";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import { profile, chips } from "@/data/profile";
import Avatar from "@/components/ui/Avatar";

const linkedin = profile.socials[0]?.href;

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-12">
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/25 blur-[150px]" />
      <motion.div variants={stagger} initial="hidden" animate="show"
        className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-[1fr_auto_1fr]">

        {/* left: highlight */}
        <motion.div variants={fadeUp} className="order-2 md:order-1">
          <div className="text-5xl font-serif leading-none text-white">&ldquo;</div>
          <p className="mt-2 max-w-xs text-sm text-muted">{profile.highlight}</p>
          <p className="mt-4 text-sm"><span className="font-semibold">9+ years</span> <span className="text-muted">of experience</span></p>
        </motion.div>

        {/* center: avatar + heading */}
        <div className="order-1 flex flex-col items-center text-center md:order-2">
          <motion.p variants={fadeUp} className="text-sm">Hello There!</motion.p>
          <motion.h1 variants={fadeUp} className="mt-1 text-4xl font-extrabold sm:text-6xl">
            I&apos;m <span className="gradient-text italic">{profile.name}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-2 text-sm text-muted">{profile.role}</motion.p>
          <motion.div variants={fadeUp} className="mt-6 animate-float"><Avatar size={300} /></motion.div>
          <motion.div variants={fadeUp} className="-mt-6 relative flex rounded-full border border-white/20 bg-black/60 p-1.5 backdrop-blur">
            <a href="#projects" className="pill-grad rounded-full px-6 py-2 text-sm font-medium">Portfolio</a>
            <a href="#contact" className="rounded-full px-6 py-2 text-sm font-medium">Hire Me</a>
          </motion.div>
        </div>

        {/* right: chips + socials + badge */}
        <motion.div variants={fadeUp} className="order-3 flex flex-col items-start gap-6 md:items-end">
          <div className="relative grid h-28 w-28 place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow">
              <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <circle cx="50" cy="50" r="48" fill="#3d4bd6" fillOpacity=".85" />
              <text fontSize="11" fontWeight="700" fill="#fff" letterSpacing="2"><textPath href="#c">HIRE ME • HIRE ME • HIRE ME •</textPath></text>
            </svg>
            <a href="#contact" aria-label="Contact" className="relative text-2xl">↗</a>
          </div>
          <div className="flex max-w-[260px] flex-wrap gap-2 md:justify-end">
            {chips.map((c, i) => (
              <span key={c} className={`rounded-full px-3 py-1.5 text-xs font-medium ${i % 2 ? "bg-black border border-border" : "bg-blue/80"}`}>{c}</span>
            ))}
          </div>
          <div className="text-sm">Find me on
            <div className="mt-2 flex gap-3 md:justify-end">
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="pill-grad grid h-9 w-9 place-items-center rounded-full text-xs font-bold">in</a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="pill-grad grid h-9 w-9 place-items-center rounded-full text-sm">@</a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

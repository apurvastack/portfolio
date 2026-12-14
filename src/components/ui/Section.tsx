"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export default function Section({ id, eyebrow, title, accent, children }:
  { id: string; eyebrow?: string; title: string; accent?: string; children: React.ReactNode }) {
  return (
    <motion.section id={id} variants={fadeUp} initial="hidden" whileInView="show"
      viewport={{ once: true, margin: "-80px" }} className="mx-auto max-w-6xl px-6 py-24 scroll-mt-14">
      <div className="mb-12 text-center">
        {eyebrow && <p className="text-xs text-muted">{eyebrow}</p>}
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title} {accent && <span className="gradient-green">{accent}</span>}</h2>
      </div>
      {children}
    </motion.section>
  );
}

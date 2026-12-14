import { roles } from "@/data/profile";

export default function Marquee() {
  const items = [...roles, ...roles];
  return (
    <div className="overflow-hidden border-y border-border bg-black/40 py-4">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[...items, ...items].map((r, i) => (
          <span key={i} className="flex items-center text-lg font-extrabold uppercase tracking-wide">
            <span className="px-6">{r}</span><span className="text-orange-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

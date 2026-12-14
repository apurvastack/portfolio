"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0, grow = false;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      grow = !!(e.target as HTMLElement).closest("a,button");
    };
    const tick = () => {
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      dot.current!.style.transform = `translate(${x - 3}px,${y - 3}px)`;
      ring.current!.style.transform = `translate(${rx - 18}px,${ry - 18}px) scale(${grow ? 1.6 : 1})`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", move); };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block" aria-hidden>
      <div ref={dot} className="absolute h-1.5 w-1.5 rounded-full bg-accent2" />
      <div ref={ring} className="absolute h-9 w-9 rounded-full border border-accent/70 transition-[scale] duration-200" />
    </div>
  );
}

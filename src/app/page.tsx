import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import Tools from "@/components/sections/Tools";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Tools />
      <Projects />
      <Experience />
      <Contact />
      <footer className="py-8 text-center text-xs text-muted">Built with Next.js</footer>
    </main>
  );
}

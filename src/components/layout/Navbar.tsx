import { profile } from "@/data/profile";

const links = ["about", "tools", "projects", "experience"];

export default function Navbar() {
  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <nav className="pill-grad mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full px-6 shadow-lg shadow-blue/20">
        <a href="#top" className="font-bold">{profile.name.split(" ")[0]}<span className="text-accent2">.</span></a>
        <ul className="hidden gap-7 text-sm sm:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l}`} className="capitalize opacity-90 hover:opacity-100">{l}</a></li>
          ))}
        </ul>
        <a href="#contact" className="rounded-full bg-black px-4 py-1.5 text-sm font-medium">Contact Me</a>
      </nav>
    </header>
  );
}

import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';
import { CANDIDATE } from '@/data/portfolio';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-white/10 bg-[#090909]/65 py-8 backdrop-blur-sm">
        <div className="site-container flex flex-col items-center justify-between gap-4 font-mono text-xs text-zinc-400 sm:flex-row">
          <div>
            © {new Date().getFullYear()} <span className="text-[#f5f5f5]">{CANDIDATE.fullName}</span>{' '}
            — {CANDIDATE.heroTitle}
          </div>
          <div className="flex items-center gap-3 text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-[#e0002a]" />
            <span>SYS.STATUS // NOMINAL</span>
          </div>
        </div>
      </footer>
    </>
  );
}

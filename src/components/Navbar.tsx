'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Download } from 'lucide-react';
import type Lenis from '@studio-freight/lenis';
import { CANDIDATE } from '@/data/portfolio';

const NAV_ITEMS = [
  { id: 'hero', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: [0, 0.08, 0.2],
      }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (!el) return;

    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header id="site-navbar" className="fixed inset-x-0 top-4 z-40 pointer-events-none">
        <div className="site-container">
          <div
            className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-md transition-all duration-300 pointer-events-auto ${
              scrolled
                ? 'border-white/15 bg-[#090909]/85 shadow-[0_16px_48px_rgba(0,0,0,0.72)]'
                : 'border-white/12 bg-[#090909]/55'
            }`}
          >
            {/* Brand Logo Left */}
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              data-magnetic
              className="group flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c40024]/60 bg-[#c40024]/15 text-[#e0002a] transition-colors group-hover:bg-[#c40024]/30">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="whitespace-nowrap font-syne text-sm font-extrabold tracking-tight text-[#f5f5f5] sm:text-lg">
                {CANDIDATE.brandName.replace('.', '')}
                <span className="text-[#e0002a]">.</span>
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    data-magnetic
                    className={`relative rounded-xl px-3.5 py-2 font-mono text-xs tracking-wider uppercase transition-colors ${
                      isActive ? 'text-[#f5f5f5]' : 'text-zinc-400 hover:text-[#f5f5f5]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-[#e0002a]/70 bg-[#c40024]/22 shadow-[0_0_20px_rgba(196,0,36,0.35)]"
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right DOWNLOAD CV Action + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href={CANDIDATE.resumePath}
                download="Sivaraman-M-Resume.pdf"
                data-magnetic
                className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-[#c40024]/60 bg-[#c40024]/15 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#f5f5f5] transition-all hover:border-[#e0002a] hover:bg-[#c40024]/30 hover:shadow-[0_0_20px_rgba(196,0,36,0.4)]"
              >
                <Download className="h-3.5 w-3.5 text-[#e0002a]" />
                DOWNLOAD CV
              </a>

              <button
                type="button"
                aria-label="Toggle Menu"
                onClick={() => setMobileOpen((prev) => !prev)}
                data-magnetic
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#f5f5f5] lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-20 z-40 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-white/15 bg-[#090909]/95 p-5 backdrop-blur-xl shadow-2xl lg:hidden"
          >
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e0002a]">
              // NAVIGATION MATRIX
            </div>
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left font-mono text-xs uppercase tracking-widest transition-colors ${
                      isActive
                        ? 'border border-[#c40024]/65 bg-[#c40024]/20 text-[#f5f5f5]'
                        : 'text-zinc-300 hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[#e0002a]">→</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 border-t border-white/10 pt-4">
              <a
                href={CANDIDATE.resumePath}
                download="Sivaraman-M-Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c40024] to-[#e0002a] px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-[#f5f5f5]"
              >
                DOWNLOAD CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

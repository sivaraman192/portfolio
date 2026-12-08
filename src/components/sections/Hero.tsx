'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Download, Terminal } from 'lucide-react';
import type Lenis from '@studio-freight/lenis';
import { CANDIDATE } from '@/data/portfolio';
import MagneticButton from '@/components/ui/MagneticButton';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const contentParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      const ctx = gsap.context(() => {
        const staggerEls = root.querySelectorAll('[data-hero-reveal]');
        gsap.fromTo(
          staggerEls,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, heroRef);

      // Subtle 3D mouse parallax on foreground composition
      let rafId = 0;
      let targetX = 0;
      let targetY = 0;
      let curX = 0;
      let curY = 0;
      let lastTime = performance.now();
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;

      const renderParallax = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
        lastTime = now;
        const alpha = 1 - Math.exp(-12 * dt);
        const dx = targetX - curX;
        const dy = targetY - curY;

        if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
          curX = targetX;
          curY = targetY;
          rafId = 0;
          return;
        }

        curX += dx * alpha;
        curY += dy * alpha;
        if (contentParallaxRef.current && !isCoarse) {
          contentParallaxRef.current.style.transform = `perspective(1000px) translate3d(${(
            curX * 8
          ).toFixed(2)}px, ${(curY * 6).toFixed(2)}px, 0) rotateX(${(-curY * 1.4).toFixed(
            2
          )}deg) rotateY(${(curX * 1.8).toFixed(2)}deg)`;
        }
        rafId = requestAnimationFrame(renderParallax);
      };

      const onMouseMove = (e: MouseEvent) => {
        if (isCoarse) return;
        targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        if (!rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderParallax);
        }
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });

      return () => {
        ctx.revert();
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onMouseMove);
      };
    }
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-dvh w-full flex-col justify-between pb-6 pt-24 sm:min-h-screen sm:pb-10 sm:pt-28"
    >
      <div className="site-container my-auto">
        <div
          ref={contentParallaxRef}
          className="mx-auto w-full will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Developer Name & Designation immediately visible */}
          <div data-hero-reveal className="mb-3 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c40024]/60 bg-[#090909]/60 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f5f5f5] backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#e0002a] animate-pulse" />
              {CANDIDATE.brandName}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#e0002a] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {CANDIDATE.heroTitle}
            </span>
          </div>

          <div
            data-hero-reveal
            className="mb-4 border-l-2 border-[#c40024] pl-3.5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-zinc-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-xs sm:tracking-[0.2em]"
          >
            {CANDIDATE.heroStack}
          </div>

          {/* Editorial Full-Screen Typography Overlay */}
          <h1
            data-hero-reveal
            className="font-oswald text-4xl font-bold uppercase leading-[0.92] tracking-tight text-[#f5f5f5] sm:text-5xl lg:text-[4.25rem] xl:text-[5.25rem]"
          >
            <span className="block drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">BUILDING IDEAS</span>
            <span className="block">
              <span className="text-[#f5f5f5] drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">
                INTO{' '}
              </span>
              <span
                className="bg-clip-text text-transparent drop-shadow-[0_6px_20px_rgba(196,0,36,0.45)]"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #f5f5f5 0%, #e0002a 55%, #c40024 100%)',
                }}
              >
                EXPERIENCES
              </span>
              <span className="text-[#e0002a]">.</span>
            </span>
          </h1>

          {/* CTA Buttons */}
          <div data-hero-reveal className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#c40024] to-[#e0002a] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#f5f5f5] shadow-[0_0_28px_rgba(196,0,36,0.5)] hover:shadow-[0_0_38px_rgba(224,0,42,0.72)] sm:w-auto"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              href={CANDIDATE.resumePath}
              download="Sivaraman-M-Resume.pdf"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-[#090909]/55 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#f5f5f5] backdrop-blur-sm hover:border-[#c40024] hover:bg-[#c40024]/20 sm:w-auto"
            >
              <Download className="h-4 w-4 text-[#e0002a]" />
              <span>DOWNLOAD RÉSUMÉ</span>
            </MagneticButton>
          </div>

          {/* Interactive Telemetry Strip */}
          <div
            data-hero-reveal
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/15 pt-4 font-mono text-xs sm:gap-x-8"
          >
            {CANDIDATE.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-zinc-300">
                  {metric.label}
                </span>
                <span className="font-oswald text-xl font-bold text-[#f5f5f5] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  <AnimatedCounter
                    value={metric.value}
                    decimals={metric.decimals}
                    suffix={metric.suffix}
                  />
                </span>
              </div>
            ))}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c40024]/50 bg-[#090909]/55 px-3.5 py-1.5 text-[10px] uppercase tracking-wider text-zinc-100 backdrop-blur-sm">
              <Terminal className="h-3 w-3 text-[#e0002a]" />
              {CANDIDATE.contactLocation}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="site-container relative z-10 flex items-center justify-between pt-3">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-300 transition-colors hover:text-[#f5f5f5]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-[#090909]/55 transition-colors group-hover:border-[#e0002a]">
            <ArrowDown className="h-3.5 w-3.5 text-[#e0002a] animate-bounce" />
          </span>
          <span>SCROLL TO EXPLORE</span>
        </button>

        <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400 sm:inline">
          MOVE CURSOR TO ILLUMINATE • SCROLL TO EXPLORE
        </span>
      </div>
    </section>
  );
}

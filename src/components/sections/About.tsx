'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Code2,
  Database,
  Sparkles,
} from 'lucide-react';
import { CANDIDATE } from '@/data/portfolio';
import SectionHeading from '@/components/ui/SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function About() {
  const leftCard = useScrollReveal<HTMLDivElement>();
  const rightCard = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative scroll-mt-20 py-14 lg:py-16">
      <div className="site-container">
        <SectionHeading
          eyebrow="02 // SYSTEM DOSSIER"
          titleLead="ABOUT"
          titleAccent="THE DEVELOPER"
          subtitle="FULL-STACK ARCHITECTURE • API INTEGRATION • DATABASE SYSTEMS"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Side: Profile Photo with Opaque Backing (suppresses background video behind photo area) */}
          <motion.div
            ref={leftCard.ref}
            initial={false}
            animate={
              leftCard.isVisible
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#030303] shadow-[0_24px_60px_rgba(0,0,0,0.85)] lg:col-span-5"
          >
            <div className="absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#e0002a]/80 to-transparent" />
            <div className="relative h-full min-h-[340px] w-full bg-[#030303] sm:min-h-[400px] md:max-h-[460px] lg:max-h-none">
              <img
                src={CANDIDATE.portraitPath}
                alt={CANDIDATE.fullName}
                width={1024}
                height={570}
                className="h-full w-full object-cover object-[50%_15%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/70 via-transparent to-transparent"
              />
            </div>
          </motion.div>

          {/* Bio & Core Strengths */}
          <motion.div
            ref={rightCard.ref}
            initial={false}
            animate={
              rightCard.isVisible
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.4, delay: 0.06, ease: 'easeOut' }}
            className="cine-glass flex flex-col justify-between rounded-3xl p-5 backdrop-blur-sm sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 sm:mb-6">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#e0002a]" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/40" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/20" />
                  <span className="ml-2 truncate font-mono text-xs text-zinc-400">
                    sivaraman@system:~/about.md
                  </span>
                </div>
                <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-[#e0002a]">
                  PROFILE // SUMMARY
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#f5f5f5] sm:text-[15px]">
                {CANDIDATE.summary}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {CANDIDATE.extendedBio}
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#030303]/65 p-4">
                  <Code2 className="h-5 w-5 text-[#e0002a]" />
                  <div className="mt-2.5 font-syne text-sm font-bold text-[#f5f5f5]">
                    Frontend &amp; UI/UX
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Responsive React, Tailwind CSS, Bootstrap, and Vite user interfaces.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#030303]/65 p-4">
                  <Database className="h-5 w-5 text-[#e0002a]" />
                  <div className="mt-2.5 font-syne text-sm font-bold text-[#f5f5f5]">
                    Backend &amp; Data
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Node.js, Express, Spring Boot REST APIs backed by MongoDB &amp; MySQL.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#030303]/65 p-4">
                  <Sparkles className="h-5 w-5 text-[#e0002a]" />
                  <div className="mt-2.5 font-syne text-sm font-bold text-[#f5f5f5]">
                    Real-Time &amp; AI
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    Socket.io channels, QR check-in systems, analytics &amp; AI recommendations.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#030303]/65 px-4 py-3 font-mono text-xs text-zinc-300">
              <span className="inline-flex items-center gap-2 text-[#f5f5f5]">
                <ShieldCheck className="h-4 w-4 text-[#e0002a]" />
                JWT Auth &amp; Role-Based Systems
              </span>
              <span className="text-zinc-400">Agile • Debugging • Performance Optimization</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

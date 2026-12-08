'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2, Cpu, Github, X } from 'lucide-react';
import type Lenis from '@studio-freight/lenis';
import type { ProjectItem } from '@/data/portfolio';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const savedScrollY = window.scrollY;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    lenis?.stop();

    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      lenis?.start();
      if (lenis) {
        lenis.scrollTo(savedScrollY, { immediate: true });
      }
      window.scrollTo(0, savedScrollY);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-6"
          style={{ perspective: '1400px' }}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.8, rotateY: -28, rotateX: 14, y: 28 }
            }
            animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.84, rotateY: 24, rotateX: -10, y: 20 }
            }
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-[#090909]/95 shadow-[0_32px_96px_rgba(0,0,0,0.92)]"
          >
            <div
              className="sticky top-0 z-20 h-[3px] w-full"
              style={{
                background: 'linear-gradient(90deg, #c40024, #e0002a, #f5f5f5)',
              }}
            />

            <div className="sticky top-[3px] z-20 flex items-start justify-between gap-4 border-b border-white/10 bg-[#090909]/95 px-5 py-4 backdrop-blur-md sm:px-8 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-[#e0002a]">{project.code}</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400">{project.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-syne text-xl font-bold text-[#f5f5f5] sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-[#c40024] hover:bg-[#c40024]/20 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-7 p-5 sm:p-8">
              <div className="space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  PROJECT SCREENSHOTS
                </div>
                <div className="grid gap-4">
                  {project.screenshots.map((shot) => (
                    <figure
                      key={shot.caption}
                      className="overflow-hidden rounded-2xl border border-white/12 bg-[#030303]"
                    >
                      <img
                        src={shot.src}
                        alt={shot.caption}
                        width={1200}
                        height={720}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <figcaption className="border-t border-white/10 px-4 py-2.5 font-mono text-xs text-zinc-400">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/12 bg-[#030303]/70 p-5">
                  <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e0002a]">
                    PROJECT OVERVIEW
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">{project.overview}</p>
                </div>

                <div className="rounded-2xl border border-white/12 bg-[#030303]/70 p-5">
                  <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
                    MY CONTRIBUTION
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">{project.contribution}</p>
                </div>
              </div>

              <div>
                <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  COMPLETE DESCRIPTION
                </div>
                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.fullDescription}
                </p>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
                  <Cpu className="h-4 w-4 text-[#e0002a]" />
                  MAIN FEATURES
                </div>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#030303]/60 p-3.5 text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c40024]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  <Code2 className="h-4 w-4 text-[#e0002a]" />
                  TECHNOLOGY STACK
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#f5f5f5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c40024] to-[#e0002a] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f5f5f5] shadow-[0_0_26px_rgba(196,0,36,0.5)] transition-all hover:-translate-y-0.5"
                    >
                      LIVE DEMO
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f5f5f5] transition-colors hover:border-[#c40024] hover:bg-[#c40024]/15"
                    >
                      <Github className="h-4 w-4 text-[#e0002a]" />
                      VIEW SOURCE CODE
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/15 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-zinc-400 transition-colors hover:text-white"
                >
                  CLOSE [ESC]
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

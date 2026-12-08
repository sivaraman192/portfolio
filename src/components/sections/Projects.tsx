'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Github,
  Layers,
  MoveHorizontal,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectModal from '@/components/ui/ProjectModal';

function getSequentialOffset(index: number, activeIndex: number, count: number): number {
  let diff = index - activeIndex;
  const half = count / 2;
  if (diff > half) diff -= count;
  if (diff < -half) diff += count;
  return diff;
}

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [stageWidth, setStageWidth] = useState(1100);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerDownXRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const pointerActiveRef = useRef(false);

  const count = PROJECTS.length;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateWidth = () => {
      setStageWidth(stage.clientWidth || 1100);
    };
    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(stage);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateWidth, { passive: true });
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const selectIndex = useCallback(
    (index: number) => {
      const normalized = ((index % count) + count) % count;
      setActiveIndex(normalized);
    },
    [count]
  );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button[data-project-action]')) return;
    pointerActiveRef.current = true;
    pointerDownXRef.current = e.clientX;
    dragDistanceRef.current = 0;
    setIsDragging(true);
    setDragOffset(0);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerActiveRef.current) return;
    const dx = e.clientX - pointerDownXRef.current;
    dragDistanceRef.current = Math.abs(dx);
    const clamped = Math.max(-140, Math.min(140, dx * 0.55));
    setDragOffset(clamped);
  };

  const finishDrag = () => {
    if (!pointerActiveRef.current) return;
    pointerActiveRef.current = false;
    setIsDragging(false);

    if (dragOffset <= -42) {
      handleNext();
    } else if (dragOffset >= 42) {
      handlePrev();
    }
    setDragOffset(0);
  };

  const onStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleCardClick = (index: number, project: ProjectItem) => {
    if (dragDistanceRef.current > 10) return;
    if (index === activeIndex) {
      setSelectedProject(project);
    } else {
      selectIndex(index);
    }
  };

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const isMobile = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;
  const sideShiftX = isMobile
    ? Math.round(stageWidth * 0.52)
    : isTablet
      ? Math.round(stageWidth * 0.36)
      : Math.min(400, Math.round(stageWidth * 0.3));

  return (
    <section id="projects" className="relative scroll-mt-20 py-14 lg:py-16">
      <div className="site-container">
        <SectionHeading
          eyebrow="03 // SEQUENTIAL PROJECT SHOWCASE"
          titleLead="FEATURED"
          titleAccent="PROJECTS"
          subtitle="ONE ACTIVE PROJECT AT A TIME • DRAG, USE ARROWS OR SELECT BY CODE"
        />

        {/* Sequential Controls Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090909]/65 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
            <MoveHorizontal className="h-3.5 w-3.5 text-[#e0002a]" />
            <span>
              {activeProject.code} • {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(count).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous project"
              onClick={handlePrev}
              data-magnetic
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#090909]/70 text-[#f5f5f5] backdrop-blur-sm transition-colors hover:border-[#c40024] hover:bg-[#c40024]/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={handleNext}
              data-magnetic
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#090909]/70 text-[#f5f5f5] backdrop-blur-sm transition-colors hover:border-[#c40024] hover:bg-[#c40024]/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Sequential One-by-One Stage (1 Active Center + Small Prev/Next Side Previews) */}
        <div
          ref={stageRef}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Featured Projects Showcase"
          onKeyDown={onStageKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={finishDrag}
          style={{ perspective: '1200px', touchAction: 'pan-y' }}
          className="relative mx-auto flex h-[505px] w-full select-none items-center justify-center overflow-hidden rounded-3xl focus-visible:outline-none sm:h-[540px] lg:h-[560px]"
        >
          {PROJECTS.map((project, index) => {
            const offset = getSequentialOffset(index, activeIndex, count);
            const isCenter = offset === 0;
            const isSidePreview = offset === -1 || offset === 1;
            const isHidden = !isCenter && !isSidePreview;

            const baseX = isCenter ? 0 : offset * sideShiftX;
            const targetX = baseX + (isHidden ? 0 : dragOffset * (isCenter ? 1 : 0.45));
            const targetScale = isCenter ? 1 : isSidePreview ? (isMobile ? 0.66 : 0.72) : 0.58;
            const targetRotateY = isCenter ? 0 : offset === -1 ? 14 : offset === 1 ? -14 : 0;
            const targetOpacity = isCenter ? 1 : isSidePreview ? (isMobile ? 0.14 : 0.42) : 0;
            const zIndex = isCenter ? 30 : isSidePreview ? 15 : 0;

            return (
              <motion.div
                key={project.id}
                aria-hidden={isHidden}
                initial={false}
                animate={{
                  x: targetX,
                  scale: targetScale,
                  rotateY: prefersReducedMotion ? 0 : targetRotateY,
                  opacity: targetOpacity,
                }}
                transition={
                  isDragging || prefersReducedMotion
                    ? { duration: 0.06, ease: 'linear' }
                    : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
                }
                style={{
                  zIndex,
                  transformStyle: 'preserve-3d',
                  pointerEvents: isHidden ? 'none' : 'auto',
                }}
                className="absolute w-full max-w-[440px] will-change-transform sm:w-[440px] lg:w-[480px]"
              >
                <article
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a, button[data-project-action]')) {
                      return;
                    }
                    handleCardClick(index, project);
                  }}
                  className={`cine-glass relative overflow-hidden rounded-3xl border backdrop-blur-sm transition-colors duration-300 ${
                    isCenter
                      ? 'border-[#e0002a]/80 shadow-[0_28px_72px_rgba(196,0,36,0.28)]'
                      : 'cursor-pointer border-white/15 hover:border-white/35'
                  }`}
                >
                  {/* Top Accent Line */}
                  <div
                    className="h-[2px] w-full"
                    style={{
                      background: isCenter
                        ? 'linear-gradient(90deg, transparent, #e0002a, transparent)'
                        : 'transparent',
                    }}
                  />

                  {/* Subtle Dim Overlay for Secondary Side Previews */}
                  {!isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 bg-[#030303]/45 transition-opacity duration-300 hover:bg-[#030303]/25"
                    />
                  )}

                  <div
                    role="button"
                    tabIndex={isHidden ? -1 : 0}
                    onClick={() => handleCardClick(index, project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleCardClick(index, project);
                      }
                    }}
                    className="block w-full cursor-pointer text-left focus-visible:outline-none"
                  >
                    <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-white/10 bg-[#030303]">
                      <img
                        src={project.previewImage}
                        alt={`${project.title} preview`}
                        width={1200}
                        height={675}
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/85 via-transparent to-transparent" />

                      <div className="absolute left-4 right-4 top-3.5 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#c40024]/60 bg-[#030303]/85 px-2.5 py-1 font-mono text-[11px] font-bold text-[#e0002a]">
                          <Layers className="h-3.5 w-3.5" />
                          {project.code}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#030303]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
                          <Expand className="h-3 w-3 text-[#e0002a]" />
                          {isCenter ? 'OPEN DETAILS' : offset === -1 ? 'PREV' : 'NEXT'}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e0002a]">
                        {project.category}
                      </div>
                      <h3 className="mt-1 line-clamp-2 font-syne text-[15px] font-bold text-[#f5f5f5] sm:text-base">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-zinc-300 sm:text-xs">
                        {project.overview}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack & Action Links (interactive when active in center) */}
                  <div
                    className={`px-4 pb-4 sm:px-5 sm:pb-5 ${
                      isCenter ? '' : 'pointer-events-none opacity-70'
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/12 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">
                      <button
                        type="button"
                        data-project-action
                        tabIndex={isCenter ? 0 : -1}
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.06] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f5f5f5] transition-colors hover:border-[#c40024]"
                      >
                        DETAILS
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-project-action
                          tabIndex={isCenter ? 0 : -1}
                          className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#c40024] to-[#e0002a] px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f5f5f5] transition-opacity hover:opacity-90"
                        >
                          LIVE DEMO
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-project-action
                          tabIndex={isCenter ? 0 : -1}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#030303]/70 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-200 transition-colors hover:border-[#c40024] hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5 text-[#e0002a]" />
                          CODE
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        {/* Sequential Project Selector Indicators */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => selectIndex(idx)}
                data-magnetic
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all sm:px-3.5 sm:py-2 sm:text-[11px] ${
                  isActive
                    ? 'border-[#e0002a] bg-[#c40024]/25 text-[#f5f5f5] shadow-[0_0_20px_rgba(196,0,36,0.35)]'
                    : 'border-white/15 bg-[#090909]/60 text-zinc-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? 'bg-[#e0002a]' : 'bg-zinc-600'
                  }`}
                />
                <span>{project.code}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

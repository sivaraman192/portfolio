'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import type Lenis from '@studio-freight/lenis';
import { TIMELINE_MILESTONES, type ExperienceMilestone } from '@/data/portfolio';
import SectionHeading from '@/components/ui/SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

type FilterOption = 'all' | 'work' | 'education';

const FILTERS: { key: FilterOption; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'work', label: 'EXPERIENCE' },
  { key: 'education', label: 'EDUCATION' },
];

function TimelineMilestoneCard({
  item,
  index,
}: {
  item: ExperienceMilestone;
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const isLeft = index % 2 === 0;
  const isWork = item.type === 'work';
  const isLatest = item.status === 'latest';

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.38, ease: 'easeOut' }}
      className={`relative flex flex-col sm:flex-row ${
        isLeft ? 'sm:justify-start' : 'sm:justify-end'
      }`}
    >
      {/* Glowing Timeline Node */}
      <div className="absolute left-3.5 top-6 z-20 -translate-x-1/2 sm:left-1/2 sm:top-7">
        <div className="relative flex h-5 w-5 items-center justify-center">
          {isLatest && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e0002a] opacity-75" />
          )}
          <span
            className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#030303] ${
              isLatest
                ? 'bg-[#e0002a] shadow-[0_0_14px_rgba(224,0,42,0.95)]'
                : 'bg-[#c40024] shadow-[0_0_10px_rgba(196,0,36,0.75)]'
            }`}
          />
        </div>
      </div>

      {/* Milestone Card */}
      <div
        className={`ml-8 w-auto max-w-[460px] sm:ml-0 sm:w-[46%] sm:max-w-none ${
          isLeft ? 'sm:pr-4' : 'sm:pl-4'
        }`}
      >
        <div className="cine-glass group relative overflow-hidden rounded-3xl p-5 backdrop-blur-sm transition-all duration-300 hover:border-[#c40024]/60 sm:p-6">
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e0002a]/80 to-transparent" />

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#c40024]/50 bg-[#c40024]/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#e0002a]">
              {isWork ? (
                <Briefcase className="h-3 w-3" />
              ) : (
                <GraduationCap className="h-3 w-3" />
              )}
              {item.badge ?? (isWork ? 'EXPERIENCE' : 'EDUCATION')}
            </span>

            {item.metric && (
              <span className="rounded-lg border border-white/15 bg-[#030303]/70 px-2.5 py-1 font-mono text-[11px] font-bold text-[#f5f5f5]">
                {item.metric}
              </span>
            )}
          </div>

          <h3 className="font-syne text-lg font-bold text-[#f5f5f5]">{item.title}</h3>
          <div className="mt-1 text-xs font-medium text-[#e0002a] sm:text-sm">{item.organization}</div>

          <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#e0002a]" />
              {item.period}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-zinc-400" />
              {item.location}
            </span>
          </div>

          <ul className="mt-4 space-y-2 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
            {item.highlights.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c40024]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/12 bg-[#030303]/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [filter, setFilter] = useState<FilterOption>('all');

  const filteredMilestones = TIMELINE_MILESTONES.filter((item) => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    lenis?.resize();
  }, [filter]);

  return (
    <section id="journey" className="relative scroll-mt-20 py-14 lg:py-16">
      <div className="site-container">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="04 // CHRONOLOGY & MILESTONES"
            titleLead="EXPERIENCE &"
            titleAccent="EDUCATION"
            subtitle="3 INDUSTRY INTERNSHIPS • 2 ACADEMIC MILESTONES"
            className="mb-0"
          />

          <div
            role="tablist"
            aria-label="Filter experience and education"
            className="inline-flex w-fit items-center gap-1 rounded-2xl border border-white/15 bg-[#090909]/80 p-1.5 backdrop-blur-sm"
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  data-magnetic
                  className={`relative rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active ? 'font-bold text-[#f5f5f5]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="timeline-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#c40024] shadow-[0_0_20px_rgba(196,0,36,0.5)]"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3.5 top-0 w-[2px] bg-gradient-to-b from-[#e0002a] via-[#c40024]/60 to-transparent sm:left-1/2 sm:-translate-x-1/2"
            style={{
              boxShadow: '0 0 18px rgba(196, 0, 36, 0.7)',
            }}
          />

          <div className="space-y-8 md:space-y-9">
            {filteredMilestones.map((item, idx) => (
              <TimelineMilestoneCard key={`${filter}-${item.id}`} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

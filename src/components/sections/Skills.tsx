'use client';

import { motion } from 'framer-motion';
import { Cloud, Code2, Cpu, Database, Layers, Server } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '@/data/portfolio';
import SectionHeading from '@/components/ui/SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function CategoryIcon({ id }: { id: string }) {
  switch (id) {
    case 'languages':
      return <Code2 className="h-5 w-5 text-[#e0002a]" />;
    case 'frontend':
      return <Layers className="h-5 w-5 text-[#e0002a]" />;
    case 'backend':
      return <Server className="h-5 w-5 text-[#e0002a]" />;
    case 'databases':
      return <Database className="h-5 w-5 text-[#e0002a]" />;
    case 'cloud':
      return <Cloud className="h-5 w-5 text-[#e0002a]" />;
    default:
      return <Cpu className="h-5 w-5 text-[#e0002a]" />;
  }
}

function SkillCategoryCard({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.36, delay: index * 0.04, ease: 'easeOut' }}
      className="cine-glass group relative overflow-hidden rounded-3xl p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c40024]/60 sm:p-6"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#c40024]/80 to-transparent opacity-65 transition-opacity group-hover:opacity-100" />

      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c40024]/45 bg-[#c40024]/12">
            <CategoryIcon id={category.id} />
          </span>
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              {category.code}
            </span>
            <h3 className="font-syne text-sm font-bold text-[#f5f5f5]">
              {category.label}
            </h3>
          </div>
        </div>
      </div>

      <p className="mb-4 text-xs leading-relaxed text-zinc-400">{category.summary}</p>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-xl border border-white/12 bg-[#030303]/70 px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition-colors hover:border-[#e0002a]/70 hover:text-white"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-14 lg:py-16">
      <div className="site-container">
        <SectionHeading
          eyebrow="05 // TECHNICAL ARCHITECTURE"
          titleLead="SKILLS &"
          titleAccent="CAPABILITIES"
          subtitle="LANGUAGES, FRAMEWORKS, DATABASES & INFRASTRUCTURE"
        />

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <SkillCategoryCard key={category.id} category={category} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

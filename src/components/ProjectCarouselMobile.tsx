'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, MessageSquare } from 'lucide-react';
import { SkillIcon } from './SkillIcon';
import type { ProjectItem, ProjectStatus } from '../data/portfolio';

const STATUS_META: Record<ProjectStatus, { label: string; textClass: string; lineClass: string }> = {
  ongoing: {
    label: 'Ongoing',
    textClass: 'text-amber-300',
    lineClass: 'bg-amber-400/70',
  },
  shipped: {
    label: 'Shipped',
    textClass: 'text-emerald-300',
    lineClass: 'bg-emerald-400/70',
  },
  completed: {
    label: 'Completed',
    textClass: 'text-sky-300',
    lineClass: 'bg-sky-400/70',
  },
  prototype: {
    label: 'Prototype',
    textClass: 'text-violet-300',
    lineClass: 'bg-violet-400/70',
  },
};

interface ProjectCarouselMobileProps {
  projects: ProjectItem[];
}

export function ProjectCarouselMobile({ projects }: ProjectCarouselMobileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateIndex = useCallback(() => {
    const el = containerRef.current;
    if (!el || !el.children.length) return;
    const scrollLeft = el.scrollLeft;
    const cardWidth = el.children[0].getBoundingClientRect().width + 16;
    const index = Math.round(scrollLeft / cardWidth);
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    setActiveIndex(clamped);
  }, [projects.length]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateIndex, { passive: true });
    return () => el.removeEventListener('scroll', updateIndex);
  }, [updateIndex]);

  const scrollTo = (index: number) => {
    const el = containerRef.current;
    if (!el || !el.children[index]) return;
    const target = el.children[index] as HTMLElement;
    el.scrollTo({
      left: target.offsetLeft - 16,
      behavior: 'auto',
    });
    setActiveIndex(index);
  };

  const handlePrev = () => {
    scrollTo(Math.max(0, activeIndex - 1));
  };

  const handleNext = () => {
    scrollTo(Math.min(projects.length - 1, activeIndex + 1));
  };

  return (
    <div className="w-full relative">
      {/* Quiet top index bar with step buttons */}
      <div className="flex items-center justify-between px-4 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-medium text-sky-400 tabular-nums">
            0{activeIndex + 1} / 0{projects.length}
          </span>
          <span className="text-xs text-slate-400">
            Swipe sideways
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            disabled={activeIndex === 0}
            aria-label="Previous project"
            className="h-9 w-9 rounded-xl bg-slate-900/90 border border-white/15 text-slate-200 flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none active:scale-[0.98] transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={activeIndex === projects.length - 1}
            aria-label="Next project"
            className="h-9 w-9 rounded-xl bg-slate-900/90 border border-white/15 text-slate-200 flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none active:scale-[0.98] transition-all"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Horizontal snap track preserving vertical page scroll */}
      <div
        ref={containerRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-3 pt-1 scroll-smooth no-scrollbar"
        style={{
          scrollPaddingInlineStart: '1rem',
          paddingInlineEnd: 'max(1rem, calc(100% - min(86vw, 360px) - 1rem))',
          overscrollBehaviorX: 'contain',
          overscrollBehaviorY: 'auto',
          touchAction: 'auto',
        }}
      >
        {projects.map((project, idx) => {
          const status = STATUS_META[project.status];
          const isActive = idx === activeIndex;

          return (
            <article
              key={project.number}
              className={`w-[86vw] max-w-[360px] shrink-0 snap-start rounded-2xl bg-[#090d16] border transition-all duration-300 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between min-h-[460px] ${
                isActive ? 'border-white/25' : 'border-white/10 opacity-80'
              }`}
              style={{ touchAction: 'auto' }}
            >
              <div>
                {/* Folio header */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium text-sky-400 tabular-nums">
                      {project.number}
                    </span>
                    <span className="text-slate-600">/</span>
                    <span className="text-[11px] font-medium text-slate-400 truncate">
                      {project.domain}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`h-2 w-0.5 rounded-full ${status.lineClass}`} aria-hidden="true" />
                    <span className={`font-mono text-[10px] font-medium tracking-[0.12em] uppercase ${status.textClass}`}>
                      {status.label}
                    </span>
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-xl font-medium text-white tracking-tight leading-snug mb-1">
                  {project.title}
                </h3>
                <p className="text-xs text-sky-300/90 font-normal mb-3">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-[13px] text-slate-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Hairline 2x2 Metrics */}
                <div className="grid grid-cols-2 border-y border-white/[0.08] mb-4">
                  {project.metrics.map((metric, mIdx) => {
                    const isLeftCol = mIdx % 2 === 0;
                    const isTopRow = mIdx < 2;
                    return (
                      <div
                        key={metric.label}
                        className={`py-2.5 ${isLeftCol ? 'pr-3 border-r border-white/[0.08]' : 'pl-3'} ${
                          isTopRow ? 'border-b border-white/[0.08]' : ''
                        }`}
                      >
                        <div className="font-mono text-base font-medium text-white tabular-nums leading-tight">
                          {metric.value}
                        </div>
                        <div className="text-[10.5px] text-slate-400 mt-0.5 leading-snug">
                          {metric.label}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Inline Stack */}
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 mb-5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300"
                    >
                      <SkillIcon name={tech} size={11} className="text-sky-300/85 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="font-mono text-[10.5px] text-slate-500">
                      +{project.stack.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex items-center gap-2 pt-3 border-t border-white/[0.08] mt-auto">
                {project.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 h-10 px-3 flex items-center justify-center gap-1.5 rounded-xl bg-sky-400 text-xs font-semibold tracking-wide text-slate-950 hover:bg-sky-300 active:scale-[0.98] transition-all whitespace-nowrap"
                    >
                      <Github size={13} className="shrink-0" />
                      <span className="truncate">{link.label}</span>
                      <ArrowUpRight size={13} className="shrink-0 opacity-75" />
                    </a>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex-1 h-10 px-3 flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.04] border border-white/15 text-xs font-medium tracking-wide text-slate-200 hover:border-white/35 hover:text-white active:scale-[0.98] transition-all whitespace-nowrap"
                    >
                      <MessageSquare size={13} className="text-sky-300 shrink-0" />
                      <span className="truncate">{link.label}</span>
                    </a>
                  ),
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Minimal dot indicators */}
      <div className="flex items-center justify-center gap-1.5 pt-3">
        {projects.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollTo(i)}
            aria-label={`Go to project ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex ? 'w-6 bg-sky-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
export default ProjectCarouselMobile;

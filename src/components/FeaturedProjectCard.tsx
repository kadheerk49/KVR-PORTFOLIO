'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, MessageSquare } from 'lucide-react';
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

interface FeaturedProjectCardProps {
  project: ProjectItem;
}

/**
 * Architectural two-column project sheet for desktop/tablet viewports.
 * Groups metrics via hairline dividers and numbered highlights instead of nested boxes.
 */
export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const status = STATUS_META[project.status];

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 48, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl bg-slate-950/92 backdrop-blur-2xl border border-white/15 hover:border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_60px_rgba(0,0,0,0.65)] transition-colors duration-300 p-7 lg:p-9"
    >
      {/* Top index & domain hairline */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-medium text-sky-400 tabular-nums">
            {project.number}
          </span>
          <span className="text-slate-600 select-none">/</span>
          <span className="text-xs font-medium tracking-wide text-slate-300">
            {project.domain}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className={`h-2 w-0.5 rounded-full ${status.lineClass}`} aria-hidden="true" />
          <span className={`font-mono text-[11px] font-medium tracking-[0.14em] uppercase ${status.textClass}`}>
            {status.label}
          </span>
        </div>
      </div>

      {/* Asymmetric 12-column editorial split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left narrative column */}
        <div className="lg:col-span-7 flex flex-col justify-between min-w-0">
          <div>
            <h3 className="text-2xl lg:text-[28px] font-medium text-white tracking-tight leading-tight mb-1.5">
              {project.title}
            </h3>
            <p className="text-sm text-sky-300/90 font-normal mb-4">
              {project.tagline}
            </p>
            <p className="text-sm lg:text-[15px] text-slate-300 leading-relaxed max-w-[62ch] mb-6">
              {project.description}
            </p>
          </div>

          {/* Numbered architecture highlights (no cyan bullet dots) */}
          <ol className="space-y-2.5 pt-4 border-t border-white/[0.06]">
            {project.highlights.map((highlight, idx) => (
              <li key={highlight} className="flex items-baseline gap-3 text-[13px] lg:text-sm text-slate-300 leading-relaxed">
                <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0 w-5">
                  0{idx + 1}
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Right telemetry, stack, and actions rail */}
        <div className="lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-8 flex flex-col justify-between gap-6 min-w-0">
          {/* Hairline-separated 2x2 spec matrix (no inner card boxes) */}
          <div className="grid grid-cols-2 border-y border-white/[0.08]">
            {project.metrics.map((metric, idx) => {
              const isLeftCol = idx % 2 === 0;
              const isTopRow = idx < 2;
              return (
                <div
                  key={metric.label}
                  className={`py-3.5 ${isLeftCol ? 'pr-4 border-r border-white/[0.08]' : 'pl-4'} ${
                    isTopRow ? 'border-b border-white/[0.08]' : ''
                  }`}
                >
                  <div className="font-mono text-xl lg:text-2xl font-medium text-white tabular-nums tracking-tight leading-tight">
                    {metric.value}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 font-normal leading-snug">
                    {metric.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Clean inline technology stack (no tag-soup pill boxes) */}
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500 mb-3">
              Stack
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300"
                >
                  <SkillIcon name={tech} size={13} className="text-sky-300/85 shrink-0" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Grounded action row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {project.links.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/cta inline-flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-xs font-semibold tracking-wide text-slate-950 transition-all duration-200 hover:bg-sky-300 active:scale-[0.98] whitespace-nowrap"
                >
                  <Github size={14} className="shrink-0" />
                  <span>{link.label}</span>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 opacity-75 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  />
                </a>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] border border-white/15 px-4 py-2.5 text-xs font-medium tracking-wide text-slate-200 transition-all duration-200 hover:border-white/35 hover:bg-white/[0.08] hover:text-white active:scale-[0.98] whitespace-nowrap"
                >
                  <MessageSquare size={14} className="text-sky-300 shrink-0" />
                  <span>{link.label}</span>
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default FeaturedProjectCard;

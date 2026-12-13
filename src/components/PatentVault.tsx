'use client';

import { useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion';
import {
  FileText,
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  RotateCcw,
} from 'lucide-react';
import type { PatentItem } from '../data/portfolio';

interface PatentVaultProps {
  patents: PatentItem[];
  onOpenPatent: (index: number) => void;
}

type TabKey = 'overview' | 'claims' | 'registry';

const TABS: readonly { id: TabKey; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'claims', label: 'Claims' },
  { id: 'registry', label: 'Registry' },
];

/**
 * Desktop Patent Dossier Card:
 * Opaque dark-slate container with cursor-tracked spotlight, unified sky accent,
 * single-line underline tabs, and hairline-divided architectural specifications.
 */
function PatentDossierCard({
  patent,
  index,
  onOpenPdf,
}: {
  patent: PatentItem;
  index: number;
  onOpenPdf: () => void;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.12), transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full flex flex-col justify-between rounded-2xl bg-[#090d16] border border-white/15 hover:border-sky-400/35 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-colors duration-300 overflow-hidden"
    >
      {/* Pointer-tracked spotlight sheen */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlightBackground }}
        />
      )}

      <div className="relative z-10 flex flex-col flex-1">
        {/* Clean single-line folio metadata bar */}
        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-medium text-sky-400 tabular-nums">
              {patent.number}
            </span>
            <span className="text-slate-600 select-none">/</span>
            <span className="font-mono text-xs font-medium tracking-wider text-slate-200 tabular-nums">
              {patent.publicationNo}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-0.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-emerald-300">
              Published
            </span>
          </div>
        </div>

        {/* Subsystem, Title & Applicant */}
        <div className="mb-5">
          <p className="text-xs font-medium text-sky-300/90 mb-2">
            {patent.subsystem}
          </p>
          <h4 className="text-xl sm:text-2xl font-medium text-white leading-snug tracking-tight mb-3">
            {patent.title}
          </h4>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Building2 size={13} className="text-sky-400/80 shrink-0" />
              {patent.applicant}
            </span>
            <span className="text-slate-600 select-none">/</span>
            <span className="font-mono text-[11px] text-slate-300">
              {patent.role}
            </span>
          </div>
        </div>

        {/* Single-line architectural underline tabs */}
        <div
          role="tablist"
          aria-label={`Details for ${patent.title}`}
          className="flex items-center gap-6 border-b border-white/[0.08] mb-5"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-2.5 text-xs font-mono tracking-wide whitespace-nowrap transition-colors duration-200 cursor-pointer outline-none ${
                  isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId={`patent-underline-${patent.number}`}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 360, damping: 30 }
                    }
                    className="absolute left-0 right-0 -bottom-px h-0.5 bg-sky-400"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab content area */}
        <div className="min-h-[168px] flex-1 flex flex-col justify-center mb-6">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-slate-300 leading-relaxed">
                  {patent.summary}
                </p>
              </motion.div>
            )}

            {activeTab === 'claims' && (
              <motion.ol
                key="claims"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="divide-y divide-white/[0.06] border-y border-white/[0.06]"
              >
                {patent.specs.map((spec, sIdx) => (
                  <li key={spec} className="flex items-baseline gap-3 py-2.5 text-xs sm:text-sm text-slate-200">
                    <span className="font-mono text-[11px] text-sky-400/90 tabular-nums shrink-0 w-5">
                      0{sIdx + 1}
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </motion.ol>
            )}

            {activeTab === 'registry' && (
              <motion.div
                key="registry"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 border-y border-white/[0.08]"
              >
                <div className="py-3 pr-4 border-r border-b border-white/[0.08]">
                  <span className="block text-[11px] text-slate-400 mb-0.5">
                    Application No.
                  </span>
                  <span className="font-mono text-sm font-medium text-white tabular-nums">
                    {patent.applicationNo}
                  </span>
                </div>
                <div className="py-3 pl-4 border-b border-white/[0.08]">
                  <span className="block text-[11px] text-slate-400 mb-0.5">
                    Filing Date
                  </span>
                  <span className="font-mono text-sm font-medium text-white tabular-nums">
                    {patent.filed}
                  </span>
                </div>
                <div className="py-3 pr-4 border-r border-white/[0.08]">
                  <span className="block text-[11px] text-slate-400 mb-0.5">
                    Publication Date
                  </span>
                  <span className="font-mono text-sm font-medium text-white tabular-nums">
                    {patent.published}
                  </span>
                </div>
                <div className="py-3 pl-4">
                  <span className="block text-[11px] text-slate-400 mb-0.5">
                    Jurisdiction
                  </span>
                  <span className="font-mono text-sm font-medium text-white">
                    IPO, New Delhi
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Primary Action */}
      <div className="relative z-10 pt-4 border-t border-white/[0.08]">
        <button
          type="button"
          onClick={onOpenPdf}
          className="group/btn w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs tracking-wide transition-all duration-200 active:scale-[0.98] whitespace-nowrap cursor-pointer"
        >
          <FileText size={14} className="shrink-0" />
          <span>View Official Patent PDF</span>
          <ArrowUpRight
            size={14}
            className="shrink-0 opacity-75 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
        </button>
      </div>
    </motion.article>
  );
}

/**
 * Mobile: Interactive 3D Double-Sided Flippable Patent Card
 * Unified opaque #090d16 surface and sky-400 accent without dual neon colors.
 */
function MobileFlippablePatentCard({
  patent,
  onOpenPdf,
}: {
  patent: PatentItem;
  onOpenPdf: () => void;
}) {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full [perspective:1400px]">
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={
          reduceMotion
            ? { duration: 0.01 }
            : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
        }
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full min-h-[500px]"
      >
        {/* Front Face: Overview */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="w-full rounded-2xl bg-[#090d16] border border-white/15 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] flex flex-col justify-between min-h-[500px]"
        >
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-medium text-sky-400 tabular-nums">
                  {patent.number}
                </span>
                <span className="text-slate-600">/</span>
                <span className="font-mono text-xs font-medium text-slate-200 tabular-nums">
                  {patent.publicationNo}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-white/15 bg-white/[0.04] text-[11px] font-mono text-sky-300 active:scale-[0.97] transition-transform cursor-pointer"
              >
                <RotateCw size={11} />
                <span>Claims</span>
              </button>
            </div>

            <p className="text-xs font-medium text-sky-300/90 mb-1.5">
              {patent.subsystem}
            </p>
            <h4 className="text-lg font-medium text-white leading-snug tracking-tight mb-2.5">
              {patent.title}
            </h4>

            <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
              <span className="text-slate-300 truncate">{patent.applicant}</span>
              <span className="text-slate-600">/</span>
              <span className="font-mono text-[11px] text-slate-300 shrink-0">
                {patent.role}
              </span>
            </div>

            <p className="text-[13px] text-slate-300 leading-relaxed">
              {patent.summary}
            </p>
          </div>

          <div className="pt-4 border-t border-white/[0.08] mt-5 space-y-2.5">
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 flex items-center justify-center gap-2 text-xs font-mono text-slate-200 active:scale-[0.98] transition-all cursor-pointer"
            >
              <RotateCw size={12} className="text-sky-400" />
              <span>Flip for Claims &amp; Registry</span>
            </button>

            <button
              type="button"
              onClick={onOpenPdf}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs tracking-wide active:scale-[0.98] transition-all cursor-pointer"
            >
              <FileText size={14} />
              <span>View Official Patent PDF</span>
              <ArrowUpRight size={13} className="opacity-75" />
            </button>
          </div>
        </div>

        {/* Back Face: Claims & Registry */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 w-full h-full rounded-2xl bg-[#090d16] border border-white/15 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.08]">
              <span className="font-mono text-xs font-medium text-slate-200 uppercase tracking-wider">
                Claims &amp; Registry
              </span>

              <button
                type="button"
                onClick={() => setIsFlipped(false)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-white/15 bg-white/[0.04] text-[11px] font-mono text-sky-300 active:scale-[0.97] transition-transform cursor-pointer"
              >
                <RotateCcw size={11} />
                <span>Overview</span>
              </button>
            </div>

            <ol className="divide-y divide-white/[0.06] border-y border-white/[0.06] mb-5">
              {patent.specs.map((spec, sIdx) => (
                <li key={spec} className="flex items-baseline gap-2.5 py-2 text-xs text-slate-200">
                  <span className="font-mono text-[10.5px] text-sky-400 tabular-nums shrink-0">
                    0{sIdx + 1}
                  </span>
                  <span className="truncate">{spec}</span>
                </li>
              ))}
            </ol>

            <div className="grid grid-cols-2 border-y border-white/[0.08] font-mono">
              <div className="py-2.5 pr-3 border-r border-b border-white/[0.08]">
                <span className="block font-sans text-[10px] text-slate-400 mb-0.5">
                  App Number
                </span>
                <span className="text-xs font-medium text-white tabular-nums">
                  {patent.applicationNo}
                </span>
              </div>
              <div className="py-2.5 pl-3 border-b border-white/[0.08]">
                <span className="block font-sans text-[10px] text-slate-400 mb-0.5">
                  Filed
                </span>
                <span className="text-xs font-medium text-white tabular-nums">
                  {patent.filed}
                </span>
              </div>
              <div className="py-2.5 pr-3 border-r border-white/[0.08]">
                <span className="block font-sans text-[10px] text-slate-400 mb-0.5">
                  Published
                </span>
                <span className="text-xs font-medium text-white tabular-nums">
                  {patent.published}
                </span>
              </div>
              <div className="py-2.5 pl-3">
                <span className="block font-sans text-[10px] text-slate-400 mb-0.5">
                  Authority
                </span>
                <span className="text-xs font-medium text-white">
                  IPO, India
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] mt-4 space-y-2.5">
            <button
              type="button"
              onClick={() => setIsFlipped(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 flex items-center justify-center gap-2 text-xs font-mono text-slate-200 active:scale-[0.98] transition-all cursor-pointer"
            >
              <RotateCcw size={12} className="text-sky-400" />
              <span>Flip Back to Overview</span>
            </button>

            <button
              type="button"
              onClick={onOpenPdf}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs tracking-wide active:scale-[0.98] transition-all cursor-pointer"
            >
              <FileText size={14} />
              <span>View Official Patent PDF</span>
              <ArrowUpRight size={13} className="opacity-75" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * PatentVault:
 * - Desktop: Side-by-side opaque architectural dockets with clean underline tabs.
 * - Mobile: Segmented selector + swipeable 3D flippable patent card.
 */
export function PatentVault({ patents, onOpenPatent }: PatentVaultProps) {
  const [mobileIndex, setMobileIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0);
  const reduceMotion = useReducedMotion();

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const swipeThreshold = 40;
    const velocityThreshold = 200;

    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      if (mobileIndex < patents.length - 1) {
        setDirection(1);
        setMobileIndex((prev) => prev + 1);
      }
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      if (mobileIndex > 0) {
        setDirection(-1);
        setMobileIndex((prev) => prev - 1);
      }
    }
  };

  const selectPatent = (idx: number) => {
    if (idx !== mobileIndex) {
      setDirection(idx > mobileIndex ? 1 : -1);
      setMobileIndex(idx);
    }
  };

  return (
    <div className="w-full">
      {/* Desktop: Paired Architectural Patent Dockets */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-6 xl:gap-8 items-stretch">
        {patents.map((patent, idx) => (
          <PatentDossierCard
            key={patent.publicationNo}
            patent={patent}
            index={idx}
            onOpenPdf={() => onOpenPatent(idx)}
          />
        ))}
      </div>

      {/* Mobile: Segmented Selector + 3D Flippable Swipe Deck */}
      <div className="block lg:hidden relative">
        <div className="flex items-center p-1 rounded-2xl bg-[#090d16] border border-white/15 mb-4">
          {patents.map((p, idx) => {
            const isSelected = mobileIndex === idx;
            return (
              <button
                key={p.publicationNo}
                type="button"
                onClick={() => selectPatent(idx)}
                className="relative flex-1 py-2.5 px-3 rounded-xl text-xs font-mono tracking-wide transition-colors duration-200 outline-none select-none text-center cursor-pointer"
              >
                {isSelected && (
                  <motion.div
                    layoutId="mobile-patent-active-pill"
                    className="absolute inset-0 rounded-xl bg-white/10 border border-white/15"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 350, damping: 28 }
                    }
                  />
                )}
                <span
                  className={`relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap ${
                    isSelected ? 'text-white font-semibold' : 'text-slate-400'
                  }`}
                >
                  <span className="text-sky-400">{p.number}</span>
                  <span className="truncate">
                    {p.number === '01' ? 'Quantum Chiplet' : 'Adaptive Lighting'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative py-1 min-h-[510px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={mobileIndex}
              custom={direction}
              variants={{
                enter: (dir: number) =>
                  reduceMotion
                    ? { opacity: 0 }
                    : { x: dir > 0 ? 50 : -50, rotateY: dir > 0 ? 16 : -16, opacity: 0 },
                center: { x: 0, rotateY: 0, opacity: 1 },
                exit: (dir: number) =>
                  reduceMotion
                    ? { opacity: 0 }
                    : { x: dir < 0 ? 50 : -50, rotateY: dir < 0 ? 16 : -16, opacity: 0 },
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
              className="touch-pan-y"
            >
              <MobileFlippablePatentCard
                patent={patents[mobileIndex]}
                onOpenPdf={() => onOpenPatent(mobileIndex)}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between mt-4 px-2">
          <div className="flex items-center gap-2">
            {patents.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => selectPatent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === mobileIndex ? 'w-6 bg-sky-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to patent ${i + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => selectPatent(0)}
              disabled={mobileIndex === 0}
              aria-label="Previous Patent"
              className="p-2 rounded-xl border border-white/15 bg-[#090d16] text-slate-200 disabled:opacity-30 disabled:pointer-events-none active:scale-[0.97] transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => selectPatent(1)}
              disabled={mobileIndex === patents.length - 1}
              aria-label="Next Patent"
              className="p-2 rounded-xl border border-white/15 bg-[#090d16] text-slate-200 disabled:opacity-30 disabled:pointer-events-none active:scale-[0.97] transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatentVault;

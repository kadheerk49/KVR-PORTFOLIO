'use client';

import { useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { ArrowUpRight, Building2, FileText, RotateCcw, RotateCw } from 'lucide-react';
import TiltedCard, { TiltedCardLayer } from './TiltedCard';
import type { PatentItem } from '../data/portfolio';

interface PatentVaultProps {
  patents: PatentItem[];
  onOpenPatent: (index: number) => void;
}

function PdfActionButton({
  disabled,
  onOpenPdf,
}: {
  disabled: boolean;
  onOpenPdf: () => void;
}) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onOpenPdf();
  };

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <button
      type="button"
      tabIndex={disabled ? -1 : 0}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      className="group/btn w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs tracking-wide transition-colors duration-200 active:scale-[0.98] whitespace-nowrap cursor-pointer"
    >
      <FileText size={14} className="shrink-0" />
      <span>View Official Patent PDF</span>
      <ArrowUpRight
        size={14}
        className="shrink-0 opacity-75 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
      />
    </button>
  );
}

function PatentTiltedDossierCard({
  patent,
  index,
  onOpenPdf,
}: {
  patent: PatentItem;
  index: number;
  onOpenPdf: () => void;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  const frontFace = (
    <div className="relative h-full w-full bg-[#090d16]">
      <TiltedCardLayer
        depth={10}
        className={`p-5 sm:p-7 flex flex-col justify-between ${isFlipped ? 'pointer-events-none' : ''}`}
      >
        <div>
          {/* Folio metadata header */}
          <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-sky-400 tabular-nums">
                {patent.number}
              </span>
              <span className="text-slate-600 select-none">/</span>
              <span className="font-mono text-xs font-medium tracking-wider text-slate-200 tabular-nums">
                {patent.publicationNo}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="h-2 w-0.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-emerald-300">
                Published
              </span>
            </div>
          </div>

          {/* Subsystem, title, attribution */}
          <p className="text-xs font-medium text-sky-300/90 mb-1.5">
            {patent.subsystem}
          </p>
          <h4 className="text-lg sm:text-xl font-medium text-white leading-snug tracking-tight mb-2.5">
            {patent.title}
          </h4>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400 mb-4">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Building2 size={13} className="text-sky-400/80 shrink-0" />
              {patent.applicant}
            </span>
            <span className="text-slate-600 select-none">/</span>
            <span className="font-mono text-[11px] text-slate-300">
              {patent.role}
            </span>
          </div>

          {/* Executive abstract */}
          <p className="text-[13px] sm:text-sm text-slate-300 leading-relaxed">
            {patent.summary}
          </p>
        </div>

        {/* Bottom flip prompt & primary PDF action */}
        <div className="pt-3.5 border-t border-white/[0.08] space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-sky-300/90">
              <RotateCw size={12} className="shrink-0" />
              <span>{isFlipped ? 'Overview' : 'Tap card for claims & registry'}</span>
            </span>
            <span className="text-slate-500">1 / 2</span>
          </div>

          <PdfActionButton disabled={isFlipped} onOpenPdf={onOpenPdf} />
        </div>
      </TiltedCardLayer>
    </div>
  );

  const backFace = (
    <div className="relative h-full w-full bg-[#090d16]">
      <TiltedCardLayer
        depth={10}
        className={`p-5 sm:p-7 flex flex-col justify-between ${!isFlipped ? 'pointer-events-none' : ''}`}
      >
        <div>
          {/* Back face header */}
          <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-white/[0.08]">
            <span className="font-mono text-xs font-medium tracking-wider uppercase text-slate-200">
              Claims &amp; Registry
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300/90">
              <RotateCcw size={12} className="shrink-0" />
              <span>Tap card to flip back</span>
            </span>
          </div>

          {/* Numbered key technical claims */}
          <div className="mb-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500 mb-2">
              Technical Claims
            </p>
            <ol className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {patent.specs.map((spec, sIdx) => (
                <li key={spec} className="flex items-baseline gap-3 py-2 text-xs sm:text-[13px] text-slate-200">
                  <span className="font-mono text-[11px] text-sky-400 tabular-nums shrink-0 w-5">
                    0{sIdx + 1}
                  </span>
                  <span>{spec}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Official IPO Registry hairline ledger */}
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500 mb-2">
              IPO Filing Record
            </p>
            <div className="grid grid-cols-2 border-y border-white/[0.08]">
              <div className="py-2.5 pr-3 border-r border-b border-white/[0.08]">
                <span className="block text-[10.5px] text-slate-400 mb-0.5">
                  Application No.
                </span>
                <span className="font-mono text-xs sm:text-sm font-medium text-white tabular-nums">
                  {patent.applicationNo}
                </span>
              </div>
              <div className="py-2.5 pl-3 border-b border-white/[0.08]">
                <span className="block text-[10.5px] text-slate-400 mb-0.5">
                  Filing Date
                </span>
                <span className="font-mono text-xs sm:text-sm font-medium text-white tabular-nums">
                  {patent.filed}
                </span>
              </div>
              <div className="py-2.5 pr-3 border-r border-white/[0.08]">
                <span className="block text-[10.5px] text-slate-400 mb-0.5">
                  Publication Date
                </span>
                <span className="font-mono text-xs sm:text-sm font-medium text-white tabular-nums">
                  {patent.published}
                </span>
              </div>
              <div className="py-2.5 pl-3">
                <span className="block text-[10.5px] text-slate-400 mb-0.5">
                  Jurisdiction
                </span>
                <span className="font-mono text-xs sm:text-sm font-medium text-white">
                  IPO, New Delhi
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom flip prompt & primary PDF action */}
        <div className="pt-3.5 border-t border-white/[0.08] space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-sky-300/90">
              <RotateCcw size={12} className="shrink-0" />
              <span>Tap card for overview</span>
            </span>
            <span className="text-slate-500">2 / 2</span>
          </div>

          <PdfActionButton disabled={!isFlipped} onOpenPdf={onOpenPdf} />
        </div>
      </TiltedCardLayer>
    </div>
  );

  return (
    <TiltedCard
      containerWidth="100%"
      containerHeight="var(--patent-h)"
      imageWidth="100%"
      imageHeight="var(--patent-h)"
      captionText={isFlipped ? 'Click card for overview' : 'Click card for claims & registry'}
      altText={patent.title}
      showTooltip={true}
      rotateAmplitude={9}
      scaleOnHover={1.02}
      perspective={1000}
      radius={16}
      smoothness={0.62}
      glare={0.28}
      glareColor="#bae6fd"
      shadow={0.6}
      parallax={1}
      gyroscope={true}
      intro={true}
      introDelay={index * 120}
      flipped={isFlipped}
      onFlip={setIsFlipped}
      backContent={backFace}
      className="[--patent-h:595px] sm:[--patent-h:520px] lg:[--patent-h:545px] xl:[--patent-h:515px]"
      style={
        {
          '--tc-rim-color': 'rgba(255, 255, 255, 0.14)',
          '--tc-rim-light': 'rgba(255, 255, 255, 0.12)',
          '--tc-shadow-color': 'rgba(0, 0, 0, 0.72)',
        } as CSSProperties
      }
    >
      {frontFace}
    </TiltedCard>
  );
}

/**
 * PatentVault: Uses React Bits TiltedCard exclusively for Patents Filed cards.
 * Responsive across desktop (2-col) and mobile (1-col with gyroscope tilt & tap-to-flip).
 */
export function PatentVault({ patents, onOpenPatent }: PatentVaultProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 items-stretch">
      {patents.map((patent, idx) => (
        <PatentTiltedDossierCard
          key={patent.publicationNo}
          patent={patent}
          index={idx}
          onOpenPdf={() => onOpenPatent(idx)}
        />
      ))}
    </div>
  );
}

export default PatentVault;

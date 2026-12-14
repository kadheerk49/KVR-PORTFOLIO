import { ArrowDown, ArrowUpRight } from 'lucide-react';
import TiltedCard, { TiltedCardLayer } from '../components/TiltedCard';

interface HeroSectionProps {
  auroraPaused: boolean;
  onToggleAurora: () => void;
  showAuroraControl: boolean;
}

export function HeroSection({ auroraPaused, onToggleAurora, showAuroraControl }: HeroSectionProps) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="hero-scene relative mx-auto grid min-h-[min(54rem,100svh)] max-w-[90rem] grid-rows-[1fr_auto] px-5 pb-7 pt-24 sm:px-10 sm:pt-28">
      <div className="relative isolate grid min-h-0 place-items-center">
        <h1 id="hero-title" className="hero-name absolute inset-x-0 top-[10%] text-center font-semibold uppercase leading-[0.82] tracking-[-0.048em] text-white">
          Kadheer<span className="sr-only"> Vel Raj N</span>
        </h1>
        <div className="relative mt-[clamp(2rem,4vw,4rem)] aspect-square w-full max-w-[26rem] sm:max-w-[min(29rem,53svh)]">
          <div aria-hidden="true" className="hero-orbit pointer-events-none absolute inset-[10%] rounded-full border border-cyan-100/25" />
          <div aria-hidden="true" className="hero-orbit hero-orbit-offset pointer-events-none absolute inset-[15%] rounded-full border border-indigo-200/20" />
          <TiltedCard
            className="hero-portrait"
            containerHeight="100%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={10}
            scaleOnHover={1.025}
            perspective={1050}
            radius={0}
            parallax={1.2}
            shadow={0}
            glare={0}
            showTooltip={false}
            trackWindow
            floating
            gyroscope={false}
          >
            <TiltedCardLayer depth={28} className="flex items-end justify-center">
              <img
                src="./images/kadheer-3d.webp"
                alt="3D portrait of Kadheer Vel Raj"
                width={840}
                height={840}
                fetchPriority="high"
                draggable={false}
                className="hero-portrait-image h-full w-full object-contain"
              />
            </TiltedCardLayer>
          </TiltedCard>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-t border-white/20 pt-5">
        <div>
          <p className="text-lg font-medium leading-tight text-white sm:text-xl">Data science and workflow automation</p>
          <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-slate-300">
            I build tools that score information, route business requests, and bring people into decisions that need review.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href="#projects" className="hero-action inline-flex min-h-11 items-center gap-2 rounded-full border border-cyan-100/50 bg-cyan-100 px-5 text-sm font-semibold text-slate-950">
            Explore projects <ArrowDown aria-hidden="true" size={16} />
          </a>
          <a href="#contact" className="hero-action inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-slate-950/40 px-4 text-sm text-white">
            Contact <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          {showAuroraControl && (
            <button type="button" onClick={onToggleAurora} className="min-h-11 px-2 text-xs text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white">
              {auroraPaused ? 'Play aurora' : 'Pause aurora'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

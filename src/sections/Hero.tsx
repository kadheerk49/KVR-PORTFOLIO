import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import TiltedCard, { TiltedCardLayer } from '../components/TiltedCard';
import './Hero.css';

interface HeroSectionProps {
  auroraPaused: boolean;
  onToggleAurora: () => void;
  showAuroraControl: boolean;
}

export function HeroSection({ auroraPaused, onToggleAurora, showAuroraControl }: HeroSectionProps) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="hero-scene">
      <div className="hero-layout">
        <h1 id="hero-title" className="hero-name">
          Kadheer <span>Vel Raj N</span>
        </h1>

        <div className="hero-stage">
          <div aria-hidden="true" className="hero-halo" />
          <div aria-hidden="true" className="hero-orbit hero-orbit-near" />
          <div aria-hidden="true" className="hero-orbit hero-orbit-far" />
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

        <div className="hero-details">
          <p className="hero-role">Data science and workflow automation</p>
          <p className="hero-description">
            I build tools that score information, route business requests, and bring people into decisions that need review.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-project-link">
              <span>Explore projects</span>
              <span className="hero-project-arrow" aria-hidden="true"><ArrowDown size={17} /></span>
            </a>
            <a href="#contact" className="hero-contact-link">
              Contact <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>

      {showAuroraControl && (
        <button type="button" onClick={onToggleAurora} className="hero-aurora-control">
          {auroraPaused ? <Play aria-hidden="true" size={13} /> : <Pause aria-hidden="true" size={13} />}
          {auroraPaused ? 'Play aurora' : 'Pause aurora'}
        </button>
      )}
    </section>
  );
}

import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HeroPortrait } from './hero/HeroPortrait';
import './Hero.css';

export function HeroSection() {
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
          <HeroPortrait />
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

    </section>
  );
}

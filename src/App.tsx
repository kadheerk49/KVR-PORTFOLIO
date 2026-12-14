import { useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { Aurora } from './components/Aurora';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/Hero';
import { AboutSection } from './sections/About';
import { ServicesSection } from './sections/Services';
import { SkillsSection } from './sections/Skills';
import { ProjectsSection } from './sections/Projects';
import './index.css';

const auroraColors = ['#6366f1', '#18c7db', '#54e0af'];

function App() {
  const reduceMotion = useReducedMotion();
  const [auroraPaused, setAuroraPaused] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="main-wrapper min-h-screen bg-[#050711] text-slate-100">
        <div aria-hidden="true" className="aurora-field pointer-events-none fixed inset-0">
          {!reduceMotion && !auroraPaused && (
            <Aurora colorStops={auroraColors} amplitude={1.35} blend={0.58} speed={0.7} />
          )}
        </div>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-cyan-200 focus:p-3 focus:text-slate-950">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="relative">
          <HeroSection
            auroraPaused={auroraPaused}
            onToggleAurora={() => setAuroraPaused((paused) => !paused)}
            showAuroraControl={!reduceMotion}
          />
          <ProjectsSection>
            <AboutSection />
            <SkillsSection />
            <ServicesSection />
          </ProjectsSection>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;

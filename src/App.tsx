import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/Hero';
import { AboutSection } from './sections/About';
import { ServicesSection } from './sections/Services';
import { SkillsSection } from './sections/Skills';
import { ProjectsSection } from './sections/Projects';
import './index.css';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="main-wrapper min-h-screen bg-[#101416] text-slate-100">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-cyan-200 focus:p-3 focus:text-slate-950">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />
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

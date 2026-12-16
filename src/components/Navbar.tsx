import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import GooeyNav from './GooeyNav';

const navItems = [
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'SERVICES', href: '#services' },
  { label: 'CERTS', href: '#certifications' },
  { label: 'CONTACT', href: '#contact' },
];

const navColors = ['#38BDF8', '#A7F3D0', '#A855F7'];

export function Navbar() {
  const [pastHero, setPastHero] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigationTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const hero = document.getElementById('hero');
    const sections = navItems.map(({ href }) => document.getElementById(href.slice(1)));

    const update = () => {
      const heroBottom = hero?.getBoundingClientRect().bottom ?? 0;
      setPastHero(hero ? heroBottom <= 88 : window.scrollY > window.innerHeight * 0.85);
      if (navigationTimer.current !== null) return;

      const midpoint = window.innerHeight / 2;
      let next = -1;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= midpoint) next = index;
      });
      const pageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveIndex(pageBottom ? sections.length - 1 : next);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      if (navigationTimer.current !== null) window.clearTimeout(navigationTimer.current);
    };
  }, []);

  const handleNavChange = (index: number) => {
    setActiveIndex(index);
    if (navigationTimer.current !== null) window.clearTimeout(navigationTimer.current);
    navigationTimer.current = window.setTimeout(() => {
      navigationTimer.current = null;
    }, 850);
  };

  return (
    <header className="portfolio-nav pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center bg-transparent px-2 pt-2 sm:px-6">
      <motion.div
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : {
                y: pastHero ? 8 : 0,
                scale: pastHero ? 0.985 : 1,
              }
        }
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className={`pointer-events-auto relative flex min-h-12 max-w-full items-center justify-center overflow-hidden rounded-full border px-1.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:min-h-14 sm:px-4 ${
          pastHero
            ? 'border-white/15 bg-white/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a
          href="#hero"
          aria-label="Back to top"
          title="Back to top"
          tabIndex={pastHero ? 0 : -1}
          aria-hidden={!pastHero}
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] text-cyan-100 transition-all duration-300 hover:border-cyan-200/50 hover:bg-cyan-300/15 hover:text-white ${
            pastHero ? 'mr-1 h-7 w-7 opacity-100 sm:mr-1.5 sm:h-8 sm:w-8' : 'pointer-events-none mr-0 h-7 w-0 border-transparent opacity-0 sm:h-8'
          }`}
        >
          <ArrowUp size={15} aria-hidden="true" />
        </a>
        <GooeyNav
          items={navItems}
          activeIndex={activeIndex}
          onChange={handleNavChange}
          colors={navColors}
          className="portfolio-gooey-nav"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
          className={`pointer-events-none absolute inset-x-4 bottom-0 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-cyan-300/80 via-teal-200/80 to-indigo-400/80 transition-opacity duration-300 ${
            pastHero ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </motion.div>
    </header>
  );
}

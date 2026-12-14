import { useEffect, useRef, useState } from 'react';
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
  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigationTimer = useRef<number | null>(null);

  useEffect(() => {
    const sections = navItems.map(({ href }) => document.getElementById(href.slice(1)));

    const update = () => {
      setScrolled(window.scrollY > 24);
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
    <header className={`portfolio-nav fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled ? 'border-white/10 bg-[#070916]/80 backdrop-blur-xl' : 'border-transparent bg-[#070916]/35'}`}>
      <div className="mx-auto flex min-h-16 max-w-[90rem] items-center justify-center gap-4 px-2 sm:px-6 lg:justify-between lg:px-10">
        <a href="#hero" aria-label="Kadheer Vel Raj N, back to top" className="hidden shrink-0 items-center gap-2.5 rounded-full text-sm font-semibold tracking-wide text-white hover:text-cyan-200 lg:inline-flex">
          <img src="./images/kadheer-3d.webp" alt="" width={36} height={36} className="rounded-full border border-white/20 bg-slate-900 object-cover" />
          KADHEER VEL RAJ N
        </a>
        <GooeyNav
          items={navItems}
          activeIndex={activeIndex}
          onChange={handleNavChange}
          colors={navColors}
          className="portfolio-gooey-nav"
        />
      </div>
    </header>
  );
}

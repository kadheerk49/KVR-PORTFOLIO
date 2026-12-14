import { useState } from 'react';
import { portfolioData } from '../data/portfolio';

const photos = portfolioData.about.cornerImages.slice(0, 4);

export function AboutSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto grid max-w-[29rem] items-center gap-5 px-5 py-12 sm:px-10 md:max-w-6xl md:grid-cols-[1fr_18rem] md:gap-14 md:py-20">
      <div className="contents md:block">
        <h2 id="about-title" className="text-4xl font-semibold tracking-tight text-white max-md:order-1">About me</h2>
        <div className="max-md:order-3">
          <p className="max-w-[55ch] text-lg leading-relaxed text-slate-300 md:mt-5">
            My background is in computer science and data science. I work with Python and n8n to build predictive models and automate business workflows.
          </p>
          <p className="mt-4 max-w-[55ch] leading-relaxed text-slate-300">
            I also explore how quantitative tools can support market analysis, backtesting, and risk management.
          </p>
        </div>
      </div>
      <div className="w-full max-md:relative max-md:order-2 max-md:pr-[3.875rem] md:max-w-72">
        <img src={photos[active].src} alt={photos[active].alt} loading="lazy" width={288} height={288} className="aspect-square w-full rounded-lg object-cover object-top max-md:rounded-xl max-md:border max-md:border-white/15" />
        <div role="group" aria-label="Choose a portrait" className="grid gap-2 max-md:absolute max-md:inset-y-0 max-md:right-0 max-md:w-[3.25rem] max-md:grid-rows-4 md:mt-3 md:grid-cols-4">
          {photos.map((photo, index) => (
            <button key={photo.src} type="button" onClick={() => setActive(index)} aria-label={`Show portrait ${index + 1}`} aria-pressed={index === active} className={`min-h-0 overflow-hidden rounded border-2 max-md:rounded-lg max-md:transition-colors md:aspect-square ${index === active ? 'border-cyan-200' : 'border-transparent hover:border-slate-400'}`}>
              <img src={photo.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

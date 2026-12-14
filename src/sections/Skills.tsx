import { useState } from 'react';
import { DomainSlider } from '../components/DomainSlider';
import { SkillIcon } from '../components/SkillIcon';
import TiltedCard, { TiltedCardLayer } from '../components/TiltedCard';
import { portfolioData } from '../data/portfolio';

const domains = portfolioData.skills.map(({ title, skills }) => ({
  label: title,
  meta: `${skills.length} skills`,
}));

export function SkillsSection() {
  const [active, setActive] = useState(0);
  const domain = portfolioData.skills[active];

  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 py-12 sm:px-10">
      <h2 id="skills-title" className="mb-7 text-4xl font-semibold tracking-tight text-white">Skills</h2>
      <DomainSlider items={domains} index={active} onChange={setActive} />
      <div className="relative mx-auto mb-4 mt-7 max-w-3xl">
        <div aria-hidden="true" className="absolute inset-x-6 -bottom-3 h-16 rounded-2xl border border-cyan-200/20 bg-indigo-950/60" />
        <TiltedCard
          containerHeight="19rem"
          imageHeight="100%"
          imageWidth="100%"
          radius={16}
          rotateAmplitude={5}
          scaleOnHover={1.015}
          glare={0.16}
          glareColor="#a5f3fc"
          gyroscope={false}
          showTooltip={false}
        >
          <TiltedCardLayer depth={6} className="flex flex-col justify-center gap-4 bg-gradient-to-br from-[#111d33] to-[#090c19] p-4 sm:p-8">
            <h3 className="text-lg font-semibold text-cyan-100 sm:text-2xl">{domain.title}</h3>
            <ul className="flex flex-wrap gap-2 sm:gap-3">
              {domain.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-xs text-slate-100 sm:px-3 sm:py-2 sm:text-sm">
                  <SkillIcon name={skill} size={15} className="shrink-0 text-cyan-200" />
                  {skill}
                </li>
              ))}
            </ul>
          </TiltedCardLayer>
        </TiltedCard>
      </div>
    </section>
  );
}

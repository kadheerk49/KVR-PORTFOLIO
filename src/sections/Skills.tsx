import { portfolioData } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 py-12 sm:px-10">
      <h2 id="skills-title" className="text-3xl font-semibold tracking-tight text-white">Skills</h2>
      <div className="mt-6 grid gap-x-8 sm:grid-cols-2">
        {portfolioData.skills.map((category) => (
          <details key={category.title} className="border-t border-white/10">
            <summary className="cursor-pointer py-4 font-medium text-white hover:text-cyan-200">{category.title}</summary>
            <p className="pb-5 text-sm leading-relaxed text-slate-300">{category.skills.join(', ')}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

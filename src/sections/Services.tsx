import { portfolioData } from '../data/portfolio';

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-6xl px-5 py-12 sm:px-10">
      <h2 id="services-title" className="text-3xl font-semibold tracking-tight text-white">Services</h2>
      <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {portfolioData.services.map((service) => (
          <div key={service.number} className="grid gap-2 py-4 sm:grid-cols-[1fr_2fr] sm:gap-6">
            <dt className="font-medium text-white">{service.title}</dt>
            <dd className="text-sm leading-relaxed text-slate-300">{service.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

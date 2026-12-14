export function HeroSection() {
  return (
    <section id="hero" className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-28 sm:px-10 md:grid-cols-[1.25fr_1fr] md:gap-14 md:pb-24 md:pt-36">
      <div>
        <p className="mb-4 text-base font-medium text-cyan-200">Kadheer Vel Raj N</p>
        <h1 className="max-w-[13ch] text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
          Data science and workflow automation
        </h1>
        <p className="mt-6 max-w-[48ch] text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
          I build tools that score information, route business requests, and bring people into decisions that need review.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#projects" className="rounded bg-cyan-200 px-5 py-3 font-semibold text-slate-950 hover:bg-white">
            View selected work <span aria-hidden="true">↓</span>
          </a>
          <a href="#contact" className="py-3 text-white underline decoration-slate-500 underline-offset-4 hover:decoration-cyan-200">
            Contact
          </a>
        </div>
      </div>
      <figure className="mx-auto w-full max-w-[12rem] overflow-hidden rounded-lg border border-white/10 bg-[#161e23] md:mr-0 md:max-w-[22rem]">
        <img
          src="./images/kadheer-portrait.webp"
          alt="Portrait of Kadheer Vel Raj"
          width={760}
          height={760}
          fetchPriority="high"
          className="aspect-square w-full object-contain"
        />
      </figure>
    </section>
  );
}

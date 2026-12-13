import { useEffect, useState, lazy, Suspense, type FormEvent } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Linkedin, Mail, Send, User } from 'lucide-react';
import { SiGithub, SiReddit, SiTelegram } from 'react-icons/si';
import { FadeIn } from '../components/FadeIn';
import SpecularButton from '../components/SpecularButton';
import { ElectricBorder } from '../components/ElectricBorder';
import { FeaturedProjectCard } from '../components/FeaturedProjectCard';
import { ProjectCarouselMobile } from '../components/ProjectCarouselMobile';
import { CredentialFanDeck } from '../components/CredentialFanDeck';
import { PatentVault } from '../components/PatentVault';
import { portfolioData } from '../data/portfolio';
const PdfViewerModal = lazy(() => import('../components/PdfViewerModal'));

export function ProjectsSection() {
  const [openPatent, setOpenPatent] = useState<number | null>(null);
  const [openCert, setOpenCert] = useState<number | null>(null);

  // Escape closes the patent viewer; lock page scroll while open
  useEffect(() => {
    if (openPatent === null && openCert === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenPatent(null);
        setOpenCert(null);
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openPatent, openCert]);

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0.2} duration={0.8} y={40}>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-white mb-4 text-center tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            Featured Projects
          </h2>
          <p className="text-center text-sm sm:text-base text-slate-300 mb-16 tracking-wide max-w-2xl mx-auto">
            Production systems engineered across multi-agent orchestration, NLP verification, CUDA kernels, and mobile AR.
          </p>
        </FadeIn>

        {/* Mobile View: Horizontal Snap Carousel preserving vertical scroll */}
        <div className="block md:hidden">
          <ProjectCarouselMobile projects={portfolioData.projects} />
        </div>

        {/* Desktop View: Quick-Jump Index + Non-Overlapping Architectural Cards */}
        <div className="hidden md:block">
          <nav
            aria-label="Featured projects index"
            className="flex flex-wrap items-center justify-center gap-2 mb-10"
          >
            {portfolioData.projects.map((project) => (
              <a
                key={project.number}
                href={`#project-${project.number}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(`project-${project.number}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#090d16] border border-white/15 px-3.5 py-2 text-xs text-slate-300 transition-colors duration-200 hover:border-sky-400/50 hover:text-white active:scale-[0.98]"
              >
                <span className="font-mono text-[11px] text-sky-400 tabular-nums">
                  {project.number}
                </span>
                <span className="font-medium truncate max-w-[190px]">
                  {project.title.split(':')[0]}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-8">
            {portfolioData.projects.map((project) => (
              <FeaturedProjectCard
                key={project.number}
                id={`project-${project.number}`}
                project={project}
              />
            ))}
          </div>
        </div>

        {/* Patents — 3D Holographic Patent Vault & Architectural Registry */}
        <FadeIn delay={0.3} duration={0.8} y={40}>
          <div className="mt-28">
            <div className="flex flex-col items-center justify-center text-center mb-12">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-400 font-medium mb-3">
                Intellectual Property
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                Patents <span className="accent-gradient-text font-medium">Filed</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Published Indian patent applications with Vellore Institute of Technology — interactive 3D perspective dockets, kinetic claim inspector &amp; verified gazette records.
              </p>
            </div>

            <PatentVault
              patents={portfolioData.patents}
              onOpenPatent={(index) => setOpenPatent(index)}
            />
          </div>
        </FadeIn>

        {/* Certifications — 3D Executive Credential Fan Deck */}
        <FadeIn delay={0.3} duration={0.8} y={40}>
          <div id="certifications" className="mt-28 scroll-mt-24">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-light text-white text-center tracking-tight mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              Professional <span className="accent-gradient-text font-medium">Credentials</span>
            </h3>
            <p className="text-center text-sm sm:text-base text-slate-400 mb-14 tracking-wide max-w-xl mx-auto">
              Interactive 3D verified access passes — hover or click cards to inspect official accreditations
            </p>

            <CredentialFanDeck
              certifications={portfolioData.certifications}
              onOpenCert={(index) => setOpenCert(index)}
            />
          </div>
        </FadeIn>

        {/* Contact section at the end wrapped with ElectricBorder */}
        <div id="contact" className="mt-28">
          <FadeIn delay={0.4} duration={0.8} y={40}>
            <ElectricBorder color="#38BDF8" speed={1.2} chaos={0.14} borderRadius={24} className="max-w-5xl mx-auto">
              <div className="bg-slate-950/90 backdrop-blur-2xl rounded-[24px] p-8 sm:p-12 shadow-2xl relative overflow-hidden">
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-3 tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                  Get in Touch
                </h3>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  Have an idea, a project, or an automation to build? I&apos;m always open to meaningful conversations and new possibilities.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mt-10">
                  {/* Message form — composes an email to Kadheer */}
                  <form
                    onSubmit={(e: FormEvent<HTMLFormElement>) => {
                      e.preventDefault();
                      const data = new FormData(e.currentTarget);
                      const name = String(data.get('name') || '');
                      const email = String(data.get('email') || '');
                      const message = String(data.get('message') || '');
                      const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'a visitor'}`);
                      const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`);
                      window.location.href = `mailto:kadheerk49@gmail.com?subject=${subject}&body=${body}`;
                    }}
                    className="space-y-5"
                  >
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold tracking-[0.15em] uppercase text-slate-300 mb-2">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your Name"
                        className="w-full rounded-xl bg-slate-900/70 border border-white/15 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors duration-300 focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold tracking-[0.15em] uppercase text-slate-300 mb-2">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="your.email@example.com"
                        className="w-full rounded-xl bg-slate-900/70 border border-white/15 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors duration-300 focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-bold tracking-[0.15em] uppercase text-slate-300 mb-2">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me what you're thinking..."
                        className="w-full resize-none rounded-xl bg-slate-900/70 border border-white/15 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors duration-300 focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
                      />
                    </div>
                    <div>
                      <SpecularButton
                        type="submit"
                        size="md"
                        radius={24}
                        tint="#ffffff"
                        tintOpacity={0.08}
                        blur={12}
                        textColor="#f8fafc"
                        lineColor="#38BDF8"
                        baseColor="#1e293b"
                        intensity={1.3}
                        shineSize={18}
                        shineFade={40}
                        thickness={1.5}
                        speed={0.35}
                        autoAnimate={true}
                      >
                        SEND MESSAGE
                      </SpecularButton>
                      <p className="mt-3 text-[11px] text-slate-500">
                        Opens your email app with the message pre-filled — nothing is stored on the site.
                      </p>
                    </div>
                  </form>

                  {/* Contact details + social profiles */}
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-lg font-medium text-white mb-4 tracking-wide">Contact Details</h4>
                      <div className="space-y-3">
                        <a href="mailto:kadheerk49@gmail.com" className="flex items-center gap-4 group">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900/80 border border-white/15 text-sky-300 group-hover:border-sky-400/50 group-hover:text-sky-200 transition-all duration-300">
                            <Mail size={18} />
                          </span>
                          <span className="text-sm sm:text-base text-slate-200 group-hover:text-white transition-colors duration-300">
                            kadheerk49@gmail.com
                          </span>
                        </a>
                        <a
                          href={portfolioData.contacts.find((c) => c.label === 'LinkedIn')?.href || 'https://www.linkedin.com/in/kadheer-vel-raj-3419b2381/'}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-4 group"
                        >
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900/80 border border-white/15 text-sky-300 group-hover:border-sky-400/50 group-hover:text-sky-200 transition-all duration-300">
                            <Linkedin size={18} />
                          </span>
                          <span className="text-sm sm:text-base text-slate-200 group-hover:text-white transition-colors duration-300">
                            LinkedIn — Kadheer Vel Raj N
                          </span>
                        </a>
                        <a href="https://t.me/skull_420" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900/80 border border-white/15 text-sky-300 group-hover:border-sky-400/50 group-hover:text-sky-200 transition-all duration-300">
                            <Send size={18} />
                          </span>
                          <span className="text-sm sm:text-base text-slate-200 group-hover:text-white transition-colors duration-300">
                            Telegram — @skull_420
                          </span>
                        </a>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-white mb-4 tracking-wide">Social Profiles</h4>
                      <div className="flex flex-wrap gap-3">
                        {portfolioData.contacts.map((contact) => {
                          const Icon =
                            contact.label === 'LinkedIn' ? Linkedin
                            : contact.label === 'GitHub' ? SiGithub
                            : contact.label === 'Reddit' ? SiReddit
                            : contact.label === 'Telegram' ? SiTelegram
                            : contact.label === 'Email' ? Mail
                            : User;
                          return (
                            <a
                              key={contact.label}
                              href={contact.href}
                              target={contact.href.startsWith('http') ? '_blank' : undefined}
                              rel="noreferrer"
                              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/15 text-sm font-medium text-slate-200 transition-all duration-300 hover:border-sky-400/50 hover:text-white hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(56,189,248,0.18)]"
                            >
                              <Icon size={16} className="text-sky-300" />
                              {contact.label}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ElectricBorder>
          </FadeIn>
        </div>

        {/* Footer Copyright */}
        <footer className="mt-20 pt-8 border-t border-white/10 text-center pb-8">
          <p className="text-sm sm:text-base font-semibold text-slate-300 tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            © 2026 <span className="text-sky-400 font-bold">KADHEER VEL RAJ N</span> — All rights reserved.
          </p>
        </footer>
      </div>

      {/* Lazy-Loaded Document Viewers */}
      <Suspense fallback={null}>
        <AnimatePresence>
          {openPatent !== null && portfolioData.patents[openPatent] && (
            <PdfViewerModal
              key="patent-modal"
              isOpen={openPatent !== null}
              onClose={() => setOpenPatent(null)}
              title={portfolioData.patents[openPatent].title}
              subtitle={`Indian Patent Application · ${portfolioData.patents[openPatent].publicationNo}`}
              pdfUrl={portfolioData.patents[openPatent].pdf}
              accentColorClass="border-amber-400/30 text-amber-300"
            />
          )}
          {openCert !== null && portfolioData.certifications[openCert] && (
            <PdfViewerModal
              key="cert-modal"
              isOpen={openCert !== null}
              onClose={() => setOpenCert(null)}
              title={portfolioData.certifications[openCert].title}
              subtitle={`${portfolioData.certifications[openCert].code} · ${portfolioData.certifications[openCert].type}`}
              pdfUrl={portfolioData.certifications[openCert].pdf}
              verifyUrl={portfolioData.certifications[openCert].verifyUrl}
              verifyLabel="Verify Badge"
              accentColorClass="border-emerald-400/30 text-emerald-300"
            />
          )}
        </AnimatePresence>
      </Suspense>
    </section>
  );
}

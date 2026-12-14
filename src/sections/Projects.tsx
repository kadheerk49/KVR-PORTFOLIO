import { useState, lazy, Suspense, type ReactNode } from 'react';
import { CredentialFanDeck } from '../components/CredentialFanDeck';
import { FeaturedProjectCard } from '../components/FeaturedProjectCard';
import { PatentVault } from '../components/PatentVault';
import { ProjectCarouselMobile } from '../components/ProjectCarouselMobile';
import { ScrollStack, ScrollStackItem } from '../components/ScrollStack';
import { portfolioData } from '../data/portfolio';

const PdfViewerModal = lazy(() => import('../components/PdfViewerModal'));

export function ProjectsSection({ children }: { children: ReactNode }) {
  const [openPatent, setOpenPatent] = useState<number | null>(null);
  const [openCert, setOpenCert] = useState<number | null>(null);

  return (
    <>
      <section id="projects" aria-labelledby="work-title" className="border-t border-cyan-100/10 bg-[#060915]/40">
        <div className="mx-auto max-w-6xl py-16 sm:py-20">
          <div className="mb-9 px-5 sm:px-10">
            <h2 id="work-title" className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">Selected work</h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Explore projects in automation, NLP, GPU computing, and augmented reality.
            </p>
          </div>
          <div className="lg:hidden">
            <ProjectCarouselMobile projects={portfolioData.projects} />
          </div>
          <div className="hidden px-10 lg:block">
            <ScrollStack>
              {portfolioData.projects.map((project) => (
                <ScrollStackItem key={project.number}>
                  <FeaturedProjectCard project={project} />
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        </div>
      </section>

      {children}

      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-10">
        <section aria-labelledby="patents-title" className="mt-12 border-t border-white/15 pt-12">
          <h2 id="patents-title" className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Patent applications</h2>
          <p className="mb-8 mt-3 max-w-prose text-slate-300">
            Published Indian patent applications filed with Vellore Institute of Technology. Select a card to see its claims and registry details.
          </p>
          <PatentVault patents={portfolioData.patents} onOpenPatent={setOpenPatent} />
        </section>

        <section id="certifications" aria-labelledby="credentials-title" className="mt-20 border-t border-white/15 pt-12">
          <h2 id="credentials-title" className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Credentials</h2>
          <p className="mb-8 mt-3 text-slate-300">Select a credential to open the certificate or verify it with the issuer.</p>
          <CredentialFanDeck certifications={portfolioData.certifications} onOpenCert={setOpenCert} />
        </section>

        <section id="contact" aria-labelledby="contact-title" className="mt-24 border-t border-white/10 py-12">
          <h2 id="contact-title" className="text-3xl font-semibold text-white sm:text-4xl">Contact</h2>
          <p className="mt-3 max-w-prose text-slate-300">For project inquiries or questions about my work, email me or reach out on LinkedIn.</p>
          <a href="mailto:kadheerk49@gmail.com" className="mt-4 inline-block py-2 text-cyan-200 underline underline-offset-4">kadheerk49@gmail.com</a>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {portfolioData.contacts.filter((contact) => contact.label !== 'Email').map((contact) => (
              <li key={contact.label}><a href={contact.href} className="inline-block py-2 text-slate-300 underline underline-offset-4 hover:text-white">{contact.label}</a></li>
            ))}
          </ul>
        </section>

        <footer className="border-t border-white/10 pt-6 text-sm text-slate-400">
          © {new Date().getFullYear()} Kadheer Vel Raj N
        </footer>
      </div>

      {/* Lazy-Loaded Document Viewers */}
      <Suspense fallback={<p role="status" className="fixed bottom-6 right-6 z-[70] rounded bg-slate-900 p-4 text-white">Loading document viewer…</p>}>
          {openPatent !== null && portfolioData.patents[openPatent] && (
            <PdfViewerModal
              key="patent-modal"
              isOpen={openPatent !== null}
              onClose={() => setOpenPatent(null)}
              title={portfolioData.patents[openPatent].title}
              subtitle={`Indian Patent Application · ${portfolioData.patents[openPatent].publicationNo}`}
              pdfUrl={portfolioData.patents[openPatent].pdf}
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
            />
          )}
      </Suspense>
    </>
  );
}

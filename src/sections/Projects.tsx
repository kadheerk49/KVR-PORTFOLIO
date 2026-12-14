import { useState, lazy, Suspense, type ReactNode } from 'react';
import { portfolioData } from '../data/portfolio';

const PdfViewerModal = lazy(() => import('../components/PdfViewerModal'));

const caseStudies = [
  {
    project: portfolioData.projects[1],
    heading: 'How should a questionable claim be reviewed?',
    summary: 'The engine combines a text classifier, speaker history, and fact-check matches to recommend whether a claim should be published, flagged, reviewed, or blocked.',
    steps: ['Analyze a claim with the text classifier', 'Check fact-check matches and other evidence', 'Return a credibility score and recommendation'],
    note: 'The project compares a BERT classifier with TF-IDF and random forest baselines on the LIAR dataset.',
  },
  {
    project: portfolioData.projects[0],
    heading: 'Who should handle an incoming business request?',
    summary: 'A planner breaks a scored request into tasks and routes them to specialist agents. High-priority or negative-sentiment requests can go through human review.',
    steps: ['Score urgency, client tier, revenue impact, and sentiment', 'Plan tasks and route them to specialists', 'Run through n8n or queue locally when offline'],
    note: 'This is an ongoing project. The workflow describes the system design.',
  },
];

export function ProjectsSection({ children }: { children: ReactNode }) {
  const [openPatent, setOpenPatent] = useState<number | null>(null);
  const [openCert, setOpenCert] = useState<number | null>(null);

  return (
    <>
      <section id="projects" aria-labelledby="work-title" className="border-y border-white/10 bg-[#141a1d]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-10 md:py-24">
          <h2 id="work-title" className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Selected work</h2>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {caseStudies.map(({ project, heading, summary, steps, note }) => (
              <article key={project.number} className="grid gap-7 py-9 md:grid-cols-[1.15fr_1fr] md:gap-12 md:py-12">
                <div>
                  <p className="text-sm font-medium text-cyan-200">{project.title}</p>
                  <h3 className="mt-2 max-w-xl text-balance text-2xl font-semibold leading-tight text-white sm:text-3xl">{heading}</h3>
                  <p className="mt-4 max-w-prose leading-relaxed text-slate-300">{summary}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{note}</p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} className="py-2 font-medium text-cyan-200 underline underline-offset-4 hover:text-white">{link.label}</a>
                    ))}
                  </div>
                </div>
                <figure className="self-start rounded-lg border border-white/10 bg-[#101416] p-5 sm:p-6">
                  <figcaption className="mb-3 text-sm font-medium text-slate-300">How it works</figcaption>
                  <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-white marker:font-medium marker:text-cyan-200">
                    {steps.map((step) => <li key={step} className="pl-2">{step}</li>)}
                  </ol>
                </figure>
              </article>
            ))}
          </div>
          <h3 className="mt-10 text-xl font-semibold text-white">More projects</h3>
          <ul className="mt-3 divide-y divide-white/10">
            {portfolioData.projects.slice(2).map((project) => (
              <li key={project.number} className="grid gap-2 py-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
                <h4 className="font-medium text-white">{project.title}</h4>
                <div>
                  <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>
                  <div className="mt-2 flex flex-wrap gap-x-5">
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} className="py-2 text-sm text-cyan-200 underline underline-offset-4 hover:text-white">{link.label}</a>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {children}

      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-10">
        <section aria-labelledby="patents-title" className="mt-12">
          <h2 id="patents-title" className="text-3xl font-semibold text-white">Patent applications</h2>
          <p className="mt-3 text-slate-300">Published Indian patent applications filed with Vellore Institute of Technology.</p>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {portfolioData.patents.map((patent, index) => (
              <li key={patent.number} className="py-5">
                <h3 className="font-medium text-white">{patent.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{patent.publicationNo} · {patent.role}</p>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-300">{patent.summary}</p>
                <button type="button" onClick={() => setOpenPatent(index)} className="mt-2 py-2 text-sm text-cyan-200 underline underline-offset-4 hover:text-white">View patent PDF</button>
              </li>
            ))}
          </ul>
        </section>

        <section id="certifications" aria-labelledby="credentials-title" className="mt-16">
          <h2 id="credentials-title" className="text-3xl font-semibold text-white">Credentials</h2>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {portfolioData.certifications.map((certificate, index) => (
              <li key={certificate.title} className="py-5">
                <h3 className="font-medium text-white">{certificate.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{certificate.issuer} · {certificate.period}</p>
                <div className="mt-2 flex flex-wrap gap-x-5 text-sm text-cyan-200">
                  <button type="button" onClick={() => setOpenCert(index)} className="py-2 underline underline-offset-4 hover:text-white">View certificate</button>
                  {certificate.verifyUrl && <a href={certificate.verifyUrl} className="py-2 underline underline-offset-4 hover:text-white">Verify with issuer</a>}
                </div>
              </li>
            ))}
          </ul>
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

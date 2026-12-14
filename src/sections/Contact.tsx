import { type FormEvent } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { ElectricBorder } from '../components/ElectricBorder';
import { portfolioData } from '../data/portfolio';

const emailLink = portfolioData.contacts.find((contact) => contact.label === 'Email')?.href ?? 'mailto:kadheerk49@gmail.com';
const emailAddress = emailLink.slice('mailto:'.length);
const fieldClass = 'mt-2 block w-full rounded-xl border border-white/15 bg-[#080d1b] px-4 py-3 text-sm text-white placeholder:text-slate-400 hover:border-cyan-200/40 focus:border-cyan-200/60';

function composeEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim();
  const message = String(data.get('message')).trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  window.location.href = `${emailLink}?subject=${subject}&body=${body}`;
}

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mb-16 mt-24 sm:mt-28">
      <ElectricBorder color="#38BDF8" speed={1.2} chaos={0.14} borderRadius={24}>
        <div className="grid gap-9 rounded-[inherit] bg-gradient-to-br from-[#132036] via-[#0a1021] to-[#0a1021] p-5 sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-12">
          <div className="min-w-0">
            <h2 id="contact-title" className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">Let’s work together</h2>
            <p className="mt-4 max-w-[36ch] text-pretty text-slate-300">
              Get in touch about a project, a collaboration, or a question about my work.
            </p>
            <a href={emailLink} className="mt-7 inline-flex max-w-full items-center gap-3 rounded-xl border border-cyan-100/25 bg-cyan-300/10 px-4 py-3 text-sm font-medium text-cyan-100 hover:border-cyan-100/60">
              <Mail size={17} className="shrink-0" aria-hidden="true" />
              <span className="break-all">{emailAddress}</span>
            </a>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
              {portfolioData.contacts.filter((contact) => contact.label !== 'Email').map((contact) => (
                <li key={contact.label}>
                  <a href={contact.href} className="inline-flex min-h-10 items-center gap-1.5 text-sm text-slate-300 hover:text-cyan-100">
                    {contact.label} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form aria-label="Compose an email" onSubmit={composeEmail} className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-200">
              Name
              <input name="name" autoComplete="name" required maxLength={120} className={fieldClass} />
            </label>
            <label className="text-sm text-slate-200">
              Email
              <input name="email" type="email" autoComplete="email" required maxLength={254} className={fieldClass} />
            </label>
            <label className="text-sm text-slate-200 sm:col-span-2">
              Message
              <textarea name="message" rows={4} required maxLength={2500} className={`${fieldClass} resize-y`} />
            </label>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-2">
              <button type="submit" aria-describedby="email-draft-note" className="hero-action inline-flex min-h-11 items-center gap-2 rounded-full bg-cyan-100 px-5 text-sm font-semibold text-slate-950">
                Open email draft <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p id="email-draft-note" className="text-xs text-slate-400">Opens in your email app.</p>
            </div>
          </form>
        </div>
      </ElectricBorder>
    </section>
  );
}

import { ArrowDown, ArrowUpRight, Linkedin } from 'lucide-react';
import { SiDiscord, SiGithub, SiGmail, SiReddit, SiTelegram } from 'react-icons/si';
import { HeroPortrait } from './hero/HeroPortrait';
import './Hero.css';

const heroMeta = [
  { label: 'BASED', value: 'Vellore, India' },
  { label: 'FOCUS', value: 'Data Science, AI & n8n' },
  { label: 'LANGUAGES', value: 'English, Tamil' },
  { label: 'OPEN FOR', value: 'Freelance & AI projects' },
] as const;

const heroContacts = [
  { label: 'GitHub', href: 'https://github.com/kadheerk49', Icon: SiGithub, external: true },
  { label: 'Discord', href: 'https://discord.com/users/1205368695308947518', Icon: SiDiscord, external: true },
  { label: 'Reddit', href: 'https://www.reddit.com/user/skull_420', Icon: SiReddit, external: true },
  { label: 'Telegram', href: 'https://t.me/skull_420', Icon: SiTelegram, external: true },
  { label: 'Gmail', href: 'mailto:kadheerk49@gmail.com', Icon: SiGmail, external: false },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kadheer-vel-raj-3419b2381/', Icon: Linkedin, external: true },
] as const;

export function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="hero-scene">
      <div className="hero-layout">
        <h1 id="hero-title" className="hero-name">
          Kadheer <span>Vel Raj N</span>
        </h1>

        <div className="hero-stage">
          <div aria-hidden="true" className="hero-halo" />
          <div aria-hidden="true" className="hero-orbit hero-orbit-near" />
          <div aria-hidden="true" className="hero-orbit hero-orbit-far" />
          <HeroPortrait />
        </div>

        <div className="hero-details">
          <p className="hero-role">Data science and workflow automation</p>
          <p className="hero-description">
            I build tools that score information, route business requests, and bring people into decisions that need review.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-project-link">
              <span>Explore projects</span>
              <span className="hero-project-arrow" aria-hidden="true"><ArrowDown size={17} /></span>
            </a>
            <a href="#contact" className="hero-contact-link">
              Contact <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>

      <footer className="hero-footer">
        <dl aria-label="Quick profile details" className="hero-meta-grid">
          {heroMeta.map(({ label, value }) => (
            <div key={label} className="hero-meta-item">
              <dt className="hero-meta-label">{label}</dt>
              <dd className="hero-meta-value">{value}</dd>
            </div>
          ))}
        </dl>

        <nav aria-label="Direct contact links" className="hero-social-strip">
          {heroContacts.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer noopener' : undefined}
              className="hero-social-icon"
            >
              <Icon aria-hidden="true" size={18} />
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}

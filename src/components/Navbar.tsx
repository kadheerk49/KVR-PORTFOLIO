const navItems = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Credentials', href: '#certifications', desktopOnly: true },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070916]/75 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-10">
        <a href="#hero" className="font-semibold tracking-tight text-white hover:text-cyan-200">Kadheer<span className="hidden sm:inline"> Vel Raj</span></a>
        <ul className="flex items-center gap-4 text-sm text-slate-300 sm:gap-7">
          {navItems.map(({ label, href, desktopOnly }) => (
            <li key={href} className={desktopOnly ? 'hidden sm:block' : undefined}>
              <a href={href} className="inline-flex min-h-11 items-center hover:text-cyan-200">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

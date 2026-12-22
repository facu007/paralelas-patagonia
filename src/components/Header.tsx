import { useState } from 'react';
import { BRAND, NAV_LINKS } from '../data/site';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0908]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg h-16 lg:h-20 flex items-center justify-between gap-3 lg:gap-6">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 lg:gap-3 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded"
        >
          <img
            src={BRAND.logo}
            alt={BRAND.logoAlt}
            className="w-9 h-9 lg:w-10 lg:h-10 rounded object-cover border border-white/20"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md lg:text-title-lg text-white leading-none">
              {BRAND.name}
            </span>
            <span className="hidden lg:inline font-mono text-label-sm text-white/60 mt-0.5">
              {BRAND.subtitle}
            </span>
          </div>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-white/75 hover:text-white transition-colors duration-state-change relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-brand-orange hover:after:w-full after:transition-all after:duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-white/15 bg-white/5 text-white font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-white/10 hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>Instagram</span>
          </a>

          <a
            href="#contacto"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-brand-orange text-brand-ink font-label text-label-lg transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(255,98,0,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>Consultar</span>
          </a>
        </div>

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-white/15 bg-white/5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Menú móvil"
          className="lg:hidden px-gutter-md py-gutter-md bg-[#12100E] border-t border-white/10 flex flex-col gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-white/90 hover:text-brand-orange py-2 px-2 rounded hover:bg-white/5 transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 mt-1 border-t border-white/10 flex items-center gap-2">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-white/15 bg-white/5 text-white font-label text-label-sm"
            >
              <span>Instagram</span>
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-brand-orange text-brand-ink font-label text-label-sm"
            >
              <span>Consultar</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

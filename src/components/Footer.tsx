import { BRAND, NAV_LINKS } from '../data/site';

export function Footer() {
  return (
    <footer className="bg-[#070606] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src={BRAND.logo}
            alt={BRAND.logoAlt}
            className="w-8 h-8 rounded object-cover border border-white/15"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-white">{BRAND.name}</span>
            <span className="font-body text-body-sm text-white/60">
              Paralelas artesanales · {BRAND.instagramHandle}
            </span>
          </div>
        </div>

        <nav aria-label="Enlaces del pie" className="flex flex-wrap items-center justify-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-sm text-white/70 hover:text-brand-orange transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

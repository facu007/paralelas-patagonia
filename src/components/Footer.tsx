import { BRAND } from '../data/site';

export function Footer() {
  return (
    <footer className="bg-brand-ink text-light-inverse-on-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={BRAND.logo}
            alt={BRAND.logoAlt}
            className="w-8 h-8 rounded object-cover"
          />
          <span className="font-headline text-title-md">{BRAND.name}</span>
        </div>
        <p className="font-body text-body-sm opacity-80 text-center md:text-right">
          Paralelas artesanales de calistenia y street workout · {BRAND.instagramHandle}
        </p>
      </div>
    </footer>
  );
}

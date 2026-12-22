import { BRAND, GALLERY_ITEMS } from '../data/site';

export function InstagramGallery() {
  return (
    <section
      id="galeria"
      className="bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section flex flex-col gap-gutter-md lg:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
              Instagram
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              En acción desde la Patagonia
            </h2>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Seguir {BRAND.instagramHandle}</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_outward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-gutter-md">
          {GALLERY_ITEMS.map((item) => (
            <a
              key={item.id}
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full aspect-square object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

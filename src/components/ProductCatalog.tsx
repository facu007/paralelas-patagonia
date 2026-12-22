import { useState } from 'react';
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory } from '../data/site';

interface ProductCatalogProps {
  onSelectProduct: (productName: string) => void;
}

export function ProductCatalog({ onSelectProduct }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const visibleProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <section id="productos" className="bg-[#0A0908] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-label-sm uppercase tracking-widest text-brand-orange">
              02 / Catálogo
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white text-balance">
              Nuestros productos
            </h2>
            <p className="font-body text-body-md text-white/75 text-pretty">
              Modelos construidos para brindar estabilidad y agarre firme. Consultá disponibilidad y
              valores actualizados directamente por WhatsApp.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filtrar por categoría"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={
                    isActive
                      ? 'inline-flex items-center px-3.5 lg:px-4 py-1.5 lg:py-2 rounded-full bg-brand-orange text-brand-ink font-label text-label-sm lg:text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange'
                      : 'inline-flex items-center px-3.5 lg:px-4 py-1.5 lg:py-2 rounded-full bg-white/5 border border-white/15 text-white/90 font-label text-label-sm lg:text-label-lg transition-colors duration-state-change hover:bg-white/10 hover:border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange'
                  }
                >
                  <span className="sm:hidden">{category.shortLabel}</span>
                  <span className="hidden sm:inline">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group h-full flex flex-col justify-between bg-[#141210] border border-white/10 rounded-md overflow-hidden transition-all duration-state-change ease-state-change hover:-translate-y-1 hover:border-brand-orange/60"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1917]">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0A0908]/80 border border-white/15 backdrop-blur-sm font-mono text-label-sm text-brand-orange">
                    {product.categoryLabel}
                  </span>
                </div>
                <div className="p-5 lg:p-6 flex flex-col gap-2">
                  <header>
                    <h3 className="font-headline text-headline-sm text-white">
                      {product.name}
                    </h3>
                  </header>
                  <p className="font-body text-body-sm lg:text-body-md text-white/75">
                    {product.description}
                  </p>
                </div>
              </div>
              <footer className="px-5 lg:px-6 pb-5 lg:pb-6 pt-2">
                <a
                  href="#contacto"
                  onClick={() => onSelectProduct(product.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 lg:py-3 rounded bg-white/10 border border-white/15 text-white font-label text-label-lg transition-all duration-state-change hover:bg-brand-orange hover:border-brand-orange hover:text-brand-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>Consultar por WhatsApp</span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

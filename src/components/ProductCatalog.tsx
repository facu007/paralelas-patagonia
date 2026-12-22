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
    <section id="productos" className="bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
              Catálogo
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Nuestros productos
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Modelos construidos para brindar estabilidad y agarre firme. Consultá disponibilidad y
              valores actualizados directamente por WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por categoría">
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
                      ? 'inline-flex items-center px-3.5 lg:px-4 py-1.5 lg:py-2 rounded-full bg-brand-ink text-light-inverse-on-surface font-label text-label-sm lg:text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
                      : 'inline-flex items-center px-3.5 lg:px-4 py-1.5 lg:py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-sm lg:text-label-lg transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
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
              className="h-full flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 lg:p-6 flex flex-col gap-2">
                  <header>
                    <span className="font-mono text-label-sm text-light-primary">
                      {product.categoryLabel}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface mt-1">
                      {product.name}
                    </h3>
                  </header>
                  <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant">
                    {product.description}
                  </p>
                </div>
              </div>
              <footer className="px-4 lg:px-6 pb-4 lg:pb-6 pt-2">
                <a
                  href="#contacto"
                  onClick={() => onSelectProduct(product.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 lg:py-3 rounded bg-brand-ink text-light-inverse-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-title-md text-brand-orange" aria-hidden="true">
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

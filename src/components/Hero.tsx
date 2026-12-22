export function Hero() {
  return (
    <section id="inicio" className="bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 lg:py-1.5 rounded-full bg-light-surface-container border border-light-outline-variant">
            <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface">
              Equipamiento artesanal de calistenia
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            Paralelas Patagonia SW
          </h1>

          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            Paralelas artesanales de madera con diseño ergonómico y terminación personalizada para
            entrenar fuerza, control y street workout donde quieras.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 lg:gap-gutter-md pt-1 lg:pt-2">
            <a
              href="#productos"
              className="inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3 lg:py-3.5 rounded bg-brand-orange text-brand-ink font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Conocé nuestros productos</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3 lg:py-3.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Contactanos</span>
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative rounded-md lg:rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container">
            <img
              src="/images/hero-rio.jpg"
              alt="Paralelas Patagonia SW en acabado blanco y negro con barral de madera frente al río"
              className="w-full aspect-[4/3] object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

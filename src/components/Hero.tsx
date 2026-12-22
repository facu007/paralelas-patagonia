const HERO_SPECS = [
  { icon: 'carpenter', label: 'Madera maciza' },
  { icon: 'verified', label: 'Base antideslizante' },
  { icon: 'palette', label: 'Diseño a pedido' },
  { icon: 'public', label: 'Indoor & Outdoor' },
] as const;

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0A0908] border-b border-white/10"
    >
      {/* Subtle Blaze Orange ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-brand-orange/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-[340px] h-[340px] rounded-full bg-brand-orange/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-24 flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true" />
              <span className="font-mono text-label-sm uppercase tracking-wider text-white/90">
                Equipamiento artesanal · Patagonia
              </span>
            </div>

            <h1 className="font-headline text-[38px] leading-[1.08] lg:text-[64px] lg:leading-[1.04] tracking-tight text-white text-balance">
              Paralelas{' '}
              <span className="text-brand-orange">Patagonia SW</span>
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-white/80 text-pretty max-w-prose">
              Paralelas artesanales de madera con diseño ergonómico y terminación personalizada para
              entrenar fuerza, control y street workout donde quieras.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 lg:gap-gutter-md pt-1 lg:pt-2">
              <a
                href="#productos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-brand-orange text-brand-ink font-label text-label-lg transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(255,98,0,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                <span>Conocé nuestros productos</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_downward
                </span>
              </a>

              <a
                href="#galeria"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-white/20 bg-white/5 text-white font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-white/10 hover:border-white/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                <span className="material-symbols-outlined text-title-md text-brand-orange" aria-hidden="true">
                  play_circle
                </span>
                <span>Ver en acción</span>
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative rounded-lg overflow-hidden border border-white/15 bg-[#141210] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <img
                src="/images/hero-rio.jpg"
                alt="Paralelas Patagonia SW en acabado blanco y negro con barral de madera frente al río"
                className="w-full aspect-[4/3] object-cover"
                fetchPriority="high"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/80 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-md bg-[#0A0908]/80 border border-white/15 backdrop-blur-md">
                <span className="font-mono text-label-sm text-white/90">
                  Calistenia &amp; Street Workout
                </span>
                <span className="font-mono text-label-sm text-brand-orange">
                  Hechas a mano
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Spec Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-white/10">
          {HERO_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center gap-3 px-4 py-3 rounded-md bg-white/[0.03] border border-white/10"
            >
              <span
                className="material-symbols-outlined text-title-lg text-brand-orange shrink-0"
                aria-hidden="true"
              >
                {spec.icon}
              </span>
              <span className="font-label text-label-sm lg:text-label-lg text-white">
                {spec.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

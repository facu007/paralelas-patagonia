import { DIFFERENTIATORS } from '../data/site';

export function DifferentiatorsSection() {
  return (
    <section id="diferenciales" className="bg-[#0A0908] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section flex flex-col gap-gutter-md lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-label-sm uppercase tracking-widest text-brand-orange">
            04 / Por qué elegirnos
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white text-balance">
            Diseñadas para entrenar con confianza
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-gutter-lg items-stretch">
          {DIFFERENTIATORS.map((item) => (
            <div
              key={item.id}
              className="p-5 lg:p-6 rounded-md bg-[#141210] border border-white/10 hover:border-brand-orange/50 transition-colors duration-state-change flex lg:flex-col items-start gap-4"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 rounded-md bg-brand-orange/15 border border-brand-orange/30 text-brand-orange shrink-0">
                <span className="material-symbols-outlined text-title-lg lg:text-headline-sm" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <div className="flex flex-col gap-1 lg:gap-2">
                <h3 className="font-title text-title-md lg:text-title-lg text-white">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm lg:text-body-md text-white/75 text-pretty">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { DIFFERENTIATORS } from '../data/site';

export function DifferentiatorsSection() {
  return (
    <section id="diferenciales" className="bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section flex flex-col gap-gutter-md lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
            Por qué elegirnos
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            Diseñadas para entrenar con confianza
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-gutter-lg items-stretch">
          {DIFFERENTIATORS.map((item) => (
            <div
              key={item.id}
              className="p-4 lg:p-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex lg:flex-col items-start gap-3"
            >
              <span
                className="material-symbols-outlined text-title-lg lg:text-headline-md text-light-primary shrink-0"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div className="flex flex-col gap-1 lg:gap-3">
                <h3 className="font-title text-title-md lg:text-title-lg text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant text-pretty">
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

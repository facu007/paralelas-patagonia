import { ABOUT_HIGHLIGHTS } from '../data/site';

export function AboutSection() {
  return (
    <section
      id="sobre-nosotros"
      className="bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        <div className="order-2 lg:order-1 lg:col-span-6 grid grid-cols-2 gap-3 lg:gap-gutter-md">
          <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <img
              src="/images/about-patagonia.jpg"
              alt="Paralelas Patagonia SW sobre paisaje patagónico"
              className="w-full aspect-[3/4] object-cover"
              loading="lazy"
            />
          </div>
          <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <img
              src="/images/about-detalle.jpg"
              alt="Detalle artesanal de madera y base antideslizante"
              className="w-full aspect-[3/4] object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
              Sobre nosotros
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Hechas a mano para resistir cada entrenamiento
            </h2>
          </div>

          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
            En Paralelas Patagonia SW fabricamos equipamiento de calistenia y street workout
            pensado para quienes entrenan en serio, ya sea en el gimnasio, en casa o al aire libre.
          </p>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Cada par combina bases triangulares de madera maciza, apoyos con goma antideslizante y
            barrales redondos cómodos al tacto. Además, podés personalizar el color o elegir
            ediciones especiales para que tus paralelas lleven tu identidad.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-gutter-md pt-2">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <span className="font-title text-title-md text-light-on-surface block">
                  {item.title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

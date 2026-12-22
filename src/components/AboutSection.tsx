import { ABOUT_HIGHLIGHTS } from '../data/site';

export function AboutSection() {
  return (
    <section id="sobre-nosotros" className="bg-[#11100E] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        <div className="order-2 lg:order-1 lg:col-span-6 grid grid-cols-2 gap-3 lg:gap-gutter-md items-start">
          <div className="rounded-md overflow-hidden border border-white/15 bg-[#191614]">
            <img
              src="/images/about-patagonia.jpg"
              alt="Paralelas Patagonia SW sobre paisaje patagónico"
              className="w-full aspect-[3/4] object-cover"
              loading="lazy"
            />
          </div>
          <div className="sm:mt-8 rounded-md overflow-hidden border border-white/15 bg-[#191614]">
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
            <span className="font-mono text-label-sm uppercase tracking-widest text-brand-orange">
              01 / Sobre nosotros
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white text-balance">
              Hechas a mano para resistir cada entrenamiento
            </h2>
          </div>

          <p className="font-body text-body-md lg:text-body-lg text-white/85 text-pretty">
            En Paralelas Patagonia SW fabricamos equipamiento de calistenia y street workout
            pensado para quienes entrenan en serio, ya sea en el gimnasio, en casa o al aire libre.
          </p>

          <p className="font-body text-body-md text-white/70 text-pretty">
            Cada par combina bases triangulares de madera maciza, apoyos con goma antideslizante y
            barrales redondos cómodos al tacto. Además, podés personalizar el color o elegir
            ediciones especiales para que tus paralelas lleven tu identidad.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-gutter-md pt-2">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-md bg-[#181513] border border-white/10 border-l-2 border-l-brand-orange"
              >
                <span className="font-title text-title-md text-white block">{item.title}</span>
                <span className="font-body text-body-sm text-white/70 mt-1 block">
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

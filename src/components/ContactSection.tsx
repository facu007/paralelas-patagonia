import { useState, type FormEvent } from 'react';
import { BRAND, buildWhatsAppUrl, PRODUCTS } from '../data/site';

interface ContactSectionProps {
  selectedProduct: string;
  onChangeProduct: (productName: string) => void;
}

export function ContactSection({ selectedProduct, onChangeProduct }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parts = [
      `Hola Paralelas Patagonia SW! Soy ${name.trim()}.`,
      `Quiero consultar por: ${selectedProduct}.`,
    ];
    if (contact.trim()) {
      parts.push(`Mi contacto: ${contact.trim()}.`);
    }
    if (message.trim()) {
      parts.push(message.trim());
    }
    setSubmitted(true);
    window.open(buildWhatsAppUrl(parts.join(' ')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contacto" className="bg-[#11100E]">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm uppercase tracking-widest text-brand-orange">
              05 / Contacto directo
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white text-balance">
              Consultanos por tu par
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-white/75 text-pretty">
              Escribinos para consultar precios, colores disponibles o encargos personalizados.
              Coordinamos entregas y envíos de forma directa.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-md bg-[#181513] border border-white/10 hover:border-white/30 hover:bg-white/[0.06] transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-title-lg text-brand-orange" aria-hidden="true">
                  photo_camera
                </span>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-white">Instagram oficial</span>
                  <span className="font-body text-body-sm text-white/70">
                    {BRAND.instagramHandle}
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-white/60" aria-hidden="true">
                arrow_outward
              </span>
            </a>

            <a
              href={buildWhatsAppUrl('Hola Paralelas Patagonia SW, quiero consultar por sus paralelas.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-md bg-brand-orange text-brand-ink hover:brightness-110 transition-all duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <div className="flex flex-col">
                  <span className="font-title text-title-md">Atención por WhatsApp</span>
                  <span className="font-body text-body-sm opacity-90">
                    Respuesta rápida para consultas y pedidos
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#161412] border border-white/10 rounded-md p-5 lg:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:gap-gutter-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-gutter-md">
              <label className="flex flex-col gap-1.5 lg:gap-2">
                <span className="font-label text-label-sm lg:text-label-lg text-white">
                  Nombre
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded border border-white/15 bg-[#0A0908] text-white font-body text-body-md placeholder:text-white/40 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                />
              </label>

              <label className="flex flex-col gap-1.5 lg:gap-2">
                <span className="font-label text-label-sm lg:text-label-lg text-white">
                  WhatsApp o email
                </span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-white/50 text-title-md pointer-events-none"
                    aria-hidden="true"
                  >
                    chat
                  </span>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+54 9 ..."
                    className="w-full pl-10 pr-4 py-2.5 lg:py-3 rounded border border-white/15 bg-[#0A0908] text-white font-body text-body-md placeholder:text-white/40 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1.5 lg:gap-2">
              <span className="font-label text-label-sm lg:text-label-lg text-white">
                Producto de interés
              </span>
              <select
                value={selectedProduct}
                onChange={(e) => onChangeProduct(e.target.value)}
                className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded border border-white/15 bg-[#0A0908] text-white font-body text-body-md focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
              >
                {PRODUCTS.map((product) => (
                  <option key={product.id} value={product.name} className="bg-[#0A0908] text-white">
                    {product.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 lg:gap-2">
              <span className="font-label text-label-sm lg:text-label-lg text-white">
                Mensaje
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Contanos qué color o modelo te interesa..."
                className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded border border-white/15 bg-[#0A0908] text-white font-body text-body-md placeholder:text-white/40 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 lg:py-3.5 rounded bg-brand-orange text-brand-ink font-label text-label-lg transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(255,98,0,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                <span>Enviar consulta por WhatsApp</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>

              {submitted && (
                <span className="font-body text-body-sm text-brand-orange" role="status">
                  Consulta preparada. Podés continuar por WhatsApp.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

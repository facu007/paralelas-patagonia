import { buildWhatsAppUrl } from '../data/site';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl('Hola Paralelas Patagonia SW, quiero hacer una consulta.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className="fixed bottom-4 right-4 lg:bottom-6 lg:right-6 z-50 inline-flex items-center gap-2 px-4 lg:px-5 py-3 lg:py-3.5 rounded-full bg-brand-orange text-brand-ink font-label text-label-lg shadow-[0_10px_30px_rgba(255,98,0,0.4)] transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <span className="material-symbols-outlined text-title-md lg:text-title-lg" aria-hidden="true">
        chat
      </span>
      <span>WhatsApp</span>
    </a>
  );
}

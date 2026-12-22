import { useEffect, useRef, useState } from 'react';
import { BRAND, GALLERY_ITEMS, VIDEO_REELS, type VideoReel } from '../data/site';

interface ReelCardProps {
  reel: VideoReel;
  pausedByModal: boolean;
  onOpen: () => void;
}

function ReelCard({ reel, pausedByModal, onOpen }: ReelCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || pausedByModal || !inView) {
      video.pause();
      return;
    }

    video.play().catch(() => {});
  }, [inView, pausedByModal]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onOpen}
      aria-label={`Ver video con sonido: ${reel.title} (${reel.duration})`}
      className="group relative w-full text-left rounded-md overflow-hidden border border-light-outline-variant bg-brand-ink aspect-[9/16] transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
    >
      <video
        ref={videoRef}
        src={reel.src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-transparent to-brand-ink/25"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-ink/70 text-light-inverse-on-surface font-mono text-label-sm backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
          <span>Reel</span>
        </span>
        <span className="px-2 py-0.5 rounded bg-brand-ink/70 text-light-inverse-on-surface font-mono text-label-sm backdrop-blur-sm">
          {reel.duration}
        </span>
      </div>

      <div className="pointer-events-none absolute bottom-0 inset-x-0 p-3 lg:p-4 flex items-end justify-between gap-2">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="font-title text-title-md text-light-inverse-on-surface leading-snug truncate">
            {reel.title}
          </span>
          <span className="font-body text-body-sm text-light-inverse-on-surface/80 line-clamp-2">
            {reel.subtitle}
          </span>
        </div>

        <span className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-brand-ink/75 text-light-inverse-on-surface backdrop-blur-sm transition-colors duration-state-change group-hover:bg-brand-orange group-hover:text-brand-ink">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            volume_up
          </span>
        </span>
      </div>
    </button>
  );
}

export function InstagramGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeReel = activeIndex !== null ? VIDEO_REELS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % VIDEO_REELS.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + VIDEO_REELS.length) % VIDEO_REELS.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <section
      id="galeria"
      className="bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-xl lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
              Instagram &amp; Reels
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              En acción desde la Patagonia
            </h2>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Seguir {BRAND.instagramHandle}</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_outward
            </span>
          </a>
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-gutter-md">
          {VIDEO_REELS.map((reel, index) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              pausedByModal={activeIndex !== null}
              onOpen={() => setActiveIndex(index)}
            />
          ))}
        </div>

        {/* Editorial Photos Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-gutter-md">
          {GALLERY_ITEMS.map((item) => (
            <a
              key={item.id}
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full aspect-square object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Reel Lightbox Modal */}
      {activeReel && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Video: ${activeReel.title}`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-brand-ink/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-sm flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3 text-light-inverse-on-surface">
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-lg truncate">{activeReel.title}</span>
                <span className="font-body text-body-sm opacity-80 truncate">
                  {activeReel.subtitle}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Cerrar video"
                className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-light-surface-container-lowest/15 text-light-inverse-on-surface hover:bg-brand-orange hover:text-brand-ink transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="rounded-lg overflow-hidden border border-light-outline/40 bg-black aspect-[9/16] max-h-[75vh] mx-auto w-full">
              <video
                key={activeReel.id}
                src={activeReel.src}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + VIDEO_REELS.length) % VIDEO_REELS.length)
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-container-lowest/15 text-light-inverse-on-surface font-label text-label-sm hover:bg-light-surface-container-lowest/25 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
                <span>Anterior</span>
              </button>

              <span className="font-mono text-label-sm text-light-inverse-on-surface/80">
                {activeIndex + 1} / {VIDEO_REELS.length}
              </span>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % VIDEO_REELS.length)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-container-lowest/15 text-light-inverse-on-surface font-label text-label-sm hover:bg-light-surface-container-lowest/25 transition-colors duration-state-change"
              >
                <span>Siguiente</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

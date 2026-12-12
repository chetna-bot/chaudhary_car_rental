import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Expand,
  ChevronLeft,
  ChevronRight,
  X,
  CarFront,
  MessageCircle,
} from 'lucide-react';
import { CarCategory, FLEET_VEHICLES, FleetVehicle } from '../data/fleet';

interface GallerySectionProps {
  onBookVehicle: (category: CarCategory, vehicleName: string) => void;
}

type GalleryFilter = 'All' | Exclude<CarCategory, 'Other'>;

const FILTER_TABS: GalleryFilter[] = [
  'All',
  '5 Seater Simple',
  'SUV',
  '7 Seater MPV',
  'Luxury Sedan',
];

export function GallerySection({ onBookVehicle }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredVehicles =
    activeFilter === 'All'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === activeFilter);

  const activeVehicle: FleetVehicle | null =
    lightboxIndex !== null && filteredVehicles[lightboxIndex]
      ? filteredVehicles[lightboxIndex]
      : null;

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredVehicles.length
    );
  }, [filteredVehicles.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredVehicles.length) % filteredVehicles.length
    );
  }, [filteredVehicles.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <section id="gallery" className="border-t border-white/10 py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-amber-400">
              Vehicle Photo Gallery
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Inspect every car in our garage
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
              Browse real photos of our 5-seaters, rugged SUVs, 7-seater touring MPVs, and black luxury sedans. Click any photo to enlarge or send it directly to booking.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter car gallery by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#121215] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(tab);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-amber-500 text-zinc-950 font-semibold'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab === 'All' ? 'All Photos' : tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredVehicles.map((vehicle, index) => {
              const hasFailed = failedImages[vehicle.id];
              return (
                <motion.article
                  key={vehicle.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121215] transition-colors hover:border-white/20"
                >
                  {/* Photo Frame */}
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Inspect photo of ${vehicle.name}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0C] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 cursor-pointer"
                  >
                    {!hasFailed ? (
                      <img
                        src={vehicle.image}
                        alt={`${vehicle.name} — ${vehicle.angleLabel}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [vehicle.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 text-center">
                        <CarFront className="h-10 w-10 text-amber-400/70" />
                        <span className="mt-2 text-xs text-zinc-400">
                          {vehicle.name}
                        </span>
                      </div>
                    )}

                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                      aria-hidden="true"
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                      <span className="text-xs font-medium text-zinc-200">
                        {vehicle.angleLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        <Expand className="h-3 w-3 text-amber-400" />
                        <span>View</span>
                      </span>
                    </div>
                  </button>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                        <span className="text-amber-400 font-medium">
                          {vehicle.category}
                        </span>
                        <span className="font-mono text-zinc-200 tabular-nums">
                          {vehicle.dailyRate}
                        </span>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
                        {vehicle.name}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {vehicle.highlight}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400 tabular-nums">
                        <span>{vehicle.seats}</span>
                        <span aria-hidden="true">·</span>
                        <span>{vehicle.transmission}</span>
                        <span aria-hidden="true">·</span>
                        <span>{vehicle.fuel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{vehicle.luggage}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onBookVehicle(vehicle.category, vehicle.name)}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-amber-400 hover:bg-amber-500 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap cursor-pointer"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Book This Car</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeVehicle && lightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVehicle.name} photo viewer`}
          >
            <motion.div
              key={activeVehicle.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121215] shadow-2xl"
            >
              {/* Top bar inside lightbox */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-3 text-xs text-zinc-400 tabular-nums">
                  <span className="font-mono text-amber-400">
                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredVehicles.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeVehicle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="hidden sm:inline">{activeVehicle.angleLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo viewer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Main Image */}
              <div className="relative aspect-[16/10] w-full bg-[#09090B]">
                {!failedImages[activeVehicle.id] ? (
                  <img
                    src={activeVehicle.image}
                    alt={`${activeVehicle.name} — ${activeVehicle.angleLabel}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <CarFront className="h-14 w-14 text-amber-400/70" />
                  </div>
                )}

                {filteredVehicles.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous car photo"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-amber-500 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next car photo"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-amber-500 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Footer Details */}
              <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {activeVehicle.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 tabular-nums">
                    {activeVehicle.seats} · {activeVehicle.transmission} ·{' '}
                    {activeVehicle.fuel} · {activeVehicle.luggage} ·{' '}
                    <span className="text-zinc-200 font-medium">
                      {activeVehicle.dailyRate}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onBookVehicle(activeVehicle.category, activeVehicle.name);
                    setLightboxIndex(null);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book This Car on WhatsApp</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Images, CarFront } from 'lucide-react';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative pt-8 pb-10 sm:pt-12 sm:pb-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Headline & Direct Action */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121215] p-6 sm:p-9 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium text-amber-400">
                Delhi NCR &amp; North India Fleet Dispatch
              </p>

              <h1
                className="mt-4 font-semibold tracking-tight text-white [text-wrap:balance]"
                style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)',
                  lineHeight: 1.08,
                }}
              >
                Reliable cars, ready on your schedule.
              </h1>

              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-zinc-300">
                Choose a practical 5-seater sedan, a commanding SUV, or a 7-seater touring MPV. Fill in your dates and pickup location below and confirm directly with the owner on WhatsApp.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#booking"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 whitespace-nowrap shrink-0"
                >
                  <span>Start Your Booking</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#gallery"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap shrink-0"
                >
                  <Images className="h-4 w-4 text-amber-400" />
                  <span>Browse Car Gallery</span>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 tabular-nums">
                <span>5 Seater Simple</span>
                <span aria-hidden="true">·</span>
                <span>Flagship SUVs</span>
                <span aria-hidden="true">·</span>
                <span>7 Seater MPVs</span>
                <span aria-hidden="true">·</span>
                <span>24/7 Dispatch</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/10 bg-[#121215] lg:col-span-7"
          >
            {!imgError ? (
              <img
                src="/src/assets/images/hero_luxury_suv_1797098869990.jpg"
                alt="Chaudhary Car Rental obsidian flagship SUV in twilight concrete pavilion"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-[#141418] to-zinc-950 p-8 text-center">
                <CarFront className="h-14 w-14 text-amber-400/80" />
                <p className="mt-3 font-display text-lg font-semibold text-white">
                  Chaudhary Car Rental Flagship Fleet
                </p>
              </div>
            )}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6">
              <div>
                <p className="text-xs font-medium text-amber-400">
                  Featured Flagship Class
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  Black Executive SUV &amp; Chauffeur Service
                </p>
              </div>
              <p className="text-xs text-zinc-300 tabular-nums">
                Direct Owner Confirmation · 9627277947
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

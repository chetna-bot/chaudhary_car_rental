import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CarCategory } from '../data/fleet';

interface FleetSectionProps {
  onSelectCategory: (category: CarCategory, modelHint?: string) => void;
}

const FLEET_TIERS: {
  index: string;
  category: CarCategory;
  title: string;
  description: string;
  specs: string;
  rate: string;
  spanClass: string;
  modelHint: string;
}[] = [
  {
    index: '01.',
    category: '5 Seater Simple',
    title: '5 Seater Simple Sedans & Hatchbacks',
    description:
      'Economical, spotless Swift Dzire, Honda Amaze, and Baleno vehicles ideal for airport transfers, daily city runs, and solo or family trips.',
    specs: '5 Seats · Manual & Automatic · AC · Petrol / CNG',
    rate: 'From ₹1,900 / day',
    spanClass: 'lg:col-span-7',
    modelHint: 'Swift Dzire / Baleno',
  },
  {
    index: '02.',
    category: 'SUV',
    title: 'Commanding SUVs & 4x4 Tourers',
    description:
      'Fortuner, Scorpio-N, and flagship black SUVs engineered for highway stability, hill stations, and executive arrivals.',
    specs: '5–7 Seats · 4WD / Automatic · Diesel · High Clearance',
    rate: 'From ₹5,500 / day',
    spanClass: 'lg:col-span-5',
    modelHint: 'Fortuner / Scorpio-N',
  },
  {
    index: '03.',
    category: '7 Seater MPV',
    title: '7 Seater Family & Corporate MPVs',
    description:
      'Spacious Innova Crysta and Ertiga cabins with generous luggage room and captain seating for multi-day outstation tours.',
    specs: '7–8 Seats · Captain Seats · Dual AC · Highway Ready',
    rate: 'From ₹3,600 / day',
    spanClass: 'lg:col-span-5',
    modelHint: 'Innova Crysta',
  },
  {
    index: '04.',
    category: 'Luxury Sedan',
    title: 'Executive Sedans & Custom Vehicles',
    description:
      'Black executive sedans for weddings, VIP guests, and corporate roadshows — plus Tempo Travellers on request under Other.',
    specs: 'Chauffeur Available · Sanitized Interiors · Custom Hours',
    rate: 'From ₹8,500 / day',
    spanClass: 'lg:col-span-7',
    modelHint: 'Executive Luxury Sedan',
  },
];

export function FleetSection({ onSelectCategory }: FleetSectionProps) {
  return (
    <section id="fleet" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-amber-400">
              Fleet Categories
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Vehicles matched to every route
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Every car is inspected before dispatch, GPS-verified, and backed by 24-hour roadside support from our NCR dispatch desk.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {FLEET_TIERS.map((tier, idx) => (
            <motion.article
              key={tier.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121215] p-6 transition-colors duration-150 hover:border-amber-500/40 sm:p-7 ${tier.spanClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-amber-400 tabular-nums">
                    {tier.index}
                  </span>
                  <span className="font-mono text-xs text-zinc-300 tabular-nums">
                    {tier.rate}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                  {tier.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {tier.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <span className="text-xs text-zinc-400">{tier.specs}</span>

                <button
                  type="button"
                  onClick={() => onSelectCategory(tier.category, tier.modelHint)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-amber-400 hover:bg-amber-500 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Select {tier.category}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

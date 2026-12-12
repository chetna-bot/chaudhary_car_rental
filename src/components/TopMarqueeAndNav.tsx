import { PhoneCall } from 'lucide-react';
import { CONTACTS, ContactPerson } from '../data/fleet';

interface TopMarqueeAndNavProps {
  onSelectContact: (contact: ContactPerson) => void;
}

export function TopMarqueeAndNav({ onSelectContact }: TopMarqueeAndNavProps) {
  const rohit = CONTACTS[0];
  const ashish = CONTACTS[1];

  const marqueeItems = [
    {
      label: `Contact to ${rohit.name}`,
      number: rohit.phone,
      contact: rohit,
    },
    {
      label: `Contact to ${ashish.name}`,
      number: ashish.phone,
      contact: ashish,
    },
  ];

  return (
    <>
      {/* Top Contact Marquee Strip */}
      <div
        className="marquee-wrapper relative z-40 border-b border-white/10 bg-[#111114] text-xs text-zinc-200 overflow-hidden"
        aria-label="Direct booking contact numbers"
      >
        <div className="animate-marquee flex items-center py-2">
          {[0, 1, 2, 3].map((groupIndex) => (
            <div key={groupIndex} className="flex items-center shrink-0">
              {marqueeItems.map((item, idx) => (
                <div key={`${groupIndex}-${idx}`} className="flex items-center shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectContact(item.contact)}
                    className="group inline-flex items-center gap-2 px-4 py-0.5 text-left transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:text-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span className="font-medium text-zinc-300 group-hover:text-amber-300">
                      {item.label}
                    </span>
                    <span className="text-zinc-500" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono font-medium text-amber-400 underline decoration-amber-400/40 underline-offset-2 group-hover:decoration-amber-400 tabular-nums">
                      {item.number}
                    </span>
                  </button>
                  <span className="text-zinc-600 select-none px-2" aria-hidden="true">
                    /
                  </span>
                </div>
              ))}
              <span className="px-4 text-zinc-400 whitespace-nowrap shrink-0">
                Click any number for WhatsApp or Direct Call
              </span>
              <span className="text-zinc-600 select-none px-2" aria-hidden="true">
                /
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Three-Zone Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
          >
            Chaudhary Car Rental
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
          >
            <a
              href="#booking"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Booking
            </a>
            <a
              href="#fleet"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Fleet
            </a>
            <a
              href="#gallery"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Gallery
            </a>
            <a
              href="#contact"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <a
              href="#booking"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 whitespace-nowrap shrink-0"
            >
              Book a Car
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

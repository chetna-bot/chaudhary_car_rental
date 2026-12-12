import { motion } from 'motion/react';
import { Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { CONTACTS, ContactPerson } from '../data/fleet';

interface ContactAndFooterProps {
  onSelectContact: (contact: ContactPerson) => void;
}

export function ContactAndFooter({ onSelectContact }: ContactAndFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <section id="contact" className="border-t border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-amber-400">
                24/7 Dispatch Desk
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Speak directly with our team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Click either contact card below to choose between sending a WhatsApp message or placing a direct phone call for urgent airport pickups, wedding fleets, or outstation quotes.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {CONTACTS.map((person, idx) => (
                <motion.div
                  key={person.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121215] p-6 transition-colors hover:border-amber-500/40"
                >
                  <div>
                    <p className="text-xs font-medium text-amber-400">
                      {person.role}
                    </p>
                    <h3 className="mt-1.5 text-xl font-semibold text-white">
                      {person.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onSelectContact(person)}
                      className="mt-3 inline-flex items-center gap-2 font-mono text-lg font-medium text-zinc-100 underline decoration-amber-400/50 underline-offset-4 transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded tabular-nums cursor-pointer"
                    >
                      <span>{person.displayPhone}</span>
                      <ArrowUpRight className="h-4 w-4 text-amber-400" />
                    </button>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectContact(person)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 whitespace-nowrap cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp / Call</span>
                    </button>

                    <a
                      href={`tel:+91${person.phone}`}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
                    >
                      <Phone className="h-3.5 w-3.5 text-amber-400" />
                      <span>Direct Call</span>
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#08080A] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-sm font-semibold text-zinc-200">
              Chaudhary Car Rental
            </span>
            <span aria-hidden="true">·</span>
            <span>© {currentYear} All rights reserved</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-zinc-400">
            <a href="#booking" className="hover:text-white transition-colors">
              Booking
            </a>
            <a href="#fleet" className="hover:text-white transition-colors">
              Fleet
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

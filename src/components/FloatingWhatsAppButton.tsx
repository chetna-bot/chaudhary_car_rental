import { motion } from 'motion/react';
import { OWNER_WHATSAPP_NUMBER } from '../data/fleet';

export function FloatingWhatsAppButton() {
  const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Rohit Chaudhary, I would like to inquire about booking a car from Chaudhary Car Rental.'
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Rohit Chaudhary on WhatsApp (9627277947)"
      title="Chat with Rohit Chaudhary on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group fixed right-4 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-[#25D366] text-white shadow-lg shadow-black/50 transition-colors hover:bg-[#22c35e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C] sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      {/* Clean WhatsApp Logo SVG */}
      <svg
        viewBox="0 0 32 32"
        className="h-6 w-6 fill-current sm:h-7 sm:w-7"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.592 4.46 1.716 6.404L3.2 28.8l6.556-1.688A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8S23.064 3.2 16.004 3.2Zm0 23.428a10.6 10.6 0 0 1-5.408-1.484l-.388-.232-3.892 1.004 1.04-3.792-.252-.4A10.58 10.58 0 0 1 5.38 16c0-5.856 4.768-10.624 10.624-10.624 5.856 0 10.624 4.768 10.624 10.624 0 5.856-4.768 10.628-10.624 10.628Zm5.828-7.956c-.32-.16-1.888-.932-2.18-1.04-.292-.108-.504-.16-.716.16-.212.32-.82 1.04-1.004 1.252-.184.212-.368.24-.688.08-.32-.16-1.348-.496-2.568-1.584-.948-.848-1.588-1.896-1.776-2.216-.184-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.184.212-.32.32-.532.108-.212.052-.4-.028-.56-.08-.16-.716-1.728-.98-2.364-.256-.62-.52-.536-.716-.544l-.612-.012c-.212 0-.556.08-.848.4-.292.32-1.116 1.092-1.116 2.66s1.144 3.084 1.304 3.296c.16.212 2.248 3.432 5.448 4.812.76.328 1.356.524 1.82.672.764.244 1.46.208 2.008.128.612-.092 1.888-.772 2.156-1.516.264-.744.264-1.384.184-1.516-.08-.132-.292-.212-.612-.372Z" />
      </svg>

      {/* Desktop Hover Tooltip */}
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-white/12 bg-[#131317] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 sm:block">
        WhatsApp Rohit Chaudhary
      </span>
    </motion.a>
  );
}

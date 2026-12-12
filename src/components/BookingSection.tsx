import { useState, useEffect, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  MapPin,
  Car,
  User,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  CAR_TYPES,
  CarCategory,
  OWNER_WHATSAPP_NUMBER,
  PICKUP_LOCATIONS,
} from '../data/fleet';

interface BookingSectionProps {
  selectedCarType: CarCategory;
  selectedCarName: string;
  onCarTypeChange: (type: CarCategory) => void;
  onCarNameChange: (name: string) => void;
}

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysISO(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  const ny = date.getFullYear();
  const nm = String(date.getMonth() + 1).padStart(2, '0');
  const nd = String(date.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

function formatHumanDate(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function BookingSection({
  selectedCarType,
  selectedCarName,
  onCarTypeChange,
  onCarNameChange,
}: BookingSectionProps) {
  const today = useMemo(() => getTodayISO(), []);
  const [pickupDate, setPickupDate] = useState<string>(today);
  const [returnDate, setReturnDate] = useState<string>(() => addDaysISO(today, 2));
  const [locationOption, setLocationOption] = useState<string>(PICKUP_LOCATIONS[0]);
  const [customLocation, setCustomLocation] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    pickup: string;
    dropoff: string;
    days: number;
    location: string;
    car: string;
    name: string;
    phone: string;
  } | null>(null);

  useEffect(() => {
    if (returnDate < pickupDate) {
      setReturnDate(pickupDate);
    }
  }, [pickupDate, returnDate]);

  const rentalDays = useMemo(() => {
    if (!pickupDate || !returnDate) return 1;
    const start = new Date(pickupDate).getTime();
    const end = new Date(returnDate).getTime();
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return Math.max(1, diff + 1);
  }, [pickupDate, returnDate]);

  const effectiveLocation =
    locationOption === 'Custom Pickup Address' ? customLocation.trim() : locationOption;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!pickupDate || !returnDate) {
      setFormError('Please select both pickup and return dates.');
      return;
    }

    if (returnDate < pickupDate) {
      setFormError('Return date cannot be earlier than the pickup date.');
      return;
    }

    if (!effectiveLocation) {
      setFormError('Please enter your custom pickup location.');
      return;
    }

    if (selectedCarType === 'Other' && !selectedCarName.trim()) {
      setFormError('Please mention which car or seating requirement you are looking for.');
      return;
    }

    if (!customerName.trim()) {
      setFormError('Please enter your name so the owner can confirm your booking.');
      return;
    }

    const cleanedPhone = customerPhone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const carSummary = selectedCarName.trim()
      ? `${selectedCarType} (${selectedCarName.trim()})`
      : selectedCarType;

    const messageLines = [
      '*New Car Booking Request — Chaudhary Car Rental*',
      '',
      `*Customer Name:* ${customerName.trim()}`,
      `*Customer Mobile:* ${customerPhone.trim()}`,
      `*Pickup Date:* ${formatHumanDate(pickupDate)}`,
      `*Return Date:* ${formatHumanDate(returnDate)} (${rentalDays} ${
        rentalDays === 1 ? 'Day' : 'Days'
      })`,
      `*Pickup Location:* ${effectiveLocation}`,
      `*Car Type:* ${carSummary}`,
    ];

    if (notes.trim()) {
      messageLines.push(`*Trip Notes:* ${notes.trim()}`);
    }

    messageLines.push('', 'Please confirm availability and tariff.');

    const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;

    setSubmittedWhatsappUrl(whatsappUrl);
    setSubmittedSummary({
      pickup: formatHumanDate(pickupDate),
      dropoff: formatHumanDate(returnDate),
      days: rentalDays,
      location: effectiveLocation,
      car: carSummary,
      name: customerName.trim(),
      phone: customerPhone.trim(),
    });

    // Programmatic anchor navigation (avoids window.open / window.alert)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="booking" className="py-6 sm:py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/12 bg-[#131317] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs font-medium text-amber-400">
                Instant Booking Dispatch
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Reserve your vehicle via WhatsApp
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 tabular-nums">
              <span>
                Selected Duration:{' '}
                <strong className="font-semibold text-white">
                  {rentalDays} {rentalDays === 1 ? 'Day' : 'Days'}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>Owner WhatsApp: 9627277947</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {submittedWhatsappUrl && submittedSummary ? (
              <motion.div
                key="booking-confirmation"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 rounded-xl border border-amber-500/30 bg-[#0B0B0E] p-6"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Booking message prepared for Rohit Chaudhary</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      Redirecting to WhatsApp to confirm your ride
                    </h3>
                    <p className="text-sm text-zinc-300">
                      {submittedSummary.car} · {submittedSummary.pickup} to{' '}
                      {submittedSummary.dropoff} ({submittedSummary.days}{' '}
                      {submittedSummary.days === 1 ? 'day' : 'days'}) · Pickup at{' '}
                      {submittedSummary.location}
                    </p>
                    <p className="text-xs text-zinc-400">
                      If WhatsApp did not open automatically, click the confirmation button to send your booking details directly to 9627277947.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Open WhatsApp Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedWhatsappUrl(null)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Edit Booking</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className="mt-6 space-y-6"
                noValidate
              >
                {/* Row 1: Dates & Pickup Location */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div>
                    <label
                      htmlFor="pickup-date"
                      className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-300"
                    >
                      <Calendar className="h-3.5 w-3.5 text-amber-400" />
                      <span>Pickup Date</span>
                    </label>
                    <input
                      id="pickup-date"
                      type="date"
                      min={today}
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      required
                      className="w-full min-h-[46px] rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white tabular-nums transition-colors focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="return-date"
                      className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-300"
                    >
                      <Calendar className="h-3.5 w-3.5 text-amber-400" />
                      <span>Return Date</span>
                    </label>
                    <input
                      id="return-date"
                      type="date"
                      min={pickupDate || today}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      required
                      className="w-full min-h-[46px] rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white tabular-nums transition-colors focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pickup-location"
                      className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-300"
                    >
                      <MapPin className="h-3.5 w-3.5 text-amber-400" />
                      <span>Pickup Location</span>
                    </label>
                    <select
                      id="pickup-location"
                      value={locationOption}
                      onChange={(e) => setLocationOption(e.target.value)}
                      className="w-full min-h-[46px] rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-amber-400 focus:outline-none"
                    >
                      {PICKUP_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc} className="bg-[#131317] text-white">
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {locationOption === 'Custom Pickup Address' && (
                  <div>
                    <label
                      htmlFor="custom-location"
                      className="mb-2 block text-xs font-medium text-zinc-300"
                    >
                      Enter Exact Pickup Location / City / Landmark
                    </label>
                    <input
                      id="custom-location"
                      type="text"
                      value={customLocation}
                      onChange={(e) => setCustomLocation(e.target.value)}
                      placeholder="e.g., Sector 15, Gurugram or Meerut Bypass"
                      className="w-full min-h-[46px] rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                )}

                {/* Row 2: Car Type Selector */}
                <div>
                  <span className="mb-2.5 flex items-center gap-2 text-xs font-medium text-zinc-300">
                    <Car className="h-3.5 w-3.5 text-amber-400" />
                    <span>Car Type You Are Looking For</span>
                  </span>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                    {CAR_TYPES.map((type) => {
                      const active = selectedCarType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => {
                            onCarTypeChange(type.id);
                            if (type.id !== selectedCarType && type.id === 'Other') {
                              onCarNameChange('');
                            }
                          }}
                          className={`flex flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer ${
                            active
                              ? 'border-amber-400 bg-amber-500/12 text-white'
                              : 'border-white/10 bg-[#0A0A0C] text-zinc-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-sm font-semibold whitespace-nowrap">
                              {type.label}
                            </span>
                            <span
                              className={`text-[11px] tabular-nums ${
                                active ? 'text-amber-300' : 'text-zinc-500'
                              }`}
                            >
                              {type.seats}
                            </span>
                          </div>
                          <span className="mt-1.5 text-xs leading-snug text-zinc-400">
                            {type.subtitle}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Row 3: Preferred Model / Customer Details */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  <div>
                    <label
                      htmlFor="preferred-car"
                      className="mb-2 block text-xs font-medium text-zinc-300"
                    >
                      {selectedCarType === 'Other'
                        ? 'Specify Car or Seating Required *'
                        : 'Preferred Model (Optional)'}
                    </label>
                    <input
                      id="preferred-car"
                      type="text"
                      value={selectedCarName}
                      onChange={(e) => onCarNameChange(e.target.value)}
                      placeholder={
                        selectedCarType === 'Other'
                          ? 'e.g., 12-Seater Tempo Traveller'
                          : 'e.g., Dzire, Fortuner, Crysta'
                      }
                      className="w-full min-h-[46px] rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-name"
                      className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-300"
                    >
                      <User className="h-3.5 w-3.5 text-amber-400" />
                      <span>Your Full Name *</span>
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your name"
                      required
                      className="w-full min-h-[46px] rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-300"
                    >
                      <Phone className="h-3.5 w-3.5 text-amber-400" />
                      <span>Your Mobile Number *</span>
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      required
                      className="w-full min-h-[46px] rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 tabular-nums transition-colors focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trip-notes"
                      className="mb-2 block text-xs font-medium text-zinc-300"
                    >
                      Drive Preference / Notes
                    </label>
                    <input
                      id="trip-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="With driver / Self-drive / Time"
                      className="w-full min-h-[46px] rounded-xl border border-white/12 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Submitting opens WhatsApp directly with{' '}
                    <span className="font-medium text-zinc-200">
                      Rohit Chaudhary (9627277947)
                    </span>{' '}
                    so your dates, pickup location, and car selection are confirmed immediately.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Confirm Booking on WhatsApp</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

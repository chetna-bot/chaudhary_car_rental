import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CarCategory, ContactPerson } from './data/fleet';
import { TopMarqueeAndNav } from './components/TopMarqueeAndNav';
import { HeroSection } from './components/HeroSection';
import { BookingSection } from './components/BookingSection';
import { FleetSection } from './components/FleetSection';
import { GallerySection } from './components/GallerySection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ContactActionModal } from './components/ContactActionModal';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';

export default function App() {
  const [selectedCarType, setSelectedCarType] =
    useState<CarCategory>('5 Seater Simple');
  const [selectedCarName, setSelectedCarName] = useState<string>('');
  const [activeContact, setActiveContact] = useState<ContactPerson | null>(null);

  const handleSelectForBooking = (category: CarCategory, modelName = '') => {
    setSelectedCarType(category);
    setSelectedCarName(modelName);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F6]">
        <TopMarqueeAndNav onSelectContact={setActiveContact} />

        <main>
          <HeroSection />
          <BookingSection
            selectedCarType={selectedCarType}
            selectedCarName={selectedCarName}
            onCarTypeChange={setSelectedCarType}
            onCarNameChange={setSelectedCarName}
          />
          <FleetSection onSelectCategory={handleSelectForBooking} />
          <GallerySection onBookVehicle={handleSelectForBooking} />
          <ContactAndFooter onSelectContact={setActiveContact} />
        </main>

        <FloatingWhatsAppButton />

        <ContactActionModal
          contact={activeContact}
          onClose={() => setActiveContact(null)}
        />
      </div>
    </MotionConfig>
  );
}

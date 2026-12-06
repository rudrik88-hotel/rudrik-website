import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import ScrollProgress from './components/ScrollProgress';
import Header from './components/Header';
import HeroSplit from './components/HeroSplit';
import BookingBar from './components/BookingBar';
import DestinationsSection from './components/DestinationsSection';
import WhyChooseBand from './components/WhyChooseBand';
import DiscoverExperiences from './components/DiscoverExperiences';
import RoomsGrid from './components/RoomsGrid';
import MomentsGallery from './components/MomentsGallery';
import GuidesAndReviews from './components/GuidesAndReviews';
import LocationsSection from './components/LocationsSection';
import DestinationPage from './components/DestinationPage';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import { PROPERTIES } from './data/properties';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'tarapith' | 'purulia'
  const [selectedPropertyId, setSelectedPropertyId] = useState('tarapith');
  const [selectedRoomName, setSelectedRoomName] = useState(
    PROPERTIES.tarapith.rooms[0].name
  );

  const scrollToSection = (id) => {
    const attemptScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(attemptScroll, 80);
    } else {
      attemptScroll();
    }
  };

  const handleNavigatePage = (page) => {
    setActivePage(page);
    if (page === 'tarapith' || page === 'purulia') {
      setSelectedPropertyId(page);
      setSelectedRoomName(PROPERTIES[page].rooms[0].name);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckAvailability = (propertyId, roomName) => {
    setSelectedPropertyId(propertyId);
    setSelectedRoomName(roomName);
    scrollToSection('booking-bar');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F2EA] text-[#2B1618] overflow-x-clip">
      <ScrollProgress />
      <Header
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        onNavigateSection={scrollToSection}
        onBookDirectClick={() => scrollToSection('booking-bar')}
      />

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            <HeroSplit />
            <BookingBar
              selectedPropertyId={selectedPropertyId}
              setSelectedPropertyId={setSelectedPropertyId}
              selectedRoomName={selectedRoomName}
              setSelectedRoomName={setSelectedRoomName}
            />
            <DestinationsSection onOpenDestination={handleNavigatePage} />
            <WhyChooseBand />
            <DiscoverExperiences
              onOpenDestination={handleNavigatePage}
              onExploreClick={() => scrollToSection('rooms')}
            />
            <RoomsGrid onCheckAvailability={handleCheckAvailability} />
            <MomentsGallery onBookFromGallery={handleCheckAvailability} />
            <GuidesAndReviews />
            <LocationsSection />
          </>
        ) : (
          <DestinationPage
            propertyId={activePage}
            onSwitchDestination={handleNavigatePage}
            onBackHome={() => handleNavigatePage('home')}
            selectedRoomName={selectedRoomName}
            setSelectedRoomName={setSelectedRoomName}
          />
        )}
      </main>

      <Footer
        onChatWhatsAppClick={() => scrollToSection('booking-bar')}
        onNavigatePage={handleNavigatePage}
        onNavigateSection={scrollToSection}
      />

      {/* Desktop Floating WhatsApp Quick-Book Pill */}
      <button
        type="button"
        onClick={() => scrollToSection('booking-bar')}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 px-4 py-3 rounded-full bg-[#3D080E] hover:bg-[#560B14] text-white text-sm font-bold shadow-2xl border border-[#E5BD76]/40 hover:scale-105 transition-all cursor-pointer"
      >
        <MessageCircle className="w-4 h-4 text-[#E5BD76]" />
        <span>Book Direct on WhatsApp</span>
      </button>

      <MobileStickyBar
        selectedPropertyId={selectedPropertyId}
        onBookDirectClick={() => scrollToSection('booking-bar')}
      />
    </div>
  );
}

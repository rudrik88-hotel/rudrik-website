import { useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import Header from './components/Header';
import HeroSplit from './components/HeroSplit';
import BookingBar from './components/BookingBar';
import DestinationsSection from './components/DestinationsSection';
import WhyChooseBand from './components/WhyChooseBand';
import DiscoverExperiences from './components/DiscoverExperiences';
import RoomsGrid from './components/RoomsGrid';
import GuidesAndReviews from './components/GuidesAndReviews';
import LocationsSection from './components/LocationsSection';
import DestinationPage from './components/DestinationPage';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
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
            {/* 1. Integrated Deep Burgundy Hero + Overlapping Pill Booking Bar */}
            <HeroSplit />
            <BookingBar
              selectedPropertyId={selectedPropertyId}
              setSelectedPropertyId={setSelectedPropertyId}
              selectedRoomName={selectedRoomName}
              setSelectedRoomName={setSelectedRoomName}
            />

            {/* 2. Two Beautiful Getaways */}
            <DestinationsSection onOpenDestination={handleNavigatePage} />

            {/* 3. Curved-Wave Deep Burgundy Band */}
            <WhyChooseBand />

            {/* 4. Discover the Best of Bengal */}
            <DiscoverExperiences
              onOpenDestination={handleNavigatePage}
              onExploreClick={() => scrollToSection('rooms')}
            />

            {/* 5. Complete Tabbed Rooms & Cottages */}
            <RoomsGrid onCheckAvailability={handleCheckAvailability} />

            {/* 6. What Our Guests Say */}
            <GuidesAndReviews />

            {/* 7. Locations & Google Maps */}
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

      <FloatingWhatsApp onBookDirectClick={() => scrollToSection('booking-bar')} />
    </div>
  );
}

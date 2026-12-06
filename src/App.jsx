import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import ScrollProgress from './components/ScrollProgress';
import AnnouncementBanner from './components/AnnouncementBanner';
import Header from './components/Header';
import HeroSplit from './components/HeroSplit';
import BookingBar from './components/BookingBar';
import StatsStrip from './components/StatsStrip';
import EditorialQuoteBand from './components/EditorialQuoteBand';
import AboutAndStandard from './components/AboutAndStandard';
import ExperienceJourney from './components/ExperienceJourney';
import OrnamentalDivider from './components/OrnamentalDivider';
import RoomsGrid from './components/RoomsGrid';
import AmenitiesDining from './components/AmenitiesDining';
import MomentsGallery from './components/MomentsGallery';
import SeasonalPackages from './components/SeasonalPackages';
import GuidesAndReviews from './components/GuidesAndReviews';
import LocationsSection from './components/LocationsSection';
import FaqSection from './components/FaqSection';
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

  const handleSelectProperty = (propertyId) => {
    setSelectedPropertyId(propertyId);
    setSelectedRoomName(PROPERTIES[propertyId].rooms[0].name);
    scrollToSection('booking-bar');
  };

  const handleCheckAvailability = (propertyId, roomName) => {
    setSelectedPropertyId(propertyId);
    setSelectedRoomName(roomName);
    scrollToSection('booking-bar');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F2E6D8] text-[#291D18] overflow-x-hidden">
      <ScrollProgress />
      <AnnouncementBanner />
      <Header
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        onNavigateSection={scrollToSection}
        onBookDirectClick={() => scrollToSection('booking-bar')}
      />

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            <HeroSplit
              onSelectProperty={handleSelectProperty}
              onOpenDestination={handleNavigatePage}
            />
            <BookingBar
              selectedPropertyId={selectedPropertyId}
              setSelectedPropertyId={setSelectedPropertyId}
              selectedRoomName={selectedRoomName}
              setSelectedRoomName={setSelectedRoomName}
            />
            <StatsStrip />
            <EditorialQuoteBand />
            <AboutAndStandard onKnowMoreClick={() => scrollToSection('experiences')} />
            <OrnamentalDivider className="my-1" />
            <div id="experiences" className="scroll-mt-20">
              <ExperienceJourney onOpenDestination={handleNavigatePage} />
            </div>
            <RoomsGrid onCheckAvailability={handleCheckAvailability} />
            <AmenitiesDining />
            <MomentsGallery onBookFromGallery={handleCheckAvailability} />
            <SeasonalPackages onInquirePackage={handleCheckAvailability} />
            <GuidesAndReviews />
            <LocationsSection />
            <FaqSection />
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

      <Footer onChatWhatsAppClick={() => scrollToSection('booking-bar')} />

      {/* Desktop Floating WhatsApp Quick-Book Pill */}
      <button
        type="button"
        onClick={() => scrollToSection('booking-bar')}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 px-4 py-3 rounded-full bg-[#7A121D] hover:bg-[#5E0B14] text-white text-sm font-bold shadow-2xl border border-white/20 hover:scale-105 transition-all cursor-pointer"
      >
        <MessageCircle className="w-4 h-4 text-[#FDE68A]" />
        <span>Book Direct on WhatsApp</span>
      </button>

      <MobileStickyBar
        selectedPropertyId={selectedPropertyId}
        onBookDirectClick={() => scrollToSection('booking-bar')}
      />
    </div>
  );
}

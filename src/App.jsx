import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import ScrollProgress from './components/ScrollProgress';
import AnnouncementBanner from './components/AnnouncementBanner';
import Header from './components/Header';
import HeroSplit from './components/HeroSplit';
import BookingBar from './components/BookingBar';
import StatsStrip from './components/StatsStrip';
import AboutAndStandard from './components/AboutAndStandard';
import ExperienceJourney from './components/ExperienceJourney';
import SectionTransition from './components/SectionTransition';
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
import Reveal from './components/Reveal';
import { PROPERTIES } from './data/properties';
import { smoothScrollToId } from './utils/smoothScroll';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'tarapith' | 'purulia'
  const [selectedPropertyId, setSelectedPropertyId] = useState('tarapith');
  const [selectedRoomName, setSelectedRoomName] = useState(
    PROPERTIES.tarapith.rooms[0].name
  );

  // Gentle damped wheel-scroll on desktop mice for a calmer, luxury reading pace
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;
    let rafId = null;

    const update = () => {
      currentScroll += (targetScroll - currentScroll) * 0.085;
      window.scrollTo(0, currentScroll);
      if (Math.abs(targetScroll - currentScroll) > 0.6) {
        rafId = window.requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    };

    const onWheel = (e) => {
      if (e.target.closest('[role="dialog"]')) return;
      e.preventDefault();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (rafId === null) {
        currentScroll = window.scrollY;
        targetScroll = window.scrollY;
      }
      targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + e.deltaY * 0.72));
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToSection = (id) => {
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => smoothScrollToId(id, 1050), 90);
    } else {
      smoothScrollToId(id, 1050);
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
    <div className="min-h-screen flex flex-col bg-[#FDF8F3] text-[#291D18]">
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
            <HeroSplit onSelectProperty={handleSelectProperty} />
            <BookingBar
              selectedPropertyId={selectedPropertyId}
              setSelectedPropertyId={setSelectedPropertyId}
              selectedRoomName={selectedRoomName}
              setSelectedRoomName={setSelectedRoomName}
            />
            <StatsStrip />
            <AboutAndStandard onKnowMoreClick={() => scrollToSection('experiences')} />
            <SectionTransition variant="crimson" />
            <div id="experiences" className="scroll-mt-20">
              <ExperienceJourney onOpenDestination={handleNavigatePage} />
            </div>
            <SectionTransition variant="emerald" />
            <Reveal variant="up">
              <RoomsGrid onCheckAvailability={handleCheckAvailability} />
            </Reveal>
            <Reveal variant="scale">
              <AmenitiesDining />
            </Reveal>
            <SectionTransition variant="crimson" />
            <Reveal variant="up">
              <MomentsGallery onBookFromGallery={handleCheckAvailability} />
            </Reveal>
            <Reveal variant="scale">
              <SeasonalPackages onInquirePackage={handleCheckAvailability} />
            </Reveal>
            <SectionTransition variant="emerald" />
            <Reveal variant="up">
              <GuidesAndReviews />
            </Reveal>
            <SectionTransition variant="crimson" />
            <LocationsSection />
            <FaqSection />
          </>
        ) : (
          <DestinationPage
            propertyId={activePage}
            onBackHome={() => handleNavigatePage('home')}
            onBookRoom={handleCheckAvailability}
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

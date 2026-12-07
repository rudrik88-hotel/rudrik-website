import { useEffect, useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import AnnouncementBanner from './components/AnnouncementBanner';
import Header from './components/Header';
import HeroSplit from './components/HeroSplit';
import StatsStrip from './components/StatsStrip';
import RoomsGrid from './components/RoomsGrid';
import MomentsGallery from './components/MomentsGallery';
import ExperienceJourney from './components/ExperienceJourney';
import BookingBar from './components/BookingBar';
import AmenitiesDining from './components/AmenitiesDining';
import GuidesAndReviews from './components/GuidesAndReviews';
import LocationsSection from './components/LocationsSection';
import FaqSection from './components/FaqSection';
import DestinationPage from './components/DestinationPage';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Reveal from './components/Reveal';
import { PROPERTIES } from './data/properties';
import { fetchLiveRoomData } from './lib/supabase';

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1' || window.location.hash === '#admin') {
      return 'admin';
    }
    return 'home';
  }); // 'home' | 'tarapith' | 'purulia' | 'admin'
  const [selectedPropertyId, setSelectedPropertyId] = useState('tarapith');
  const [selectedRoomName, setSelectedRoomName] = useState(
    PROPERTIES.tarapith.rooms[0].name
  );
  const [liveRoomData, setLiveRoomData] = useState({
    categoriesById: {},
    rulesByRoom: {},
    imagesByRoom: {},
    galleryImages: [],
  });

  const refreshLiveRoomData = async () => {
    const data = await fetchLiveRoomData();
    setLiveRoomData(data);
  };

  useEffect(() => {
    refreshLiveRoomData();
  }, []);

  useEffect(() => {
    if (activePage === 'tarapith') {
      document.title =
        'Hotel Rudrik Tarapith | Best AC Hotel Near Maa Tara Temple with Lift';
    } else if (activePage === 'purulia') {
      document.title =
        'Rudrik Nature Camp | Purulia Hill Top Cottage & Resort at Ajodhya Hills';
    } else if (activePage === 'admin') {
      document.title = 'Admin Portal | Rudrik Stays';
    } else {
      document.title =
        'Tarapith Hotel Near Maa Tara Temple & Purulia Hill Top Resort | Rudrik Stays';
    }
  }, [activePage]);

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
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const basePath = window.location.pathname;
      if (page === 'admin') {
        window.history.replaceState({}, '', `${basePath}?admin=1`);
      } else if (new URLSearchParams(window.location.search).get('admin') === '1') {
        window.history.replaceState({}, '', basePath);
      }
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

  const isAdmin = activePage === 'admin';

  return (
    <div className="min-h-screen flex flex-col bg-[#F2E6D8] text-[#291D18] overflow-x-clip">
      {!isAdmin && <ScrollProgress />}
      {!isAdmin && <AnnouncementBanner />}
      {!isAdmin && (
        <Header
          activePage={activePage}
          onNavigatePage={handleNavigatePage}
          onNavigateSection={scrollToSection}
          onBookDirectClick={() => scrollToSection('booking-bar')}
        />
      )}

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            {/* 1. Welcome Hero & Running Banner */}
            <HeroSplit
              onSelectProperty={handleSelectProperty}
              onOpenDestination={handleNavigatePage}
            />
            <StatsStrip />

            {/* 2. Signature Destination Experiences (Separates Hero from Rooms) */}
            <div id="experiences" className="scroll-mt-20">
              <ExperienceJourney onOpenDestination={handleNavigatePage} />
            </div>

            {/* 3. Rooms & Cottages */}
            <RoomsGrid
              onCheckAvailability={handleCheckAvailability}
              liveData={liveRoomData}
            />

            {/* 4. Smart Amenities, QR Dining & Housekeeping (Separates Rooms from Gallery) */}
            <AmenitiesDining />

            {/* 5. Property Tour & Spaces */}
            <MomentsGallery
              onBookFromGallery={handleCheckAvailability}
              liveGalleryImages={liveRoomData.galleryImages}
            />

            {/* 6. Direct WhatsApp Booking Form */}
            <Reveal variant="scale">
              <BookingBar
                selectedPropertyId={selectedPropertyId}
                setSelectedPropertyId={setSelectedPropertyId}
                selectedRoomName={selectedRoomName}
                setSelectedRoomName={setSelectedRoomName}
              />
            </Reveal>

            {/* 7. Guides, Reviews & Locations */}
            <GuidesAndReviews />
            <LocationsSection />
            <FaqSection />
          </>
        ) : activePage === 'admin' ? (
          <AdminPanel
            liveData={liveRoomData}
            onDataUpdated={refreshLiveRoomData}
            onExitAdmin={() => handleNavigatePage('home')}
          />
        ) : (
          <DestinationPage
            propertyId={activePage}
            onSwitchDestination={handleNavigatePage}
            onBackHome={() => handleNavigatePage('home')}
            selectedRoomName={selectedRoomName}
            setSelectedRoomName={setSelectedRoomName}
            liveData={liveRoomData}
          />
        )}
      </main>

      {!isAdmin && (
        <Footer
          onChatWhatsAppClick={() => scrollToSection('booking-bar')}
          onOpenAdmin={() => handleNavigatePage('admin')}
        />
      )}

      {/* Unified Official WhatsApp Floating Button & Booking Toggle */}
      {!isAdmin && (
        <FloatingWhatsApp onBookDirectClick={() => scrollToSection('booking-bar')} />
      )}
    </div>
  );
}

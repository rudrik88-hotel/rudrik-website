import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

export function RudrikLogo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0 min-w-0">
      <svg
        viewBox="0 0 48 36"
        className={`w-9 h-7 sm:w-10 sm:h-8 shrink-0 ${light ? 'text-white' : 'text-[#7A121D]'}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M24 4C20.5 9.5 18 14.5 18 19.5C18 22.8 20.7 25.5 24 25.5C27.3 25.5 30 22.8 30 19.5C30 14.5 27.5 9.5 24 4Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 21.5C12.5 19 8.5 14.5 7 9.5C12.5 10.5 16.5 13.5 18.5 18"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M30.5 21.5C35.5 19 39.5 14.5 41 9.5C35.5 10.5 31.5 13.5 29.5 18"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 29C10 25.5 16.5 24.5 24 28C31.5 24.5 38 25.5 44 29"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col min-w-0">
        <span
          className={`font-serif-display font-bold text-lg sm:text-xl tracking-tight leading-none truncate ${
            light ? 'text-white' : 'text-[#7A121D]'
          }`}
        >
          Rudrik Stays
        </span>
        <span
          className={`font-serif-display italic text-[10px] sm:text-[11px] mt-0.5 truncate ${
            light ? 'text-white/85' : 'text-[#5C4B45]'
          }`}
        >
          Two Destinations, One Warm Welcome
        </span>
      </div>
    </div>
  );
}

export default function Header({
  activePage = 'home',
  onNavigatePage,
  onNavigateSection,
  onBookDirectClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', type: 'page', target: 'home' },
    { label: 'Tarapith', type: 'page', target: 'tarapith' },
    { label: 'Purulia', type: 'page', target: 'purulia' },
    { label: 'Rooms & Stays', type: 'section', target: 'rooms' },
    { label: 'Experiences', type: 'section', target: 'experiences' },
    { label: 'Local Guides', type: 'section', target: 'guides' },
  ];

  const handleItemClick = (item) => {
    setMobileOpen(false);
    if (item.type === 'page') {
      onNavigatePage(item.target);
    } else {
      onNavigateSection(item.target);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8F3]/95 backdrop-blur-md border-b border-[#E8D9CE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigatePage('home')}
          className="text-left focus:outline-none cursor-pointer"
        >
          <RudrikLogo />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = item.type === 'page' && activePage === item.target;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItemClick(item)}
                className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#7A121D] text-white shadow-xs'
                    : 'text-[#291D18] hover:text-[#7A121D] hover:bg-[#F6ECE2]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Menu */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookDirectClick();
            }}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7A121D] hover:bg-[#5E0B14] text-white text-sm font-semibold transition-colors shadow-xs cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            Book Direct
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg border border-[#E8D9CE] bg-white text-[#291D18] hover:bg-[#F6ECE2] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E8D9CE] bg-[#FDF8F3] px-4 py-4 space-y-1.5 shadow-lg">
          {navItems.map((item) => {
            const isActive = item.type === 'page' && activePage === item.target;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItemClick(item)}
                className={`w-full text-left block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#7A121D] text-white'
                    : 'text-[#291D18] hover:bg-white border border-transparent hover:border-[#E8D9CE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookDirectClick();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#7A121D] text-white text-sm font-semibold hover:bg-[#5E0B14] transition-colors mt-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            Book Direct
          </button>
        </div>
      )}
    </header>
  );
}

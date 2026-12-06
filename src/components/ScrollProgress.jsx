import { useEffect, useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showRail, setShowRail] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight <= 0) {
        setProgress(0);
        setShowRail(false);
        return;
      }

      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      setShowRail(scrollTop > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    });
  };

  const handleTrackClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.min(
      1,
      Math.max(0, (e.clientY - rect.top) / rect.height)
    );
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: docHeight * clickRatio, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Luxury Progress Line */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#7A121D] via-[#D97706] to-[#15803D] shadow-[0_0_10px_rgba(217,119,6,0.55)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Right-Side Interactive Luxury Scrollbar Rail */}
      <div
        className={`fixed right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-1.5 p-1.5 rounded-full bg-gradient-to-b from-[#FFFDFB]/95 to-[#F7EAE0]/95 backdrop-blur-md border border-[#C59B27]/45 shadow-[0_12px_32px_-8px_rgba(122,18,29,0.25)] transition-all duration-300 ${
          showRail
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-4 pointer-events-none'
        }`}
        aria-label="Page scrollbar"
      >
        <button
          type="button"
          onClick={scrollToTop}
          title="Scroll to Top"
          aria-label="Scroll to top"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#DFCBB9] flex items-center justify-center text-[#7A121D] hover:bg-gradient-to-br hover:from-[#7A121D] hover:to-[#B45309] hover:text-white hover:border-transparent transition-all shadow-2xs cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>

        {/* Clickable Vertical Track with Glowing Fill */}
        <div
          onClick={handleTrackClick}
          role="slider"
          aria-label="Scroll position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          title="Click anywhere to jump"
          className="relative w-2 h-24 sm:h-32 rounded-full bg-[#EAD9C8] border border-[#DFCBB9]/80 overflow-hidden cursor-pointer"
        >
          <div
            className="w-full rounded-full bg-gradient-to-b from-[#7A121D] via-[#D97706] to-[#15803D] shadow-[0_0_8px_rgba(217,119,6,0.45)] transition-[height] duration-150 ease-out"
            style={{ height: `${Math.max(10, progress)}%` }}
          />
        </div>

        <button
          type="button"
          onClick={scrollToBottom}
          title="Scroll to Bottom"
          aria-label="Scroll to bottom"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#DFCBB9] flex items-center justify-center text-[#1B3B2B] hover:bg-gradient-to-br hover:from-[#1B3B2B] hover:to-[#15803D] hover:text-white hover:border-transparent transition-all shadow-2xs cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </>
  );
}

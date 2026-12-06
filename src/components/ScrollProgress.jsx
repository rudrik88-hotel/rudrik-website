import { useEffect, useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        setShowControls(false);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      setShowControls(scrollTop > 100);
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

  return (
    <>
      {/* Top Progress Line */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#7A121D] via-[#D97706] to-[#15803D] shadow-[0_0_8px_rgba(217,119,6,0.5)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Right-Side Vertical Scroll Bar + Top / Bottom Buttons */}
      <div
        className={`fixed right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-1.5 p-1.5 rounded-full bg-[#FCF7F1]/95 backdrop-blur-md border border-[#DFCBB9] shadow-xl transition-all duration-300 ${
          showControls
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-4 pointer-events-none'
        }`}
        aria-label="Page scroll bar"
      >
        <button
          type="button"
          onClick={scrollToTop}
          title="Scroll to Top"
          aria-label="Scroll to top"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#DFCBB9] flex items-center justify-center text-[#7A121D] hover:bg-[#7A121D] hover:text-white hover:border-[#7A121D] transition-colors shadow-2xs cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>

        {/* Vertical Track & Thumb */}
        <div
          className="relative w-1.5 h-20 sm:h-24 rounded-full bg-[#EAD9C8] overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="w-full rounded-full bg-gradient-to-b from-[#7A121D] via-[#D97706] to-[#15803D] transition-[height] duration-150 ease-out"
            style={{ height: `${Math.max(12, progress)}%` }}
          />
        </div>

        <button
          type="button"
          onClick={scrollToBottom}
          title="Scroll to Bottom"
          aria-label="Scroll to bottom"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#DFCBB9] flex items-center justify-center text-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-white hover:border-[#1B3B2B] transition-colors shadow-2xs cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </>
  );
}

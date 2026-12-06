import { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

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
      setShowControls(scrollTop > 120);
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
      {/* Top Luxury Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-[3.5px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#7A121D] via-[#D97706] to-[#15803D] shadow-[0_0_10px_rgba(217,119,6,0.65)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating Scroll-to-Top & Scroll-to-Bottom Pill */}
      <div
        className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-center gap-1 p-1 rounded-full bg-[#291D18]/90 backdrop-blur-md border border-[#FDE68A]/35 text-white shadow-xl transition-all duration-300 ${
          showControls
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
        aria-label="Page scroll controls"
      >
        <button
          type="button"
          onClick={scrollToTop}
          title="Scroll to Top"
          aria-label="Scroll to top"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-[#7A121D] hover:to-[#B45309] text-[#FDE68A] hover:text-white transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        <span className="text-[10px] font-bold text-white/80 px-1 tabular-nums select-none">
          {Math.round(progress)}%
        </span>

        <button
          type="button"
          onClick={scrollToBottom}
          title="Scroll to Bottom"
          aria-label="Scroll to bottom"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-[#1B3B2B] hover:to-[#15803D] text-[#86EFAC] hover:text-white transition-all cursor-pointer"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </>
  );
}

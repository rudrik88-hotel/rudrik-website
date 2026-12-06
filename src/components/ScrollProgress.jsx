import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [scrollDir, setScrollDir] = useState('down');
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight <= 0) {
        setProgress(0);
        setShowButton(false);
        return;
      }

      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setProgress(pct);
      setShowButton(scrollTop > 120);

      if (pct >= 92) {
        setScrollDir('up');
      } else if (scrollTop > lastScrollY.current + 4) {
        setScrollDir('down');
      } else if (scrollTop < lastScrollY.current - 4) {
        setScrollDir('up');
      }

      lastScrollY.current = scrollTop;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    if (scrollDir === 'up') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  const isUp = scrollDir === 'up';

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

      {/* Clear Labeled Scroll Up / Scroll Down Floating Pill on Right Side */}
      <button
        type="button"
        onClick={handleClick}
        aria-label={isUp ? 'Scroll Up' : 'Scroll Down'}
        className={`btn-sheen fixed right-4 sm:right-6 bottom-20 sm:bottom-22 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-white text-xs font-bold shadow-xl ring-1 ring-[#FDE68A]/45 transition-all duration-300 cursor-pointer ${
          isUp
            ? 'bg-gradient-to-r from-[#7A121D] to-[#B45309] hover:from-[#5E0B14] hover:to-[#92400E]'
            : 'bg-gradient-to-r from-[#1B3B2B] to-[#15803D] hover:from-[#132a1e] hover:to-[#166534]'
        } ${
          showButton
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        {isUp ? (
          <>
            <ArrowUp className="w-3.5 h-3.5 text-[#FDE68A]" />
            <span>Scroll Up</span>
          </>
        ) : (
          <>
            <ArrowDown className="w-3.5 h-3.5 text-[#BBF7D0]" />
            <span>Scroll Down</span>
          </>
        )}
      </button>
    </>
  );
}

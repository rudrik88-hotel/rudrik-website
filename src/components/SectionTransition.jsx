import { useEffect, useRef, useState } from 'react';

export default function SectionTransition({ variant = 'crimson' }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const lineColor =
    variant === 'emerald'
      ? 'from-transparent via-[#1B3B2B]/45 to-transparent'
      : 'from-transparent via-[#7A121D]/45 to-transparent';
  const iconColor =
    variant === 'emerald' ? 'text-[#1B3B2B]/80' : 'text-[#7A121D]/80';

  return (
    <div
      ref={ref}
      className="py-3 px-4 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="flex items-center justify-center gap-3 w-full max-w-md">
        <span
          className={`h-px flex-1 bg-gradient-to-r ${lineColor} transition-transform duration-1000 ease-out origin-right ${
            active ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
        <svg
          viewBox="0 0 40 24"
          className={`w-7 h-4 shrink-0 ${iconColor} transition-all duration-1000 ${
            active ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          } animate-float-slow`}
          fill="currentColor"
        >
          <path d="M20 2C17.2 7 15.5 11.2 15.5 15C15.5 17.8 17.5 20 20 20C22.5 20 24.5 17.8 24.5 15C24.5 11.2 22.8 7 20 2ZM13.5 16.5C8.5 14.2 5 10.5 3.8 6.5C8.2 7.2 11.8 10 13.8 14C13.6 14.8 13.5 15.6 13.5 16.5ZM26.5 16.5C31.5 14.2 35 10.5 36.2 6.5C31.8 7.2 28.2 10 26.2 14C26.4 14.8 26.5 15.6 26.5 16.5Z" />
        </svg>
        <span
          className={`h-px flex-1 bg-gradient-to-l ${lineColor} transition-transform duration-1000 ease-out origin-left ${
            active ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </div>
    </div>
  );
}

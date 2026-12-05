export default function OrnamentalDivider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 py-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#7A121D]/45" />
      <svg
        viewBox="0 0 40 24"
        className="w-8 h-5 text-[#7A121D]/80 animate-float-slow"
        fill="currentColor"
      >
        <path d="M20 2C17.2 7 15.5 11.2 15.5 15C15.5 17.8 17.5 20 20 20C22.5 20 24.5 17.8 24.5 15C24.5 11.2 22.8 7 20 2ZM13.5 16.5C8.5 14.2 5 10.5 3.8 6.5C8.2 7.2 11.8 10 13.8 14C13.6 14.8 13.5 15.6 13.5 16.5ZM26.5 16.5C31.5 14.2 35 10.5 36.2 6.5C31.8 7.2 28.2 10 26.2 14C26.4 14.8 26.5 15.6 26.5 16.5Z" />
      </svg>
      <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#7A121D]/45" />
    </div>
  );
}

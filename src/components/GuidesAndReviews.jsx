import { useState } from 'react';
import { Star, ArrowRight, ChevronLeft, ChevronRight, X, ExternalLink } from 'lucide-react';
import { GUEST_REVIEWS, PROPERTIES } from '../data/properties';

export default function GuidesAndReviews() {
  const [startIdx, setStartIdx] = useState(0);
  const [allReviewsOpen, setAllReviewsOpen] = useState(false);

  const visibleCards = [
    GUEST_REVIEWS[startIdx % GUEST_REVIEWS.length],
    GUEST_REVIEWS[(startIdx + 1) % GUEST_REVIEWS.length],
    GUEST_REVIEWS[(startIdx + 2) % GUEST_REVIEWS.length],
  ];

  const prev = () => {
    setStartIdx((p) => (p === 0 ? GUEST_REVIEWS.length - 1 : p - 1));
  };

  const next = () => {
    setStartIdx((p) => (p + 1) % GUEST_REVIEWS.length);
  };

  return (
    <section
      id="reviews"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F9F2EA] border-t border-[#E5D6C7] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Intro */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#560B14]">
              What Our Guests Say
            </span>
            <span className="h-px w-10 bg-[#C89B4B]/60" />
          </div>

          <h2 className="font-serif-display text-3xl sm:text-[34px] font-bold text-[#2B1618] leading-tight">
            Real People. Real Experiences.
          </h2>

          <p className="text-xs sm:text-sm text-[#644A4D] leading-relaxed">
            Hear from our guests who found comfort, peace and joy at Rudrik Stays.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setAllReviewsOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#560B14] hover:bg-[#3D080E] text-white text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer"
            >
              <span>Read More Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right 3 Pearl Testimonial Cards with Prev/Next Arrows */}
        <div className="lg:col-span-8 flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous reviews"
            className="hidden sm:flex w-9 h-9 rounded-full border border-[#E5D6C7] bg-[#FDF9F5] hover:bg-[#E5BD76]/30 text-[#560B14] items-center justify-center shrink-0 shadow-xs cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {visibleCards.map((rev) => (
              <article
                key={rev.id}
                className="bg-[#FDF9F5] rounded-2xl border border-[#E5D6C7] p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#560B14] text-[#E5BD76] font-serif-display font-bold text-xs flex items-center justify-center shrink-0">
                    {rev.guestName
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <p className="text-xs text-[#2B1618] leading-relaxed italic">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="text-center pt-2 border-t border-[#E5D6C7]/70">
                  <p className="text-xs font-bold text-[#2B1618]">{rev.guestName}</p>
                  <div className="flex items-center justify-center gap-0.5 mt-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#D4A359] text-[#D4A359]"
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next reviews"
            className="hidden sm:flex w-9 h-9 rounded-full border border-[#E5D6C7] bg-[#FDF9F5] hover:bg-[#E5BD76]/30 text-[#560B14] items-center justify-center shrink-0 shadow-xs cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* All Reviews Modal with Google Maps Links */}
      {allReviewsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#F9F2EA] rounded-2xl border border-[#E5D6C7] max-w-2xl w-full p-6 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setAllReviewsOpen(false)}
              aria-label="Close reviews"
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#644A4D] hover:bg-[#E5D6C7]/50 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif-display text-2xl font-bold text-[#2B1618] mb-2">
              Verified Guest Reviews
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              <a
                href={PROPERTIES.tarapith.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#560B14] text-white text-xs font-bold"
              >
                <span>Tarapith Google Reviews (4.4★)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={PROPERTIES.purulia.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1B3B2B] text-white text-xs font-bold"
              >
                <span>Purulia Google Reviews (4.6★)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="space-y-3">
              {GUEST_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-[#FDF9F5] rounded-xl border border-[#E5D6C7] p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#560B14]">{rev.propertyLabel}</span>
                    <span className="font-semibold text-[#644A4D]">
                      {rev.rating} ★ &bull; {rev.source}
                    </span>
                  </div>
                  <p className="text-sm text-[#2B1618] italic">&ldquo;{rev.quote}&rdquo;</p>
                  <p className="text-xs font-bold text-[#2B1618]">&mdash; {rev.guestName}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

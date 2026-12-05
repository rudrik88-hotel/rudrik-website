import { useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { GUEST_REVIEWS } from '../data/properties';

const REVIEW_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'tarapith', label: 'Tarapith (4.4★)' },
  { id: 'purulia', label: 'Purulia (4.6★)' },
];

export default function GuestReviews() {
  const [filter, setFilter] = useState('all');

  const visibleReviews =
    filter === 'all'
      ? GUEST_REVIEWS
      : GUEST_REVIEWS.filter((r) => r.propertyId === filter);

  return (
    <section
      id="reviews"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white/60 border-t border-[#E7E5E4] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B45309] mb-1.5">
              Verified Guest Highlights
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight">
              Loved by Families &amp; Travelers
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] mt-1">
              Highlights from verified Google Maps &amp; Justdial guest feedback across both stays.
            </p>
          </div>

          <div
            className="inline-flex p-1 rounded-xl bg-white border border-[#E7E5E4] self-start"
            role="tablist"
            aria-label="Filter guest reviews"
          >
            {REVIEW_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1B3B2B] text-white shadow-xs'
                      : 'text-[#57534E] hover:text-[#1F2937]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl border border-[#E7E5E4] p-6 shadow-xs flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      review.propertyId === 'tarapith'
                        ? 'bg-[#FEF3C7] text-[#B45309]'
                        : 'bg-[#ECFDF5] text-[#1B3B2B]'
                    }`}
                  >
                    {review.propertyLabel}
                  </span>

                  <div className="inline-flex items-center gap-1 text-xs font-bold text-[#1F2937]">
                    <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                    <span>{review.rating}</span>
                    <span className="font-normal text-[#57534E]">&bull; {review.source}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Quote className="w-5 h-5 text-[#E7E5E4] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E7E5E4] flex items-center justify-between text-xs text-[#57534E]">
                <span className="font-semibold text-[#1F2937]">{review.guestName}</span>
                <span>{review.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

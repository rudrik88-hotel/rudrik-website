import { useState } from 'react';
import {
  MapPin,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  X,
} from 'lucide-react';
import { LOCAL_GUIDES, GUEST_REVIEWS } from '../data/properties';

const REVIEW_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'tarapith', label: 'Tarapith (4.4★)' },
  { id: 'purulia', label: 'Purulia (4.6★)' },
];

export default function GuidesAndReviews() {
  const [activeGuideTab, setActiveGuideTab] = useState('tarapith');
  const [reviewIdx, setReviewIdx] = useState(0);
  const [allReviewsOpen, setAllReviewsOpen] = useState(false);
  const [modalFilter, setModalFilter] = useState('all');

  const activeGuide = LOCAL_GUIDES[activeGuideTab];
  const currentReview = GUEST_REVIEWS[reviewIdx];

  const prevReview = () => {
    setReviewIdx((prev) => (prev === 0 ? GUEST_REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setReviewIdx((prev) => (prev === GUEST_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const modalReviews =
    modalFilter === 'all'
      ? GUEST_REVIEWS
      : GUEST_REVIEWS.filter((r) => r.propertyId === modalFilter);

  return (
    <section
      id="guides"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 scroll-mt-20 relative"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Local Travel Guides (7 cols) */}
        <div className="lg:col-span-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-serif-display text-2xl sm:text-[26px] font-bold text-[#7A121D]">
                Local Travel Guides
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-0.5">
                {activeGuide.subtitle}
              </p>
            </div>

            <div
              className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-lg bg-white border border-[#E8D9CE]"
              role="tablist"
              aria-label="Local travel guides"
            >
              {Object.values(LOCAL_GUIDES).map((guide) => {
                const isActive = activeGuideTab === guide.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveGuideTab(guide.id)}
                    className={`px-3 py-2 sm:py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer text-center ${
                      isActive
                        ? 'bg-[#7A121D] text-white shadow-2xs'
                        : 'text-[#5C4B45] hover:text-[#291D18]'
                    }`}
                  >
                    {guide.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {activeGuide.landmarks.map((landmark) => (
              <article
                key={landmark.name}
                className="bg-white rounded-xl border border-[#E8D9CE] overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-row sm:flex-col items-stretch"
              >
                <div className="w-28 sm:w-full aspect-square sm:aspect-[16/10] bg-stone-200 overflow-hidden shrink-0">
                  <img
                    src={landmark.image}
                    alt={landmark.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-center sm:justify-between">
                  <div>
                    <h3 className="font-serif-display text-sm font-bold text-[#291D18] flex items-start gap-1.5 leading-snug">
                      <MapPin className="w-3.5 h-3.5 text-[#7A121D] shrink-0 mt-0.5" />
                      <span>{landmark.name}</span>
                    </h3>
                    <p className="text-[11px] font-medium text-[#5C4B45] mt-1 pl-5">
                      {landmark.distance}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right: What Our Guests Say (5 cols) */}
        <div id="reviews" className="lg:col-span-5 scroll-mt-20">
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <h2 className="font-serif-display text-2xl sm:text-[26px] font-bold text-[#7A121D]">
                What Our Guests Say
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-0.5">
                Real Experiences. Real Happiness.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setAllReviewsOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#E8D9CE] text-xs font-semibold text-[#291D18] hover:bg-[#F6ECE2] transition-colors shrink-0 cursor-pointer"
            >
              <span>View All Reviews</span>
              <ArrowRight className="w-3 h-3 text-[#7A121D]" />
            </button>
          </div>

          {/* Featured Testimonial Carousel Card */}
          <div className="relative bg-white rounded-2xl border border-[#E8D9CE] p-4 sm:p-6 shadow-xs">
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Left Arrow (hidden on narrow mobile, shown in bottom controls on mobile) */}
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous review"
                className="hidden sm:flex w-8 h-8 rounded-full border border-[#E8D9CE] bg-[#FDF8F3] hover:bg-[#F6ECE2] text-[#7A121D] items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Center Review Content */}
              <div className="flex-1 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 text-center sm:text-left min-w-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F7EAE0] border-2 border-[#7A121D]/20 text-[#7A121D] font-serif-display font-bold text-base sm:text-lg flex items-center justify-center shrink-0">
                  {currentReview.guestName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>

                <div className="min-w-0 w-full">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1 mb-2">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                    <span className="ml-1 text-[11px] font-semibold text-[#5C4B45]">
                      {currentReview.propertyLabel}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#291D18] leading-relaxed italic">
                    &ldquo;{currentReview.quote}&rdquo;
                  </p>

                  <p className="mt-2.5 text-xs font-bold text-[#7A121D]">
                    &mdash; {currentReview.guestName}
                  </p>
                </div>
              </div>

              {/* Right Arrow (hidden on narrow mobile, shown in bottom controls on mobile) */}
              <button
                type="button"
                onClick={nextReview}
                aria-label="Next review"
                className="hidden sm:flex w-8 h-8 rounded-full border border-[#E8D9CE] bg-[#FDF8F3] hover:bg-[#F6ECE2] text-[#7A121D] items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pagination Dots + Mobile Prev/Next Controls */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous review"
                className="sm:hidden w-8 h-8 rounded-full border border-[#E8D9CE] bg-[#FDF8F3] text-[#7A121D] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5">
                {GUEST_REVIEWS.map((rev, idx) => (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => setReviewIdx(idx)}
                    aria-label={`Show review ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === reviewIdx
                        ? 'w-5 bg-[#7A121D]'
                        : 'w-2 bg-[#E8D9CE] hover:bg-[#7A121D]/40'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextReview}
                aria-label="Next review"
                className="sm:hidden w-8 h-8 rounded-full border border-[#E8D9CE] bg-[#FDF8F3] text-[#7A121D] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* All Reviews Filterable Modal */}
      {allReviewsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-reviews-title"
        >
          <div className="bg-[#FDF8F3] rounded-2xl border border-[#E8D9CE] max-w-2xl w-full p-6 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setAllReviewsOpen(false)}
              aria-label="Close reviews"
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#5C4B45] hover:text-[#291D18] hover:bg-[#F6ECE2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3
              id="all-reviews-title"
              className="font-serif-display text-2xl font-bold text-[#7A121D] mb-1"
            >
              Verified Guest Reviews
            </h3>
            <p className="text-xs sm:text-sm text-[#5C4B45] mb-4">
              Google Maps &amp; Justdial feedback across Tarapith and Purulia
            </p>

            <div className="inline-flex p-1 rounded-full bg-white border border-[#E8D9CE] mb-5">
              {REVIEW_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setModalFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    modalFilter === f.id
                      ? 'bg-[#7A121D] text-white'
                      : 'text-[#5C4B45] hover:text-[#291D18]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {modalReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-xl border border-[#E8D9CE] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#7A121D]">{rev.propertyLabel}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#291D18]">
                      <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      {rev.rating} &bull; {rev.source}
                    </span>
                  </div>
                  <p className="text-sm text-[#291D18] italic">&ldquo;{rev.quote}&rdquo;</p>
                  <p className="text-xs font-semibold text-[#5C4B45]">&mdash; {rev.guestName}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

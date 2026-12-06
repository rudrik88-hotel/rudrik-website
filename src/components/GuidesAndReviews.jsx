import { useState } from 'react';
import { MapPin, Star, Quote } from 'lucide-react';
import { LOCAL_GUIDES, GUEST_REVIEWS } from '../data/properties';

const REVIEW_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'tarapith', label: 'Tarapith (4.4★)' },
  { id: 'purulia', label: 'Purulia (4.6★)' },
];

export default function GuidesAndReviews() {
  const [activeGuideTab, setActiveGuideTab] = useState('tarapith');
  const [reviewFilter, setReviewFilter] = useState('all');

  const activeGuide = LOCAL_GUIDES[activeGuideTab];
  const visibleReviews =
    reviewFilter === 'all'
      ? GUEST_REVIEWS
      : GUEST_REVIEWS.filter((r) => r.propertyId === reviewFilter);

  return (
    <section
      id="guides"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Local Travel Guides */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#7A121D]">
                Local Travel Guides
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-0.5">
                {activeGuide.subtitle}
              </p>
            </div>

            <div
              className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-xl bg-white border border-[#E8D9CE]"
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
                    className={`px-4 py-2 sm:py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer text-center ${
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {activeGuide.landmarks.map((landmark) => (
              <article
                key={landmark.name}
                className="bg-white rounded-2xl border border-[#E8D9CE] overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-row sm:flex-col items-stretch"
              >
                <div className="w-28 sm:w-full h-28 sm:h-44 bg-stone-200 overflow-hidden shrink-0">
                  <img
                    src={landmark.image}
                    alt={landmark.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-center sm:justify-between">
                  <div>
                    <h3 className="font-serif-display text-sm sm:text-base font-bold text-[#291D18] flex items-start gap-1.5 leading-snug">
                      <MapPin className="w-3.5 h-3.5 text-[#7A121D] shrink-0 mt-0.5" />
                      <span>{landmark.name}</span>
                    </h3>
                    <p className="text-[11px] font-bold text-[#B45309] mt-1 pl-5">
                      {landmark.distance}
                    </p>
                    <p className="hidden sm:block text-xs text-[#5C4B45] mt-1.5 leading-relaxed">
                      {landmark.tip}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Color-Coded Guest Reviews Section */}
        <div id="reviews" className="scroll-mt-20 pt-8 border-t border-[#E8D9CE]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[11px] font-bold uppercase tracking-wider text-[#B45309] mb-2">
                <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                Verified Google &amp; Justdial Highlights
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18]">
                What Our Guests Say
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-0.5">
                Real experiences from families, temple pilgrims, and Ajodhya Hills travelers
              </p>
            </div>

            <div
              className="inline-flex p-1 rounded-full bg-white border border-[#E8D9CE] self-start md:self-auto"
              role="tablist"
              aria-label="Filter guest reviews"
            >
              {REVIEW_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={reviewFilter === f.id}
                  onClick={() => setReviewFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    reviewFilter === f.id
                      ? 'bg-[#7A121D] text-white shadow-xs'
                      : 'text-[#5C4B45] hover:text-[#291D18]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visibleReviews.map((review) => {
              const isTarapith = review.propertyId === 'tarapith';
              const cardTheme = isTarapith
                ? 'bg-gradient-to-br from-[#FFF6F5] via-white to-[#F7EAE0] border-[#7A121D]/20'
                : 'bg-gradient-to-br from-[#F2FBF5] via-white to-[#E6F4EC] border-[#1B3B2B]/20';
              const badgeTheme = isTarapith
                ? 'bg-[#7A121D] text-white'
                : 'bg-[#1B3B2B] text-white';
              const avatarTheme = isTarapith
                ? 'bg-[#7A121D]/10 text-[#7A121D] border-[#7A121D]/25'
                : 'bg-[#1B3B2B]/10 text-[#1B3B2B] border-[#1B3B2B]/25';

              return (
                <article
                  key={review.id}
                  className={`rounded-2xl border p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4 ${cardTheme}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${badgeTheme}`}>
                        {review.propertyLabel}
                      </span>

                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#E8D9CE] text-xs font-bold text-[#291D18] shadow-2xs">
                        <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                        <span>{review.rating}</span>
                        <span className="font-normal text-[#5C4B45]">&bull; {review.source}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Quote
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          isTarapith ? 'text-[#7A121D]/40' : 'text-[#1B3B2B]/40'
                        }`}
                      />
                      <p className="text-sm text-[#291D18] leading-relaxed italic">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/10 flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full border font-serif-display font-bold text-xs flex items-center justify-center shrink-0 ${avatarTheme}`}
                    >
                      {review.guestName
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#291D18]">{review.guestName}</p>
                      <p className="text-[11px] text-[#5C4B45]">Verified {review.source} Guest</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

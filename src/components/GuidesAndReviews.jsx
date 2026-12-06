import { useState } from 'react';
import {
  MapPin,
  Star,
  Quote,
  ExternalLink,
  CheckCircle2,
  Clock,
  Compass,
  Train,
} from 'lucide-react';
import { LOCAL_GUIDES, GUEST_REVIEWS, PROPERTIES } from '../data/properties';
import Reveal from './Reveal';

const REVIEW_FILTERS = [
  { id: 'tarapith', label: 'Hotel Rudrik, Tarapith (4.4★)' },
  { id: 'all', label: 'All Reviews' },
  { id: 'purulia', label: 'Rudrik Nature Camp (4.6★)' },
];

export default function GuidesAndReviews() {
  const [activeGuideTab, setActiveGuideTab] = useState('tarapith');
  const [reviewFilter, setReviewFilter] = useState('tarapith');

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
        <Reveal>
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
              className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-xl bg-[#FCF7F1] border border-[#DFCBB9]"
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
            {activeGuide.landmarks.map((landmark) => (
              <article
                key={landmark.name}
                className="bg-[#FCF7F1] rounded-2xl border border-[#DFCBB9] overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-row md:flex-col"
              >
                <div className="relative w-28 sm:w-36 md:w-full min-h-[120px] md:min-h-0 md:h-44 bg-stone-200 overflow-hidden shrink-0">
                  <img
                    src={landmark.image}
                    alt={landmark.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-2 left-2 md:top-3 md:left-3 px-2 py-0.5 md:px-2.5 md:py-1 rounded-full bg-[#7A121D] text-white text-[9px] md:text-[10px] font-bold shadow-sm">
                    {landmark.distance}
                    <span className="hidden md:inline"> &bull; {landmark.travelTime}</span>
                  </span>
                  <h3 className="hidden md:block absolute bottom-3 left-3.5 right-3.5 font-serif-display text-lg font-bold text-white leading-snug">
                    {landmark.name}
                  </h3>
                </div>

                <div className="p-3 md:p-4 flex-1 flex flex-col justify-between gap-2 md:gap-3 min-w-0">
                  <div className="space-y-1 md:space-y-2">
                    <h3 className="md:hidden font-serif-display text-sm font-bold text-[#291D18] leading-snug">
                      {landmark.name}
                    </h3>
                    <div className="flex items-start gap-1.5 text-[11px] md:text-xs font-semibold text-[#1B3B2B]">
                      <Compass className="w-3.5 h-3.5 text-[#7A121D] shrink-0 mt-0.5" />
                      <span className="line-clamp-2 md:line-clamp-none">{landmark.activity}</span>
                    </div>
                    <p className="hidden sm:block text-xs text-[#5C4B45] leading-relaxed">
                      {landmark.tip}
                    </p>
                  </div>

                  <div className="pt-1.5 md:pt-2.5 border-t border-[#DFCBB9]/70 flex items-center gap-1.5 text-[10px] md:text-[11px] font-semibold text-[#B45309]">
                    <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
                    <span className="truncate">{landmark.travelTime} &bull; {landmark.bestTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {activeGuide.railNote && (
            <div className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FCF7F1] border border-[#DFCBB9] text-xs sm:text-sm font-medium text-[#291D18]">
              <Train className="w-4 h-4 text-[#1B3B2B] shrink-0" />
              <span>{activeGuide.railNote}</span>
            </div>
          )}
        </div>
        </Reveal>

        {/* Dedicated Google Reviews & Ratings Section (Tarapith Primary + Purulia) */}
        <Reveal delay={80}>
        <div id="reviews" className="scroll-mt-20 pt-10 border-t border-[#DFCBB9]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B45309] mb-1.5">
                Verified Google &amp; Justdial Ratings
              </p>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
                Guest Reviews &amp; Feedback
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
                Highlighting Hotel Rudrik (Tarapith) &mdash; 64+ Google reviews &amp; 61 Justdial ratings &mdash; plus early Purulia camp feedback
              </p>
            </div>

            <div
              className="inline-flex flex-wrap p-1 rounded-full bg-[#FCF7F1] border border-[#DFCBB9] self-start lg:self-auto"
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

          <div className="space-y-6">
            {/* Compact Top Scoreboard Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Tarapith Google Score Card */}
              <div className="bg-gradient-to-br from-[#5E0B14] to-[#3B060B] text-white rounded-2xl p-5 shadow-lg border border-[#E5BD76]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                      Primary Property
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#15803D] text-white text-[11px] font-bold">
                      {PROPERTIES.tarapith.googleRating} ★ Google
                    </span>
                  </div>
                  <h3 className="font-serif-display text-lg sm:text-xl font-bold">
                    Hotel Rudrik &mdash; Tarapith
                  </h3>
                  <p className="text-xs text-white/80 mt-0.5">
                    {PROPERTIES.tarapith.googleReviewsCount} Google Reviews &bull;{' '}
                    {PROPERTIES.tarapith.justdialRating}★ Justdial (
                    {PROPERTIES.tarapith.justdialReviewsCount})
                  </p>
                </div>

                <div className="flex sm:flex-col gap-2 shrink-0">
                  <a
                    href={PROPERTIES.tarapith.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDE68A] hover:bg-[#fcd34d] text-[#2B0509] text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <span>Google Reviews</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PROPERTIES.tarapith.justdialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Justdial</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Purulia Early Rating Card */}
              <div className="bg-gradient-to-br from-[#1B3B2B] to-[#11261B] text-white rounded-2xl p-5 shadow-lg border border-emerald-200/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                      Hilltop Retreat
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
                      {PROPERTIES.purulia.googleRating} ★ Google
                    </span>
                  </div>
                  <h4 className="font-serif-display text-lg sm:text-xl font-bold">
                    Rudrik Nature Camp &mdash; Purulia
                  </h4>
                  <p className="text-xs text-emerald-100/80 mt-0.5">
                    {PROPERTIES.purulia.googleReviewsCount} Google Reviews &bull;{' '}
                    {PROPERTIES.purulia.justdialRating}★ Justdial
                  </p>
                </div>

                <a
                  href={PROPERTIES.purulia.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#BBF7D0] hover:bg-[#86EFAC] text-[#14532D] text-xs font-bold transition-colors shrink-0 whitespace-nowrap"
                >
                  <span>Purulia Maps Reviews</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Smooth Auto-Scrolling Review Marquee (Pauses on Hover) */}
            <div className="relative overflow-hidden py-2">
              <div
                className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F2E6D8] to-transparent z-10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F2E6D8] to-transparent z-10"
                aria-hidden="true"
              />

              <div className={visibleReviews.length > 1 ? 'animate-marquee gap-4 sm:gap-5' : 'flex justify-center'}>
                {(visibleReviews.length > 1 ? [...visibleReviews, ...visibleReviews] : visibleReviews).map(
                  (review, idx) => {
                    const isTarapith = review.propertyId === 'tarapith';
                    const cardTheme = isTarapith
                      ? 'bg-gradient-to-br from-[#FFFDFB] via-[#FFF5F5] to-[#F7EAE0] border-[#7A121D]/25'
                      : 'bg-gradient-to-br from-[#FCFFFD] via-[#F0FDF4] to-[#E6F4EC] border-[#15803D]/25';
                    const badgeTheme = isTarapith
                      ? 'bg-[#7A121D] text-white'
                      : 'bg-[#15803D] text-white';

                    return (
                      <article
                        key={`${review.id}-${idx}`}
                        className={`w-[285px] sm:w-[350px] shrink-0 rounded-2xl border p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-4 ${cardTheme}`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${badgeTheme}`}
                            >
                              {review.propertyLabel}
                            </span>

                            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#E8D9CE] text-xs font-bold text-[#291D18]">
                              <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                              <span>{review.rating}</span>
                            </div>
                          </div>

                          <div className="flex items-start gap-2.5">
                            <Quote
                              className={`w-5 h-5 shrink-0 mt-0.5 ${
                                isTarapith ? 'text-[#7A121D]/45' : 'text-[#15803D]/45'
                              }`}
                            />
                            <p className="text-xs sm:text-sm text-[#291D18] leading-relaxed italic">
                              &ldquo;{review.quote}&rdquo;
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-[#291D18] inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                            {review.guestName}
                          </span>
                          <span className="text-[11px] text-[#5C4B45]">{review.source}</span>
                        </div>
                      </article>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

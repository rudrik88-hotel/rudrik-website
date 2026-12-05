import { useState } from 'react';
import { MapPin, Compass, Train } from 'lucide-react';
import { LOCAL_GUIDES } from '../data/properties';

export default function LocalGuides() {
  const [activeTab, setActiveTab] = useState('tarapith');
  const activeGuide = LOCAL_GUIDES[activeTab];

  return (
    <section id="guides" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B45309] mb-1.5">
              Neighborhood &amp; Sightseeing
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight">
              Local Travel Guides
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] mt-1">
              {activeGuide.subtitle}
            </p>
          </div>

          {/* Interactive Tabs */}
          <div
            className="inline-flex p-1 rounded-xl bg-white border border-[#E7E5E4] self-start"
            role="tablist"
            aria-label="Local travel guides"
          >
            {Object.values(LOCAL_GUIDES).map((guide) => {
              const isActive = activeTab === guide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(guide.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#B45309] text-white shadow-xs'
                      : 'text-[#57534E] hover:text-[#1F2937]'
                  }`}
                >
                  {guide.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Landmark Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeGuide.landmarks.map((landmark) => (
            <article
              key={landmark.name}
              className="bg-white rounded-2xl border border-[#E7E5E4] p-6 shadow-xs flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#E7E5E4] flex items-center justify-center text-[#B45309]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FAF8F5] border border-[#E7E5E4] text-[#1B3B2B]">
                    <Compass className="w-3 h-3 text-[#B45309]" />
                    {landmark.distance}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#1F2937] mb-2">{landmark.name}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{landmark.tip}</p>
              </div>
            </article>
          ))}
        </div>

        {activeGuide.railNote && (
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E5E4] text-xs sm:text-sm text-[#57534E]">
            <Train className="w-4 h-4 text-[#1B3B2B] shrink-0" />
            <span>{activeGuide.railNote}</span>
          </div>
        )}
      </div>
    </section>
  );
}

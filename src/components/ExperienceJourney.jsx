import { useState } from 'react';
import { Sun, Sunset, Moon, ArrowRight, Compass, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const EXPERIENCES = {
  tarapith: {
    id: 'tarapith',
    title: 'Sacred Dawn in Tarapith',
    tagline: 'Pilgrimage without hurry, comfort for every generation',
    image: '/images/tarapith-temple.jpg',
    secondaryImage: '/images/hotel-rudrik-twilight.jpg',
    ctaLabel: 'Explore Tarapith Experience',
    timeline: [
      {
        time: '05:30 AM',
        icon: Sun,
        title: '5-Minute Walk to Maa Tara Temple',
        desc: 'Step out at dawn to Mundamali Tala (~210 m) and Maa Tara Temple (~550 m) without worrying about temple-lane traffic or parking.',
      },
      {
        time: '09:00 AM',
        icon: Sparkles,
        title: 'Warm Breakfast & Elevator Comfort',
        desc: 'Return to Hotel Rudrik for fresh breakfast in our on-site dine-in area, with effortless lift access for elderly parents.',
      },
      {
        time: '07:30 PM',
        icon: Moon,
        title: 'Sandhya Aarti & Cool AC Rest',
        desc: 'Unwind after evening darshan with prompt room service inside your interconnected Family Suite or Deluxe Room.',
      },
    ],
  },
  purulia: {
    id: 'purulia',
    title: 'Hilltop Calm in Ajodhya Hills',
    tagline: 'Misty mornings, forest trails & starlit bonfire evenings',
    image: '/images/purulia-mayur-pahar.jpg',
    secondaryImage: '/images/purulia-dining-bonfire.jpg',
    ctaLabel: 'Explore Purulia Retreat',
    timeline: [
      {
        time: '06:30 AM',
        icon: Sun,
        title: 'Misty Tea on Your Cottage Veranda',
        desc: 'Wake up to birdsong in a quiet, noise-free hilltop setting surrounded by sal greenery.',
      },
      {
        time: '10:30 AM',
        icon: Sunset,
        title: 'Waterfalls & Mayur Pahar Circuit',
        desc: 'Explore Chalchalia Waterfall (~2.33 km), Mayur Pahar (~5.56 km), and Marvel Lake (~6.19 km) at your own unhurried pace.',
      },
      {
        time: '08:00 PM',
        icon: Moon,
        title: 'Bonfire & Homestyle Bengali Dinner',
        desc: 'Gather around warm lantern light for freshly cooked homestyle meals under the clear Purulia night sky.',
      },
    ],
  },
};

export default function ExperienceJourney({ onOpenDestination }) {
  const [activeMood, setActiveMood] = useState('tarapith');
  const current = EXPERIENCES[activeMood];

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F2E6D8] via-[#EAD9C8]/75 to-[#F2E6D8] relative overflow-hidden">
      {/* Subtle Heritage Mandala Watermark */}
      <svg
        viewBox="0 0 200 200"
        className="absolute -left-20 top-10 w-72 h-72 text-[#7A121D]/[0.035] pointer-events-none"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M100 16C90 42 84 62 84 82C84 94 91 102 100 102C109 102 116 94 116 82C116 62 110 42 100 16Z" />
        <path d="M100 184C90 158 84 138 84 118C84 106 91 98 100 98C109 98 116 106 116 118C116 138 110 158 100 184Z" />
        <path d="M16 100C42 90 62 84 82 84C94 84 102 91 102 100C102 109 94 116 82 116C62 116 42 110 16 100Z" />
        <path d="M184 100C158 90 138 84 118 84C106 84 98 91 98 100C98 109 106 116 118 116C138 116 158 110 184 100Z" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header + Mood Switcher */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7EAE0] border border-[#E8D9CE] text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-2.5">
                <Compass className="w-3.5 h-3.5" />
                The Rudrik Experience
              </div>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18] leading-tight">
                More Than a Room &mdash;{' '}
                <span className="text-[#7A121D]">A Journey</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5 max-w-xl">
                Discover how a day unfolds at our two properties—from sacred dawn darshan in
                Tarapith to misty hilltop bonfires in Purulia.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-full bg-white border border-[#E8D9CE] shadow-xs self-start">
              <button
                type="button"
                onClick={() => setActiveMood('tarapith')}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeMood === 'tarapith'
                    ? 'bg-[#7A121D] text-white shadow-xs'
                    : 'text-[#5C4B45] hover:text-[#291D18]'
                }`}
              >
                Tarapith Pilgrimage
              </button>
              <button
                type="button"
                onClick={() => setActiveMood('purulia')}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeMood === 'purulia'
                    ? 'bg-[#1B3B2B] text-white shadow-xs'
                    : 'text-[#5C4B45] hover:text-[#291D18]'
                }`}
              >
                Purulia Retreat
              </button>
            </div>
          </div>
        </Reveal>

        {/* Editorial Split: Arched Dual-Image Showcase + 24-Hour Itinerary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Arched Editorial Photo Composition */}
          <Reveal variant="left" className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none pt-2 pb-6 px-2">
              {/* Primary Arched Frame */}
              <div className="relative h-72 sm:h-88 w-4/5 rounded-t-[140px] rounded-b-2xl overflow-hidden border-4 border-white shadow-xl bg-stone-200">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </div>

              {/* Overlapping Secondary Frame */}
              <div className="absolute right-2 bottom-0 w-44 sm:w-52 h-32 sm:h-40 rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-stone-200">
                <img
                  src={current.secondaryImage}
                  alt={current.tagline}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Curated Day Timeline */}
          <Reveal variant="right" delay={80} className="lg:col-span-7">
            <div className="bg-[#FCF7F1] rounded-3xl border border-[#DFCBB9] p-5 sm:p-8 shadow-sm">
              <p
                className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                  activeMood === 'tarapith' ? 'text-[#7A121D]' : 'text-[#1B3B2B]'
                }`}
              >
                A Day With Us
              </p>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18]">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-1 mb-6">
                {current.tagline}
              </p>

              <div className="space-y-5 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-[#E8D9CE]">
                {current.timeline.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.time} className="relative pl-12">
                      <div
                        className={`absolute left-0 top-0.5 w-10 h-10 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-white ${
                          activeMood === 'tarapith' ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                        {step.time}
                      </span>
                      <h4 className="font-serif-display text-base sm:text-lg font-bold text-[#291D18] mt-0.5">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#5C4B45] leading-relaxed mt-1">
                        {step.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 pt-5 border-t border-[#E8D9CE] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDestination(activeMood)}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer ${
                    activeMood === 'tarapith'
                      ? 'bg-[#7A121D] hover:bg-[#5E0B14]'
                      : 'bg-[#1B3B2B] hover:bg-[#132a1e]'
                  }`}
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

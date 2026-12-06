import {
  UtensilsCrossed,
  Building2,
  Wind,
  BellRing,
  Trees,
  Laptop,
} from 'lucide-react';
import Reveal from './Reveal';

const AMENITIES = [
  {
    icon: UtensilsCrossed,
    title: 'On-Site Dining & Homestyle Meals',
    location: 'Tarapith & Purulia',
    description:
      'Clean dine-in restaurant and room service in Tarapith; freshly cooked homestyle Bengali meals served at our Purulia hilltop camp.',
  },
  {
    icon: Building2,
    title: 'Senior-Friendly Elevator Access',
    location: 'Hotel Rudrik, Tarapith',
    description:
      'Dedicated lift access and interconnected Family Suites ensure effortless movement for elderly parents and multi-generation groups.',
  },
  {
    icon: Wind,
    title: 'Air-Conditioned & Inspected Rooms',
    location: 'Pre-Check-In Verified',
    description:
      'Every room is checked before arrival for AC cooling, hot water geysers, and crisp fresh linens.',
  },
  {
    icon: BellRing,
    title: 'Attentive Room Service',
    location: 'Direct Property Desk',
    description:
      'Prompt tea, meals, and travel assistance coordinated directly with our on-site reception team.',
  },
  {
    icon: Trees,
    title: 'Quiet, Noise-Free Hilltop Zone',
    location: 'Rudrik Nature Camp, Purulia',
    description:
      'Decorated eco-cottages nestled amidst greenery on Ajodhya Hill—far from town traffic and crowds.',
  },
  {
    icon: Laptop,
    title: 'Private Work Area in Executive Suites',
    location: 'Hotel Rudrik, Tarapith',
    description:
      'Dedicated desk space and upgraded suite amenities for guests combining pilgrimage with remote work.',
  },
];

export default function AmenitiesDining() {
  return (
    <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#6E0F18] via-[#7A121D] to-[#4E0810] text-white">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 sm:w-20 bg-[#FDE68A]/40" />
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-white">
                Amenities &amp; Dining
              </h2>
              <span className="h-px w-10 sm:w-20 bg-[#FDE68A]/40" />
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-2">
              Essential comforts crafted for peaceful pilgrimages and unhurried hill retreats
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
          {AMENITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 70}>
                <div className="h-full bg-white/8 backdrop-blur-xs rounded-2xl border border-white/15 p-3 sm:p-6 hover:bg-white/14 transition-all duration-300 flex flex-col sm:flex-row gap-2.5 sm:gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl bg-[#FDE68A]/15 border border-[#FDE68A]/35 text-[#FDE68A] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#FDE68A] mb-1">
                      {item.location}
                    </span>
                    <h3 className="font-serif-display text-base font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed mt-1.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

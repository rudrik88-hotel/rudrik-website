import { ShieldCheck, Accessibility, Utensils, PhoneCall } from 'lucide-react';
import { RUDRIK_STANDARD_ITEMS } from '../data/properties';

const ICON_MAP = {
  ShieldCheck,
  Accessibility,
  Utensils,
  PhoneCall,
};

export default function RudrikStandard() {
  return (
    <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-[#1B3B2B] text-[#FAF8F5]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-2">
            Our Service Promise
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            The Rudrik Standard
          </h2>
          <p className="text-sm sm:text-base text-stone-300 mt-2 leading-relaxed">
            Whether you are traveling with elderly parents for darshan or escaping to the hills,
            we focus on the fundamentals that make every stay dependable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RUDRIK_STANDARD_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.iconName] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#D97706]/20 border border-[#D97706]/40 text-[#FDE68A] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-stone-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

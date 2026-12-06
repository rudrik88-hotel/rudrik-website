import { Clock, Coffee, MapPin, PhoneCall } from 'lucide-react';
import Reveal from './Reveal';

const HIGHLIGHTS = [
  {
    icon: Clock,
    badgeBg: 'from-[#F59E0B] to-[#D97706]',
    eyebrow: 'Hotel Rudrik • Tarapith',
    title: '12 PM In / 11 AM Out',
    sub: 'Lift, AC & 9 Room Categories',
  },
  {
    icon: Coffee,
    badgeBg: 'from-[#10B981] to-[#15803D]',
    eyebrow: 'Nature Camp • Purulia',
    title: '10 AM In / 9 AM Out',
    sub: 'Complimentary Breakfast Included',
  },
  {
    icon: MapPin,
    badgeBg: 'from-[#FB7185] to-[#E11D48]',
    eyebrow: 'Prime Locations',
    title: 'Temple & Hilltop Stays',
    sub: '400m to Maa Tara • Ajodhya Hills',
  },
  {
    icon: PhoneCall,
    badgeBg: 'from-[#38BDF8] to-[#0284C7]',
    eyebrow: 'Direct Booking Desk',
    title: '+91 70448 33302',
    sub: '0% OTA Fee • Instant WhatsApp',
    href: 'tel:+917044833302',
  },
];

export default function StatsStrip() {
  return (
    <section className="py-5 sm:py-7 px-4 sm:px-6 lg:px-8">
      <Reveal variant="scale">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#4A0810] via-[#7A121D] to-[#1B3B2B] p-3.5 sm:p-5 shadow-xl border border-[#FDE68A]/30">
            {/* Subtle Warm Glow Accent */}
            <div
              className="pointer-events-none absolute -top-16 left-1/3 w-64 h-40 rounded-full bg-[#FDE68A]/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                const CardTag = item.href ? 'a' : 'div';
                return (
                  <CardTag
                    key={item.title}
                    {...(item.href ? { href: item.href } : {})}
                    className="group rounded-2xl bg-white/10 hover:bg-white/16 backdrop-blur-md border border-white/15 px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center gap-3 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <div
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${item.badgeBg} flex items-center justify-center text-white shadow-md shrink-0 group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A] truncate">
                        {item.eyebrow}
                      </p>
                      <p className="font-serif-display text-sm sm:text-base font-bold text-white leading-tight truncate mt-0.5">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-white/80 truncate mt-0.5">
                        {item.sub}
                      </p>
                    </div>
                  </CardTag>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

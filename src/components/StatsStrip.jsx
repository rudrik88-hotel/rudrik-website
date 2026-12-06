import {
  BadgePercent,
  Coffee,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';

const MARQUEE_ITEMS = [
  {
    icon: Star,
    iconColor: 'text-[#FDE68A] fill-[#FDE68A]',
    text: '4.4★ Tarapith & 4.6★ Purulia Rated',
  },
  {
    icon: BadgePercent,
    iconColor: 'text-[#FDBA74]',
    text: '0% OTA Commission • Direct Best Rate',
  },
  {
    icon: MapPin,
    iconColor: 'text-[#FDA4AF]',
    text: '400m to Maa Tara Temple • Lift & AC Suites',
  },
  {
    icon: Coffee,
    iconColor: 'text-[#86EFAC]',
    text: 'Ajodhya Hilltop Cottages • Free Breakfast',
  },
  {
    icon: MessageCircle,
    iconColor: 'text-[#7DD3FC]',
    text: 'Instant WhatsApp Booking • +91 70448 33302',
  },
  {
    icon: ShieldCheck,
    iconColor: 'text-[#FDE68A]',
    text: 'Sanitized Family & Group Stays',
  },
];

function MarqueeTrack() {
  return (
    <div className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
      {MARQUEE_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.text}
            className="inline-flex items-center gap-2 whitespace-nowrap text-xs sm:text-sm font-semibold text-white"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 border border-white/20 shrink-0">
              <Icon className={`w-3.5 h-3.5 ${item.iconColor}`} />
            </span>
            <span>{item.text}</span>
            <Sparkles className="w-3 h-3 text-[#FDE68A]/70 ml-2 sm:ml-3 shrink-0" />
          </div>
        );
      })}
    </div>
  );
}

export default function StatsStrip() {
  return (
    <section
      aria-label="Hotel Rudrik & Rudrik Nature Camp Highlights"
      className="relative overflow-hidden bg-gradient-to-r from-[#5E0B14] via-[#9A3412] to-[#1B3B2B] border-y border-[#FDE68A]/35 py-2.5 sm:py-3 shadow-md"
    >
      {/* Edge fade masks for smooth seamless scroll */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#5E0B14] to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#1B3B2B] to-transparent z-10"
        aria-hidden="true"
      />

      <div className="animate-marquee">
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </section>
  );
}

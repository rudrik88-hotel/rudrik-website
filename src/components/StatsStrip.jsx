import Reveal from './Reveal';

const STATS = [
  {
    value: '2',
    label: 'Signature Destinations',
    sub: 'Tarapith & Purulia',
    cardClass: 'bg-gradient-to-br from-[#FFF5F5] to-[#FDE8E8] border-[#7A121D]/25',
    valueClass: 'text-[#7A121D]',
  },
  {
    value: '~550m',
    label: 'Maa Tara Temple Walk',
    sub: '5–6 min from Hotel Rudrik',
    cardClass: 'bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border-[#D97706]/30',
    valueClass: 'text-[#B45309]',
  },
  {
    value: '4.4★ & 4.6★',
    label: 'Verified Google Ratings',
    sub: '70+ Guest Reviews',
    cardClass: 'bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] border-[#15803D]/25',
    valueClass: 'text-[#15803D]',
  },
  {
    value: '0%',
    label: 'OTA Commission',
    sub: 'Direct WhatsApp Desk',
    cardClass: 'bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1] border-[#0F766E]/25',
    valueClass: 'text-[#0F766E]',
  },
];

export default function StatsStrip() {
  return (
    <section className="py-6 sm:py-9 px-4 sm:px-6 lg:px-8">
      <Reveal variant="scale">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className={`text-center rounded-2xl p-4 sm:p-5 border shadow-xs hover:shadow-md transition-shadow flex flex-col items-center justify-center ${stat.cardClass}`}
              >
                <span
                  className={`font-serif-display text-2xl sm:text-3xl font-bold tracking-tight whitespace-nowrap ${stat.valueClass}`}
                >
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#291D18] mt-1 leading-tight">
                  {stat.label}
                </span>
                <span className="text-[11px] text-[#5C4B45] mt-0.5 leading-tight">
                  {stat.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

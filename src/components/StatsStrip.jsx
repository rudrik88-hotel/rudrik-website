import Reveal from './Reveal';

const STATS = [
  {
    value: '2',
    label: 'Signature Destinations',
    sub: 'Tarapith & Purulia',
  },
  {
    value: '~550m',
    label: 'Maa Tara Temple Walk',
    sub: '5–6 min from Hotel Rudrik',
  },
  {
    value: '4.4★ & 4.6★',
    label: 'Verified Google Ratings',
    sub: '70+ Guest Reviews',
  },
  {
    value: '0%',
    label: 'OTA Commission',
    sub: 'Direct WhatsApp Desk',
  },
];

export default function StatsStrip() {
  return (
    <section className="py-5 sm:py-8 px-4 sm:px-6 lg:px-8">
      <Reveal variant="scale">
        <div className="max-w-6xl mx-auto sm:bg-white/90 sm:backdrop-blur-xs sm:rounded-2xl sm:border sm:border-[#E8D9CE] sm:shadow-xs sm:px-8 sm:py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:divide-x divide-[#E8D9CE]">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="text-center bg-white sm:bg-transparent rounded-xl sm:rounded-none p-3 sm:p-0 sm:px-2 border sm:border-0 border-[#E8D9CE] shadow-2xs sm:shadow-none flex flex-col items-center justify-center"
              >
                <span className="font-serif-display text-xl sm:text-3xl font-bold text-[#7A121D] tracking-tight whitespace-nowrap">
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

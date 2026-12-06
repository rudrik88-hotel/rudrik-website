import {
  QrCode,
  UtensilsCrossed,
  Smartphone,
  ChevronRight,
  Coffee,
  ShoppingBag,
  BookOpen,
  ChefHat,
  BedDouble,
  Sparkles,
  Bell,
  Settings,
  Zap,
  ShieldCheck,
  Gem,
  ArrowRight,
  DoorOpen,
  ScanLine,
} from 'lucide-react';
import Reveal from './Reveal';
import { PROPERTIES } from '../data/properties';

const PROCESS_STEPS = [
  {
    num: '1',
    icon: ScanLine,
    title: 'Scan QR',
    sub: 'Locate the QR code',
  },
  {
    num: '2',
    icon: Bell,
    title: 'Pick Service',
    sub: 'Food or Care',
  },
  {
    num: '3',
    icon: DoorOpen,
    title: 'Delivered',
    sub: 'To your door',
  },
];

const FOOD_TILES = [
  { icon: BookOpen, label: 'Live Menu' },
  { icon: ChefHat, label: 'Hot Meals' },
  { icon: Coffee, label: 'Tea & Snacks' },
  { icon: ShoppingBag, label: 'Pay at Checkout' },
];

const HOUSEKEEPING_TILES = [
  { icon: Sparkles, label: 'Room Cleaning' },
  { icon: BedDouble, label: 'Towels & Linen' },
  { icon: Bell, label: 'Amenities' },
  { icon: Settings, label: 'Other Services' },
];

const BOTTOM_BADGES = [
  { icon: Zap, label: 'Quick & Easy' },
  { icon: ShieldCheck, label: 'Safe & Secure' },
  { icon: Gem, label: 'Premium Experience' },
];

export default function AmenitiesDining() {
  const openWhatsAppService = (serviceType) => {
    const msg =
      serviceType === 'dining'
        ? 'Namaste Rudrik Stays Desk, I would like to view the In-Room QR Food Menu / order dining.'
        : 'Namaste Rudrik Stays Desk, I would like to request In-Room Housekeeping / Room Care.';
    window.open(
      `https://wa.me/${PROPERTIES.tarapith.phoneRaw}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section className="relative overflow-hidden py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#4D0711] via-[#3A050C] to-[#1A0306] text-white">
      {/* Subtle Ambient Gold Glow & Lotus Watermarks */}
      <div
        className="pointer-events-none absolute -top-28 left-1/4 w-96 h-96 rounded-full bg-[#F59E0B]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-[#10B981]/12 blur-3xl"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 120 80"
        className="pointer-events-none absolute bottom-3 left-3 w-24 h-16 text-[#FDE68A]/[0.08]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <path d="M60 12C50 26 44 40 44 54C44 63 51 70 60 70C69 70 76 63 76 54C76 40 70 26 60 12Z" />
        <path d="M40 58C24 50 12 38 8 24C22 26 34 36 41 50" />
        <path d="M80 58C96 50 108 38 112 24C98 26 86 36 79 50" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Centered Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-black/25 border border-[#FDE68A]/40 text-[#FDE68A] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              &mdash; Smart Stay &bull; Smart Service &mdash;
            </span>
            <h2 className="font-serif-display text-2xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight">
              Scan &amp; Order From{' '}
              <span className="text-[#FDE68A]">Your Room</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-2">
              Enjoy delicious food and premium services, anytime, with just a QR scan.
            </p>
            <div className="mt-3 flex items-center justify-center gap-3 text-[#FDE68A]/70">
              <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#FDE68A]/50" />
              <QrCode className="w-4 h-4 text-[#FDE68A]" />
              <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#FDE68A]/50" />
            </div>
          </div>
        </Reveal>

        {/* Main 2-Column Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* LEFT: Glowing Gold-Framed QR Scan Photo */}
          <Reveal variant="left" className="lg:col-span-5 flex">
            <div className="relative w-full rounded-3xl overflow-hidden border-2 border-[#FDE68A]/75 shadow-[0_0_32px_rgba(251,191,36,0.28)] bg-[#291D18] min-h-[250px] sm:min-h-[340px] lg:min-h-full group">
              <img
                src="/images/qr-room-service.jpg?v=2"
                alt="Guest scanning bedside QR standee for food ordering and housekeeping"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />

              {/* Top-Left Pill */}
              <div className="animate-float-slow absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B0509]/90 backdrop-blur-md border border-[#FDE68A]/50 text-[#FDE68A] text-[11px] font-bold shadow-lg">
                <Smartphone className="w-3.5 h-3.5" />
                <span>No App Needed</span>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: 3 Step Cards + 2 Rich Service Cards */}
          <Reveal variant="right" className="lg:col-span-7">
            <div className="space-y-4 sm:space-y-5">
              {/* Top Row: 3 Connected Step Cards */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2.5">
                {PROCESS_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.num} className="relative flex items-center">
                      <div className="relative w-full rounded-2xl bg-gradient-to-b from-[#5E0B14]/90 to-[#38060B]/95 border border-[#FDE68A]/30 px-2.5 pt-5 pb-3.5 sm:px-4 sm:pt-6 sm:pb-4 text-center shadow-lg">
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-[#FDE68A] to-[#D97706] text-[#3D070D] text-xs font-extrabold flex items-center justify-center shadow-md ring-2 ring-[#3A050C]">
                          {step.num}
                        </span>
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#FDE68A] mx-auto mb-1.5" />
                        <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                          {step.title}
                        </p>
                        <p className="text-[10px] sm:text-[11px] text-white/65 mt-0.5 leading-tight">
                          {step.sub}
                        </p>
                      </div>

                      {idx < PROCESS_STEPS.length - 1 && (
                        <ChevronRight className="hidden sm:block w-4 h-4 text-[#FDE68A]/70 -mr-2.5 ml-0.5 shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Row: 2 Rich Service Cards (Crimson Dining + Forest Housekeeping) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Card 1: QR Food Ordering */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#6B0E1A] via-[#510912] to-[#3B170A] border border-[#FDE68A]/45 p-4 sm:p-5 shadow-xl flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <UtensilsCrossed className="w-4 h-4 text-[#FDE68A] shrink-0" />
                        <h3 className="font-serif-display text-base sm:text-lg font-bold text-white truncate">
                          QR Food Ordering
                        </h3>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#FDE68A] text-[#3D070D] text-[9px] font-extrabold uppercase tracking-wider shrink-0">
                        Dining
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed">
                      Order your favourite meals from the comfort of your room.
                    </p>

                    <div className="mt-3.5 grid grid-cols-4 gap-1.5">
                      {FOOD_TILES.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className="rounded-xl bg-white/10 border border-[#FDE68A]/20 px-1 py-2.5 flex flex-col items-center text-center gap-1.5"
                          >
                            <Icon className="w-4 h-4 text-[#FDE68A]" />
                            <span className="text-[9px] sm:text-[10px] font-semibold text-white/90 leading-tight">
                              {item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[10px] font-semibold text-[#FDE68A]/85">
                      Fresh &bull; In-Room
                    </span>
                    <button
                      type="button"
                      onClick={() => openWhatsAppService('dining')}
                      className="btn-sheen inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#F59E0B] hover:from-[#FEF3C7] hover:to-[#D97706] text-[#3D070D] text-xs font-extrabold shadow-md cursor-pointer whitespace-nowrap"
                    >
                      <span>Order Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Card 2: QR Housekeeping */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F3D2E] via-[#0B2D22] to-[#081F18] border border-[#86EFAC]/45 p-4 sm:p-5 shadow-xl flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <BedDouble className="w-4 h-4 text-[#86EFAC] shrink-0" />
                        <h3 className="font-serif-display text-base sm:text-lg font-bold text-white truncate">
                          QR Housekeeping
                        </h3>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#34D399] text-[#052E16] text-[9px] font-extrabold uppercase tracking-wider shrink-0">
                        Room Care
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed">
                      Request housekeeping and more, with ease.
                    </p>

                    <div className="mt-3.5 grid grid-cols-4 gap-1.5">
                      {HOUSEKEEPING_TILES.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className="rounded-xl bg-white/10 border border-[#86EFAC]/20 px-1 py-2.5 flex flex-col items-center text-center gap-1.5"
                          >
                            <Icon className="w-4 h-4 text-[#86EFAC]" />
                            <span className="text-[9px] sm:text-[10px] font-semibold text-white/90 leading-tight">
                              {item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[10px] font-semibold text-[#86EFAC]/85">
                      24&times;7 Room Care
                    </span>
                    <button
                      type="button"
                      onClick={() => openWhatsAppService('housekeeping')}
                      className="btn-sheen inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#86EFAC] to-[#34D399] hover:from-[#BBF7D0] hover:to-[#10B981] text-[#052E16] text-xs font-extrabold shadow-md cursor-pointer whitespace-nowrap"
                    >
                      <span>Request Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom 3-Pillar Trust Bar */}
        <div className="mt-7 sm:mt-8 pt-5 border-t border-[#FDE68A]/20 grid grid-cols-3 gap-2 sm:gap-6 max-w-3xl mx-auto text-center">
          {BOTTOM_BADGES.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-semibold text-white/90 ${
                  idx > 0 ? 'border-l border-[#FDE68A]/20 pl-2 sm:pl-6' : ''
                }`}
              >
                <Icon className="w-4 h-4 text-[#FDE68A] shrink-0" />
                <span>{badge.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

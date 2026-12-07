import {
  BedDouble,
  MessageCircle,
  Phone,
  MapPin,
  ArrowRight,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { RudrikLogo } from './Header';

export default function Footer({ onChatWhatsAppClick, onOpenAdmin }) {
  return (
    <div className="mt-8">
      {/* Pre-Footer Maroon CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mb-6">
        <div className="bg-[#7A121D] text-white rounded-2xl shadow-xl px-6 py-5 sm:px-8 sm:py-6 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0 hidden sm:flex">
              <BedDouble className="w-6 h-6 text-[#FDE68A]" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl sm:text-2xl font-bold leading-snug">
                Ready for Your Next Getaway?
              </h2>
              <p className="text-xs sm:text-sm text-white/85 mt-0.5">
                Book now and experience the perfect blend of spirituality and nature.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onChatWhatsAppClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#7A121D] hover:bg-[#FDF8F3] text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-white/95 text-center">
              <Phone className="w-4 h-4 text-[#FDE68A] shrink-0" />
              <span>Call Us:</span>
              <a href={PROPERTIES.tarapith.telHref} className="hover:underline font-semibold whitespace-nowrap">
                {PROPERTIES.tarapith.phoneDisplay}
              </a>
              <span className="text-white/60">/</span>
              <a href={PROPERTIES.purulia.telHref} className="hover:underline font-semibold whitespace-nowrap">
                {PROPERTIES.purulia.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Deep Maroon Footer */}
      <footer className="relative bg-gradient-to-b from-[#5E0B14] to-[#3B060B] text-white/90 pt-16 pb-24 md:pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle Mountain Silhouette */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-28 text-black/20 pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0,128L96,96L192,118L310,64L420,112L540,74L680,120L800,58L940,108L1080,68L1210,115L1340,80L1440,104L1440,160L0,160Z" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            {/* Column 1: Logo */}
            <div className="lg:col-span-3 space-y-3">
              <RudrikLogo light />
            </div>

            {/* Column 2: Tarapith */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-serif-display text-base font-bold text-white">
                Hotel Rudrik &ndash; Tarapith
              </h3>
              <p className="flex items-start gap-2 text-xs sm:text-sm text-white/80 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0 mt-0.5" />
                <span>{PROPERTIES.tarapith.address}</span>
              </p>
              <p>
                <a
                  href={PROPERTIES.tarapith.telHref}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#FDE68A] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FDE68A]" />
                  {PROPERTIES.tarapith.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={PROPERTIES.tarapith.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-white/85 hover:text-white transition-colors"
                >
                  View on Google Maps
                  <ArrowRight className="w-3 h-3" />
                </a>
              </p>
            </div>

            {/* Column 3: Purulia */}
            <div className="lg:col-span-3 space-y-2.5">
              <h3 className="font-serif-display text-base font-bold text-white">
                Rudrik Nature Camp &ndash; Purulia
              </h3>
              <p className="flex items-start gap-2 text-xs sm:text-sm text-white/80 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0 mt-0.5" />
                <span>{PROPERTIES.purulia.address}</span>
              </p>
              <p>
                <a
                  href={PROPERTIES.purulia.telHref}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#FDE68A] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FDE68A]" />
                  {PROPERTIES.purulia.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={PROPERTIES.purulia.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-white/85 hover:text-white transition-colors"
                >
                  View on Google Maps
                  <ArrowRight className="w-3 h-3" />
                </a>
              </p>
            </div>

            {/* Column 4: Quick Links & Social */}
            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-row gap-8 justify-between">
              <div className="space-y-2">
                <h3 className="font-serif-display text-base font-bold text-white">
                  Quick Links
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-white/80">
                  <li>
                    <a href="#properties" className="hover:text-white transition-colors">
                      Properties
                    </a>
                  </li>
                  <li>
                    <a href="#rooms" className="hover:text-white transition-colors">
                      Rooms &amp; Cottages
                    </a>
                  </li>
                  <li>
                    <a href="#guides" className="hover:text-white transition-colors">
                      Local Guides
                    </a>
                  </li>
                  <li>
                    <a href="#reviews" className="hover:text-white transition-colors">
                      Guest Reviews
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-serif-display text-base font-bold text-white">
                  Follow Us
                </h3>
                <div className="flex items-center gap-2.5">
                  <a
                    href="#properties"
                    aria-label="Facebook"
                    className="w-8 h-8 rounded-full bg-white text-[#7A121D] flex items-center justify-center hover:bg-[#FDE68A] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="#properties"
                    aria-label="Instagram"
                    className="w-8 h-8 rounded-full bg-white text-[#7A121D] flex items-center justify-center hover:bg-[#FDE68A] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="#properties"
                    aria-label="YouTube"
                    className="w-8 h-8 rounded-full bg-white text-[#7A121D] flex items-center justify-center hover:bg-[#FDE68A] transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 pb-4 border-b border-white/10 text-[11px] sm:text-xs text-white/75 leading-relaxed text-center">
            <strong className="text-[#FDE68A]">Popular Stays &amp; Searches:</strong>{' '}
            Hotel near Tarapith Maa Tara Temple &bull; Best Family Hotel in Tarapith with Lift &amp; AC Suites &bull;
            Purulia Hill Top Resort &amp; Cottages at Ajodhya Hills &bull; Complimentary Breakfast &bull; QR Room Dining &bull; Direct WhatsApp Hotel Booking
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
            <p>&copy; {new Date().getFullYear()} Rudrik Stays. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <span>Privacy Policy &nbsp;|&nbsp; Terms &amp; Conditions</span>
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-white/60 hover:text-[#FDE68A] underline cursor-pointer"
                >
                  Admin Portal
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

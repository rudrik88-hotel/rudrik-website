import { useState } from 'react';
import { ChevronDown, MessageCircle, Clock, Coffee, HelpCircle } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import Reveal from './Reveal';

const FAQS = [
  {
    category: 'Booking',
    propertyId: 'all',
    question: 'How does direct booking via WhatsApp work?',
    answer:
      'Use the booking form above to choose Tarapith or Purulia, your room/cottage type, dates, and guest count. Clicking "Preview & Book on WhatsApp" lets you send your formatted inquiry directly to our reception desk with 0% OTA commission.',
  },
  {
    category: 'Tarapith',
    propertyId: 'tarapith',
    question: 'What are the check-in and check-out times at Hotel Rudrik (Tarapith)?',
    answer:
      'Standard check-in at Hotel Rudrik, Tarapith is 12:00 PM and check-out is 11:00 AM. You can request early check-in or flexible timing directly on WhatsApp (+91 62913 20733).',
  },
  {
    category: 'Tarapith',
    propertyId: 'tarapith',
    question: 'How far is Hotel Rudrik from Maa Tara Temple and is there lift access?',
    answer:
      'Hotel Rudrik is on Mundamali Tala Rd—just ~210 m (2–3 min walk) from Mundamali Tala Temple and ~550 m (5–6 min walk) from Maa Tara Temple. The hotel also has a glass-fronted elevator/lift, room service, and an on-site dine-in area, making it ideal for senior citizens and families.',
  },
  {
    category: 'Purulia',
    propertyId: 'purulia',
    question: 'What are the check-in/out times and breakfast policy at Rudrik Nature Camp?',
    answer:
      'At Rudrik Nature Camp (Ajodhya Hill, Purulia), check-in is 10:00 AM and check-out is 9:00 AM. Complimentary breakfast is included with your stay, and homestyle meals are available on-site.',
  },
  {
    category: 'Purulia',
    propertyId: 'purulia',
    question: 'What room & cottage types are available in Purulia?',
    answer:
      'Rudrik Nature Camp offers 3 hilltop cottages (each with 2 spacious 500 sq. ft. rooms—bookable per room or as a full private cottage) plus a 12-room multi-story hilltop building (4 rooms per floor) overlooking Ajodhya Hills.',
  },
  {
    category: 'Tarapith',
    propertyId: 'tarapith',
    question: 'What room categories are available at Hotel Rudrik (Tarapith)?',
    answer:
      'We offer 9 categories across Standard (2 Bed Standard, 2 Bed Standard Single, 4 Bed Standard), Deluxe (2 Bed Deluxe, 4 Bed Deluxe), Super Deluxe (2 Bed, 3 Bed, 4 Bed Super Deluxe), and our signature Suite Room.',
  },
];

const FAQ_TABS = [
  { id: 'all', label: 'All Questions' },
  { id: 'tarapith', label: 'Tarapith' },
  { id: 'purulia', label: 'Purulia' },
];

export default function FaqSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const visibleFaqs =
    activeTab === 'all'
      ? FAQS
      : FAQS.filter((f) => f.propertyId === activeTab || f.propertyId === 'all');

  const tarapithWa = `https://wa.me/${PROPERTIES.tarapith.phoneRaw}?text=${encodeURIComponent(
    'Namaste Hotel Rudrik (Tarapith), I have a question before booking.'
  )}`;
  const puruliaWa = `https://wa.me/${PROPERTIES.purulia.phoneRaw}?text=${encodeURIComponent(
    'Namaste Rudrik Nature Camp (Purulia), I have a question before booking.'
  )}`;

  return (
    <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#EAD9C8] to-[#F2E6D8] border-t border-[#DFCBB9]">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B45309] mb-2">
              Guest Information &amp; Policies
            </p>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
              Frequently Asked <span className="text-[#7A121D]">Questions</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5">
              Everything you need to know about timings, rooms, amenities, and direct booking
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Concierge & Timings Help Card */}
          <Reveal variant="left" className="lg:col-span-4">
            <div className="bg-gradient-to-br from-[#5E0B14] via-[#4E0912] to-[#2B0509] text-white rounded-3xl p-6 shadow-xl border border-[#E5BD76]/30 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#E5BD76]/15 border border-[#E5BD76]/40 text-[#FDE68A] flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-display text-xl font-bold">
                    Quick Stay Guide
                  </h3>
                  <p className="text-xs text-white/75">Need instant help? Message us</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/15 text-xs">
                <div className="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1">
                  <p className="font-bold text-[#FDE68A]">Hotel Rudrik &bull; Tarapith</p>
                  <p className="flex items-center gap-1.5 text-white/90">
                    <Clock className="w-3.5 h-3.5 text-[#FDE68A]" />
                    Check-in: 12:00 PM &bull; Check-out: 11:00 AM
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#1B3B2B]/60 border border-emerald-200/20 space-y-1">
                  <p className="font-bold text-emerald-200">Rudrik Nature Camp &bull; Purulia</p>
                  <p className="flex items-center gap-1.5 text-white/90">
                    <Clock className="w-3.5 h-3.5 text-emerald-300" />
                    Check-in: 10:00 AM &bull; Check-out: 9:00 AM
                  </p>
                  <p className="flex items-center gap-1.5 text-[#FDE68A] font-semibold">
                    <Coffee className="w-3.5 h-3.5" />
                    Complimentary Breakfast Included
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <a
                  href={tarapithWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FDE68A] hover:bg-[#fcd34d] text-[#2B0509] text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask Tarapith Desk on WhatsApp</span>
                </a>
                <a
                  href={puruliaWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask Purulia Desk on WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Interactive Category Accordion */}
          <Reveal variant="right" delay={80} className="lg:col-span-8">
            <div className="space-y-4">
              {/* Filter Tabs */}
              <div className="inline-flex flex-wrap p-1 rounded-full bg-[#FCF7F1] border border-[#DFCBB9] shadow-2xs">
                {FAQ_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setOpenIndex(0);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#7A121D] text-white shadow-xs'
                        : 'text-[#5C4B45] hover:text-[#291D18]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Accordion Items */}
              <div className="space-y-3">
                {visibleFaqs.map((faq, idx) => {
                  const isOpen = openIndex === idx;
                  const isPurulia = faq.propertyId === 'purulia';
                  const badgeStyle = isPurulia
                    ? 'bg-[#1B3B2B] text-white'
                    : faq.propertyId === 'tarapith'
                    ? 'bg-[#7A121D] text-white'
                    : 'bg-[#B45309] text-white';

                  return (
                    <div
                      key={faq.question}
                      className={`rounded-2xl border overflow-hidden transition-all ${
                        isOpen
                          ? isPurulia
                            ? 'bg-gradient-to-r from-[#F2FBF5] to-[#FCF7F1] border-[#1B3B2B]/40 shadow-md'
                            : 'bg-gradient-to-r from-[#FFF6F5] to-[#FCF7F1] border-[#7A121D]/40 shadow-md'
                          : 'bg-[#FCF7F1] border-[#DFCBB9] hover:border-[#7A121D]/30 shadow-2xs'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider shrink-0 ${badgeStyle}`}
                          >
                            {faq.category}
                          </span>
                          <span
                            className={`font-serif-display text-sm sm:text-base font-bold leading-snug ${
                              isOpen ? 'text-[#7A121D]' : 'text-[#291D18]'
                            }`}
                          >
                            {faq.question}
                          </span>
                        </div>

                        <ChevronDown
                          className={`w-4 h-4 text-[#7A121D] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-sm text-[#5C4B45] leading-relaxed border-t border-[#DFCBB9]/60">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

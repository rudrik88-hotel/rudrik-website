import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import Reveal from './Reveal';

const FAQS = [
  {
    question: 'How does direct booking via WhatsApp work?',
    answer:
      'Use the booking bar above to choose your property, room or cottage type, check-in/check-out dates, and guest count. Clicking "Check Availability" previews your formatted inquiry so you can send it straight to the property desk (+91 70448 33302 for Tarapith or +91 79808 78436 for Purulia) with zero OTA commission.',
  },
  {
    question: 'How far is Hotel Rudrik from Maa Tara Temple in Tarapith?',
    answer:
      'Hotel Rudrik is located on Mundamali Tala Rd, Chandipur—just ~210 m (2–3 min walk) from Mundamali Tala Temple and ~550 m (5–6 min walk) from Maa Tara Temple.',
  },
  {
    question: 'Is Hotel Rudrik (Tarapith) suitable for elderly parents and families?',
    answer:
      'Yes. The hotel features an elevator/lift for easy floor access, interconnected Family Suites for multi-generation groups, room service, and an on-site dine-in area.',
  },
  {
    question: 'Are meals available at Rudrik Nature Camp in Purulia?',
    answer:
      'Yes, freshly prepared homestyle on-site meals are available at Rudrik Nature Camp so you can relax in the quiet hilltop surroundings without needing to drive out for dinner.',
  },
  {
    question: 'What are the nearby sightseeing spots around Rudrik Nature Camp?',
    answer:
      'Chalchalia Waterfall is ~2.33 km away, Mayur Pahar View Point is ~5.56 km away, and Marvel Lake (Ajodhya Hill) is ~6.19 km away. Purulia Railway Station is ~29.07 km from the camp.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F9F1E8]/60 border-t border-[#E8D9CE]/70">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E8D9CE] text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-2.5">
              <HelpCircle className="w-3.5 h-3.5" />
              Guest Information
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
              Quick answers before you plan your Tarapith or Purulia stay
            </p>
          </div>
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={faq.question} delay={idx * 50}>
                <div
                  className={`rounded-xl border overflow-hidden transition-colors ${
                    isOpen
                      ? 'bg-gradient-to-r from-[#FFF6F5] to-white border-[#7A121D]/35 shadow-sm'
                      : 'bg-white border-[#E8D9CE] shadow-2xs'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FDF8F3]/60 transition-colors cursor-pointer"
                  >
                    <span
                      className={`font-serif-display text-sm sm:text-base font-bold ${
                        isOpen ? 'text-[#7A121D]' : 'text-[#291D18]'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7A121D] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#5C4B45] leading-relaxed border-t border-[#E8D9CE]/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

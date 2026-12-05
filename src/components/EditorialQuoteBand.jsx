import Reveal from './Reveal';

export default function EditorialQuoteBand() {
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#42070D] via-[#6E0F18] to-[#1B3B2B] text-white relative overflow-hidden">
      {/* Subtle Decorative Filigree Border */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <Reveal variant="scale">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 sm:w-24 bg-[#FDE68A]/50" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#FDE68A]">
              Rudrik Hospitality
            </span>
            <span className="h-px w-12 sm:w-24 bg-[#FDE68A]/50" />
          </div>

          <blockquote className="font-serif-display italic text-xl sm:text-3xl font-medium leading-relaxed text-[#FCF7F1]">
            &ldquo;From early-morning temple bells in Tarapith to starlit silences in Ajodhya
            Hills &mdash; two sanctuaries united by one warm Bengali welcome.&rdquo;
          </blockquote>

          <p className="mt-4 text-xs sm:text-sm font-medium text-[#FDE68A]/90 tracking-wide">
            Direct Property Desks &bull; Zero Commission &bull; Family &amp; Senior Friendly
          </p>
        </Reveal>
      </div>
    </section>
  );
}

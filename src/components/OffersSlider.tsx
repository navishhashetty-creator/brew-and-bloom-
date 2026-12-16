import { useState } from 'react';
import { ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { OFFERS_SLIDES } from '../data/cafeContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function OffersSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? OFFERS_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === OFFERS_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const activeOffer = OFFERS_SLIDES[activeIndex];

  return (
    <section
      id="offers"
      ref={ref}
      className={`py-16 lg:py-20 border-t border-[#684735]/10 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#8A4356] mb-2">
              Community Perks &amp; Specials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B261B] text-balance">
              Discounts &amp; Café Offers
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous offer"
              className="w-10 h-10 rounded-lg border border-[#684735]/20 bg-[#FFF9F0] text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium text-[#684735] tabular-nums px-2">
              {activeIndex + 1} / {OFFERS_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next offer"
              className="w-10 h-10 rounded-lg border border-[#684735]/20 bg-[#FFF9F0] text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Featured Offer Banner with Smooth Cross-Fade Slide */}
        <div
          key={activeOffer.id}
          className="bg-[#FFF9F0] border border-[#684735]/15 rounded-3xl p-6 sm:p-10 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 animate-offer-slide"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-[#4A5F43] mb-2">
              <Tag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{activeOffer.badgeNote}</span>
              <span aria-hidden="true">·</span>
              <span>{activeOffer.eligibility}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B261B]">
              {activeOffer.title} —{' '}
              <span className="text-[#8A4356] tabular-nums">{activeOffer.highlight}</span>
            </h3>

            <p className="mt-3 text-sm sm:text-base text-[#543728] leading-relaxed">
              {activeOffer.summary}
            </p>
          </div>

          <a
            href="#contact"
            className="self-start lg:self-center px-6 py-3 rounded-lg bg-[#684735] text-[#FFF9F0] text-sm font-semibold hover:bg-[#4F3527] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            Inquire for Group / Event
          </a>
        </div>

        {/* Quick Offer Selector Strip */}
        <div
          role="tablist"
          aria-label="Select café offer"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          {OFFERS_SLIDES.map((offer, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={offer.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-4 rounded-2xl border transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#684735] text-[#FFF9F0] border-[#684735] -translate-y-0.5 shadow-sm'
                    : 'bg-[#FFF9F0]/75 text-[#3B261B] border-[#684735]/15 hover:bg-[#FFF9F0] hover:border-[#684735]/35 hover:-translate-y-0.5'
                }`}
              >
                <p
                  className={`text-xs font-medium tabular-nums ${
                    isSelected ? 'text-[#E9B8C5]' : 'text-[#8A4356]'
                  }`}
                >
                  {offer.highlight}
                </p>
                <p className="font-display text-base font-semibold mt-1">{offer.title}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

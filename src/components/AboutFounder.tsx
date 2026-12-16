import { FOUNDER_STORY } from '../data/cafeContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ImageWithFallback } from './ImageWithFallback';

export function AboutFounder() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-16 lg:py-24 border-t border-[#684735]/10 bg-[#FFF9F0]/60 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Actual Founder Photograph + Botanical Identity Frame */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#FFF1DE] border border-[#684735]/18 rounded-3xl p-7 sm:p-9 text-center overflow-hidden">
              {/* Gentle botanical corner leaf decoration */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 text-[#A8B5A2]/50 animate-floral-sway"
                fill="none"
              >
                <path
                  d="M18 102C42 74 70 46 108 18M45 78C36 58 42 40 58 32M72 52C88 54 100 64 104 80"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="58" cy="32" r="6" fill="#E9B8C5" fillOpacity="0.6" />
                <circle cx="104" cy="80" r="6" fill="#A8B5A2" fillOpacity="0.45" />
              </svg>

              {/* Framed Founder Photograph */}
              <div
                data-cursor="bloom"
                className="mx-auto w-56 sm:w-64 aspect-square rounded-2xl border-2 border-[#A8B5A2] bg-[#FFF9F0] overflow-hidden shadow-sm transition-transform duration-300 hover:scale-[1.015]"
              >
                <ImageWithFallback
                  src={FOUNDER_STORY.photo}
                  alt="Navishha Shetty — Founder of Brew & Bloom Café"
                  fallbackTitle={FOUNDER_STORY.name}
                  fallbackSubtitle={FOUNDER_STORY.role}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover object-top"
                />
              </div>

              {/* Botanical Coffee Cup Emblem & Identity Lockup */}
              <div className="mt-6 flex flex-col items-center">
                <div className="flex items-center gap-2 text-[#684735] mb-1">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 40"
                    className="w-8 h-7 animate-subtle-float"
                    fill="none"
                  >
                    <path
                      d="M10 16H34V24C34 30.6 28.6 36 22 36C15.4 36 10 30.6 10 24V16Z"
                      fill="#FFF9F0"
                      stroke="#684735"
                      strokeWidth="2"
                    />
                    <path
                      d="M34 19H37C39.2 19 41 20.8 41 23C41 25.2 39.2 27 37 27H34"
                      stroke="#684735"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22 15C22 10 24 7 27 4M22 11C18 9 16 7 16 4"
                      stroke="#4A5F43"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <circle cx="27" cy="4" r="2.5" fill="#E9B8C5" />
                  </svg>
                  <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#3B261B]">
                    {FOUNDER_STORY.name}
                  </p>
                </div>

                <p className="text-xs font-semibold text-[#4A5F43] tracking-wide">
                  {FOUNDER_STORY.role}
                </p>

                <p className="font-script text-2xl text-[#8A4356] mt-4">
                  &ldquo;Sip. Snack. Socialise.&rdquo;
                </p>
                <p className="text-xs text-[#684735] mt-1 max-w-xs">
                  Built on warmth, floral calm, and food everyone at the table can enjoy.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Story, Name Meaning, Vision & Mission */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B261B] text-balance">
                Meet the Founder
              </h2>
              <blockquote className="mt-4 text-base sm:text-lg text-[#3B261B] font-display italic leading-relaxed">
                &ldquo;{FOUNDER_STORY.quote}&rdquo;
              </blockquote>
              <p className="mt-3 text-sm text-[#543728] leading-relaxed">
                {FOUNDER_STORY.bio}
              </p>
            </div>

            {/* Meaning Behind the Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#684735]/12">
              {FOUNDER_STORY.nameMeaning.map((item) => (
                <div
                  key={item.word}
                  data-cursor="bloom"
                  className="p-5 rounded-2xl bg-[#FFF1DE]/75 border border-[#684735]/12 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF1DE]"
                >
                  <h3 className="font-display text-xl font-semibold text-[#3B261B] mb-1.5">
                    {item.word}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#543728] leading-relaxed">
                    {item.meaning}
                  </p>
                </div>
              ))}
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#684735]/12">
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#4A5F43] mb-1.5">
                  Our Vision
                </h3>
                <p className="text-sm text-[#543728] leading-relaxed">{FOUNDER_STORY.vision}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#8A4356] mb-1.5">
                  Our Mission
                </h3>
                <p className="text-sm text-[#543728] leading-relaxed">{FOUNDER_STORY.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

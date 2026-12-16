import { ArrowRight, Sparkles, Wifi, Gamepad2, Camera, CalendarHeart, Utensils } from 'lucide-react';
import { KEY_HIGHLIGHTS } from '../data/cafeContent';
import { HeroCafeTour } from './HeroCafeTour';

const HIGHLIGHT_ICONS = [
  Sparkles,
  Wifi,
  Gamepad2,
  Camera,
  CalendarHeart,
  Utensils,
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-10 lg:pt-12 lg:pb-14">
      {/* Gentle swaying botanical floral linework corner accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none hidden lg:block absolute -top-6 -left-8 w-56 h-56 text-[#A8B5A2]/50 animate-floral-sway"
        fill="none"
      >
        <path
          d="M20 180C55 120 85 75 165 30M55 130C35 100 40 65 72 48M92 98C124 98 152 114 166 144M128 60C115 35 126 16 148 12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="168" cy="28" r="10" fill="#E9B8C5" fillOpacity="0.5" />
        <circle cx="72" cy="48" r="8" fill="#E9B8C5" fillOpacity="0.45" />
        <circle cx="166" cy="144" r="9" fill="#A8B5A2" fillOpacity="0.4" />
      </svg>

      {/* Subtle drifting blossom petals */}
      <div aria-hidden="true" className="pointer-events-none hidden md:block">
        <span
          className="absolute top-14 left-[44%] w-3 h-2 rounded-full bg-[#E9B8C5]/70 animate-petal-drift"
          style={{ animationDelay: '0s' }}
        />
        <span
          className="absolute top-24 left-[49%] w-2.5 h-2 rounded-full bg-[#A8B5A2]/60 animate-petal-drift"
          style={{ animationDelay: '3.2s' }}
        />
        <span
          className="absolute top-10 right-[12%] w-3 h-2 rounded-full bg-[#E9B8C5]/65 animate-petal-drift"
          style={{ animationDelay: '5.5s' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Minimal, Airy Brand Proposition */}
          <div className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-6">
            <h1
              className="font-display font-semibold text-[#3B261B] leading-[1.08] tracking-tight text-balance animate-bloom-rise"
              style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.85rem)', animationDelay: '40ms' }}
            >
              Brew &amp; Bloom Café
            </h1>

            <div
              className="mt-3 mb-5 inline-flex self-start px-3.5 py-1 rounded-xl bg-[#E9B8C5]/35 animate-bloom-rise"
              style={{ animationDelay: '110ms' }}
            >
              <p className="font-script text-3xl sm:text-4xl text-[#684735]">
                Sip. Snack. Socialise.
              </p>
            </div>

            <p
              className="text-base sm:text-[17px] leading-relaxed text-[#543728] max-w-md animate-bloom-rise"
              style={{ animationDelay: '180ms' }}
            >
              A floral, Gen-Z friendly café for good brews, 178 inclusive Veg, Non-Veg, and Jain
              dishes, and slow afternoons.
            </p>

            <div
              className="mt-7 flex flex-wrap items-center gap-3.5 animate-bloom-rise"
              style={{ animationDelay: '240ms' }}
            >
              <a
                href="#menu"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#684735] text-[#FFF9F0] text-sm font-semibold hover:bg-[#4F3527] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>Explore Menu</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#684735]/30 text-[#3B261B] text-sm font-medium hover:bg-[#684735]/8 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                Our Story
              </a>
            </div>
          </div>

          {/* Right Column: Ambient Café Tour Video Reel */}
          <div
            className="lg:col-span-7 flex animate-bloom-rise"
            style={{ animationDelay: '140ms' }}
          >
            <HeroCafeTour />
          </div>
        </div>

        {/* Clean Single-Line Highlight Strip directly below Hero */}
        <div
          aria-label="Key café highlights"
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 bg-[#FFF9F0] border border-[#684735]/12 rounded-2xl px-4 py-3.5 animate-bloom-rise"
          style={{ animationDelay: '300ms' }}
        >
          {KEY_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <div
                key={item.label}
                className="group flex items-center gap-2 px-2 py-1 rounded-xl transition-all duration-200 hover:bg-[#FFF1DE]/75"
              >
                <Icon
                  className="w-4 h-4 shrink-0 text-[#4A5F43] transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-medium text-[#3B261B] truncate">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

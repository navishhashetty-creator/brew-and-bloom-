import { useState } from 'react';
import { Camera, Film, MapPin } from 'lucide-react';
import { EXPERIENCE_FEATURES } from '../data/cafeContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ImageWithFallback } from './ImageWithFallback';

type CafeZoneId = 'entrance' | 'photobooth' | 'lounge' | 'bar';

const CAFE_ZONES: { id: CafeZoneId; code: string; name: string; location: string }[] = [
  {
    id: 'entrance',
    code: 'Zone A',
    name: 'Blossom Entrance',
    location: 'Street-facing arched sage doorway',
  },
  {
    id: 'photobooth',
    code: 'Zone B',
    name: 'Floral Photo Booth',
    location: 'Left front window wall beside the entrance—soft daylight + pink neon wall',
  },
  {
    id: 'lounge',
    code: 'Zone C',
    name: 'Sage Booths & Games',
    location: 'Center hall with Wi-Fi charging tables & board games shelf',
  },
  {
    id: 'bar',
    code: 'Zone D',
    name: 'Brew Bar & Kitchen',
    location: 'Back arch counter for custom drinks, personalised cups & pickup',
  },
];

export function ExperienceSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [mediaMode, setMediaMode] = useState<'video' | 'photo'>('video');
  const [selectedZone, setSelectedZone] = useState<CafeZoneId>('photobooth');

  const activeZone = CAFE_ZONES.find((z) => z.id === selectedZone) ?? CAFE_ZONES[1];

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-16 lg:py-24 border-t border-[#684735]/10 bg-[#FFF9F0]/55 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Photo Booth Spotlight (Photo + Video) & Where It Is Located */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B261B] text-balance">
                  Photo Booth &amp; Spaces
                </h2>
                <p className="mt-2 text-sm text-[#543728]">
                  Step inside our blush Photo Booth corner and cozy hangout zones.
                </p>
              </div>
            </div>

            {/* Photo Booth Media Switcher (Video Reel vs Crisp Still) */}
            <div className="rounded-2xl overflow-hidden border border-[#684735]/15 bg-[#FFF1DE] shadow-xs">
              <div className="px-4 py-2.5 border-b border-[#684735]/12 flex items-center justify-between gap-2 bg-[#FFF9F0]">
                <span className="text-xs font-semibold text-[#3B261B]">
                  Zone B · Floral Photo Booth
                </span>
                <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#FFF1DE]">
                  <button
                    type="button"
                    onClick={() => setMediaMode('video')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                      mediaMode === 'video'
                        ? 'bg-[#684735] text-[#FFF9F0]'
                        : 'text-[#543728] hover:text-[#3B261B]'
                    }`}
                  >
                    <Film className="w-3 h-3" />
                    <span>Video</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaMode('photo')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                      mediaMode === 'photo'
                        ? 'bg-[#684735] text-[#FFF9F0]'
                        : 'text-[#543728] hover:text-[#3B261B]'
                    }`}
                  >
                    <Camera className="w-3 h-3" />
                    <span>Photo</span>
                  </button>
                </div>
              </div>

              <div className="aspect-[4/3] relative bg-[#EFE3D2]">
                {mediaMode === 'video' ? (
                  <video
                    src="/videos/photo-booth-tour.mp4"
                    poster="/src/assets/images/photo_booth_corner_1797409163581.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageWithFallback
                    src="/src/assets/images/photo_booth_corner_1797409163581.jpg"
                    alt="Floral Photo Booth corner with blush pink wall, glowing neon camera, Polaroid photo strips, and pink instant camera"
                    fallbackTitle="Floral Photo Booth"
                    fallbackSubtitle="Blush wall · Instant Polaroids · Natural window glow"
                    className="w-full h-full"
                  />
                )}
              </div>
            </div>

            {/* Interactive Café Floor Map showing exact Photo Booth location */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF9F0] border border-[#684735]/15 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3B261B]">
                  <MapPin className="w-3.5 h-3.5 text-[#8A4356]" aria-hidden="true" />
                  <span>Where is the Photo Booth?</span>
                </div>
                <span className="text-[11px] font-medium text-[#4A5F43]">Interactive Floor Plan</span>
              </div>

              <svg
                viewBox="0 0 360 150"
                className="w-full h-auto rounded-xl bg-[#FFF1DE] border border-[#684735]/12"
                aria-label="Interactive café floor map showing Entrance, Floral Photo Booth by the front window, Sage Lounge, and Brew Bar"
              >
                {/* Floor outline */}
                <rect x="10" y="10" width="340" height="130" rx="12" fill="#FFF9F0" stroke="#684735" strokeOpacity="0.2" />

                {/* Zone A: Entrance */}
                <g onClick={() => setSelectedZone('entrance')} className="cursor-pointer">
                  <rect
                    x="20"
                    y="92"
                    width="74"
                    height="38"
                    rx="8"
                    fill={selectedZone === 'entrance' ? '#684735' : '#EFE3D2'}
                  />
                  <text
                    x="57"
                    y="114"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill={selectedZone === 'entrance' ? '#FFF9F0' : '#3B261B'}
                  >
                    A · Entrance
                  </text>
                </g>

                {/* Zone B: Floral Photo Booth (Front Window Left) */}
                <g onClick={() => setSelectedZone('photobooth')} className="cursor-pointer">
                  <rect
                    x="20"
                    y="20"
                    width="96"
                    height="62"
                    rx="10"
                    fill={selectedZone === 'photobooth' ? '#E9B8C5' : '#F8E3E8'}
                    stroke="#8A4356"
                    strokeWidth={selectedZone === 'photobooth' ? '2' : '1'}
                  />
                  <text x="68" y="47" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3B261B">
                    B · Photo Booth
                  </text>
                  <text x="68" y="62" textAnchor="middle" fontSize="8.5" fill="#684735">
                    Window &amp; Neon Wall
                  </text>
                </g>

                {/* Zone C: Sage Booths, Study & Board Games */}
                <g onClick={() => setSelectedZone('lounge')} className="cursor-pointer">
                  <rect
                    x="128"
                    y="20"
                    width="124"
                    height="110"
                    rx="10"
                    fill={selectedZone === 'lounge' ? '#A8B5A2' : '#E7EDE4'}
                    stroke="#4A5F43"
                    strokeWidth={selectedZone === 'lounge' ? '1.8' : '0.8'}
                  />
                  <text x="190" y="68" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#253321">
                    C · Lounge &amp; Games
                  </text>
                  <text x="190" y="84" textAnchor="middle" fontSize="8.5" fill="#364A30">
                    Wi-Fi · Study · Rattan
                  </text>
                </g>

                {/* Zone D: Brew Bar & Kitchen */}
                <g onClick={() => setSelectedZone('bar')} className="cursor-pointer">
                  <rect
                    x="264"
                    y="20"
                    width="76"
                    height="110"
                    rx="10"
                    fill={selectedZone === 'bar' ? '#684735' : '#EFE3D2'}
                  />
                  <text
                    x="302"
                    y="71"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill={selectedZone === 'bar' ? '#FFF9F0' : '#3B261B'}
                  >
                    D · Brew Bar
                  </text>
                  <text
                    x="302"
                    y="85"
                    textAnchor="middle"
                    fontSize="8.5"
                    fill={selectedZone === 'bar' ? '#FFF1DE' : '#684735'}
                  >
                    Kitchen &amp; Cups
                  </text>
                </g>
              </svg>

              <p className="text-xs text-[#543728]">
                <span className="font-semibold text-[#3B261B]">
                  {activeZone.code} ({activeZone.name}):
                </span>{' '}
                {activeZone.location}
              </p>
            </div>

            {/* Moodboard Textures & Materials Palette */}
            <div className="p-4 rounded-2xl bg-[#FFF1DE]/80 border border-[#684735]/12">
              <p className="text-xs font-medium text-[#684735] mb-3">
                Interior Textures &amp; Materials
              </p>
              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="space-y-1.5">
                  <div
                    aria-hidden="true"
                    className="mx-auto w-10 h-10 rounded-full border border-[#684735]/20 shadow-xs"
                    style={{
                      background:
                        'repeating-linear-gradient(12deg, #9C6B43, #9C6B43 4px, #855632 4px, #855632 7px)',
                    }}
                  />
                  <span className="block text-[11px] font-medium text-[#3B261B]">Wood</span>
                </div>
                <div className="space-y-1.5">
                  <div
                    aria-hidden="true"
                    className="mx-auto w-10 h-10 rounded-full border border-[#684735]/20 shadow-xs"
                    style={{
                      backgroundImage:
                        'radial-gradient(#684735 1.2px, transparent 1.2px), radial-gradient(#C89F6E 1.2px, #E8CFA8 1.2px)',
                      backgroundSize: '8px 8px',
                      backgroundPosition: '0 0, 4px 4px',
                    }}
                  />
                  <span className="block text-[11px] font-medium text-[#3B261B]">Rattan</span>
                </div>
                <div className="space-y-1.5">
                  <div
                    aria-hidden="true"
                    className="mx-auto w-10 h-10 rounded-full border border-[#684735]/20 shadow-xs"
                    style={{
                      backgroundImage:
                        'linear-gradient(90deg, rgba(104,71,53,0.08) 1px, transparent 1px), linear-gradient(rgba(104,71,53,0.08) 1px, transparent 1px)',
                      backgroundColor: '#E5D8C6',
                      backgroundSize: '5px 5px',
                    }}
                  />
                  <span className="block text-[11px] font-medium text-[#3B261B]">Linen</span>
                </div>
                <div className="space-y-1.5">
                  <div
                    aria-hidden="true"
                    className="mx-auto w-10 h-10 rounded-full border border-[#684735]/20 shadow-xs"
                    style={{
                      background:
                        'linear-gradient(135deg, #FAF8F5 0%, #E7E3DD 45%, #F9F7F4 62%, #D4CFC7 100%)',
                    }}
                  />
                  <span className="block text-[11px] font-medium text-[#3B261B]">Marble</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Concise Numbered Experience Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {EXPERIENCE_FEATURES.map((feature) => (
              <article
                key={feature.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#FFF1DE]/75 border border-[#684735]/14 flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-1 hover:bg-[#FFF1DE] hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-display text-sm font-semibold text-[#4A5F43] tabular-nums">
                      {feature.number}.
                    </span>
                    <span className="text-[11px] text-[#684735]">{feature.highlight}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#3B261B]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#543728] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

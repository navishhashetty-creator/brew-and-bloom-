import { useMemo, useState } from 'react';
import { Maximize2, Film } from 'lucide-react';
import { CAFE_VIDEOS, GALLERY_PHOTOS, type GalleryPhoto } from '../data/cafeContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ImageWithFallback } from './ImageWithFallback';
import type { LightboxImage } from './LightboxModal';

interface GallerySectionProps {
  onOpenGalleryLightbox: (photos: LightboxImage[], index: number) => void;
}

type GalleryTab = 'All' | 'Video Reels' | GalleryPhoto['category'];

const GALLERY_CATEGORIES: GalleryTab[] = [
  'All',
  'Video Reels',
  'Photo Booth',
  'Interiors & Vibe',
  'Signature Food',
  'Coffee & Treats',
];

export function GallerySection({ onOpenGalleryLightbox }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryTab>('All');
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'Video Reels') return [];
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const showVideos = selectedCategory === 'All' || selectedCategory === 'Video Reels';

  const lightboxPayload: LightboxImage[] = useMemo(
    () =>
      visiblePhotos.map((p) => ({
        src: p.image,
        title: p.title,
        caption: p.caption,
        meta: `${p.category} · Brew & Bloom Café`,
      })),
    [visiblePhotos]
  );

  return (
    <section
      id="gallery"
      ref={ref}
      className={`py-16 lg:py-24 border-t border-[#684735]/10 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B261B] text-balance">
              Gallery &amp; Café Videos
            </h2>
            <p className="mt-2 text-sm text-[#543728] max-w-lg">
              Watch café walkthrough reels, explore the blush Photo Booth, and enlarge any frame.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos and videos"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#684735] text-[#FFF9F0] shadow-xs'
                      : 'bg-[#FFF9F0] border border-[#684735]/15 text-[#543728] hover:text-[#3B261B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Real HTML5 Café Video Reels */}
        {showVideos && (
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8A4356] mb-4">
              <Film className="w-4 h-4" aria-hidden="true" />
              <span>Café Video Reels</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {CAFE_VIDEOS.map((video, idx) => (
                <article
                  key={video.id}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className="animate-menu-reveal rounded-2xl overflow-hidden border border-[#684735]/15 bg-[#FFF9F0] flex flex-col"
                >
                  <div className="aspect-video bg-[#23150E] relative">
                    <video
                      src={video.src}
                      poster={video.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#3B261B]">
                        {video.title}
                      </h3>
                      <p className="text-xs text-[#684735] mt-0.5">{video.subtitle}</p>
                    </div>
                    <span className="text-xs font-medium text-[#4A5F43] tabular-nums shrink-0">
                      {video.duration}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Curated Photo Grid including Photo Booth & Board Games */}
        {visiblePhotos.length > 0 && (
          <div key={selectedCategory} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visiblePhotos.map((photo, index) => (
              <figure
                key={photo.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className={`animate-menu-reveal group relative rounded-2xl overflow-hidden border border-[#684735]/15 bg-[#FFF9F0] transition-transform duration-200 hover:-translate-y-1 ${
                  selectedCategory === 'All' ? photo.aspectClass : ''
                }`}
              >
                <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden">
                  <ImageWithFallback
                    src={photo.image}
                    alt={`${photo.title} — ${photo.caption}`}
                    fallbackTitle={photo.title}
                    fallbackSubtitle={photo.category}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#23150E]/80 via-[#23150E]/35 to-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => onOpenGalleryLightbox(lightboxPayload, index)}
                    aria-label={`Enlarge ${photo.title}`}
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#FFF9F0]/90 text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center shadow-sm transition-all duration-200 group-hover:scale-105"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  <figcaption className="absolute bottom-4 left-5 right-5 text-[#FFF9F0] transition-transform duration-200 group-hover:-translate-y-0.5">
                    <p className="text-[11px] font-medium text-[#E9B8C5]">{photo.category}</p>
                    <p className="font-display text-lg font-semibold leading-snug mt-0.5">
                      {photo.title}
                    </p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

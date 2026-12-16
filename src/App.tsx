import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AboutFounder } from './components/AboutFounder';
import { OffersSlider } from './components/OffersSlider';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { ContactLocation } from './components/ContactLocation';
import { Footer } from './components/Footer';
import { LightboxModal, type LightboxImage } from './components/LightboxModal';
import { CustomCursor } from './components/CustomCursor';

interface LightboxState {
  items: LightboxImage[];
  index: number;
}

export default function App() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [floralCursorEnabled, setFloralCursorEnabled] = useState(true);

  const handleOpenSingleImage = (img: LightboxImage) => {
    setLightbox({ items: [img], index: 0 });
  };

  const handleOpenGalleryLightbox = (items: LightboxImage[], index: number) => {
    setLightbox({ items, index });
  };

  const handlePrevLightbox = () => {
    setLightbox((prev) => {
      if (!prev || prev.items.length <= 1) return prev;
      const nextIdx = prev.index === 0 ? prev.items.length - 1 : prev.index - 1;
      return { ...prev, index: nextIdx };
    });
  };

  const handleNextLightbox = () => {
    setLightbox((prev) => {
      if (!prev || prev.items.length <= 1) return prev;
      const nextIdx = prev.index === prev.items.length - 1 ? 0 : prev.index + 1;
      return { ...prev, index: nextIdx };
    });
  };

  const currentLightboxItem = lightbox ? lightbox.items[lightbox.index] ?? null : null;
  const hasMultipleLightbox = Boolean(lightbox && lightbox.items.length > 1);

  return (
    <div
      className={`min-h-screen bg-[#FFF1DE] text-[#3B261B] flex flex-col ${
        floralCursorEnabled ? 'bloom-cursor-active' : ''
      }`}
    >
      <CustomCursor enabled={floralCursorEnabled} />
      <Navbar />

      <main className="flex-1">
        <Hero />
        <MenuSection onEnlargeImage={handleOpenSingleImage} />
        <AboutFounder />
        <OffersSlider />
        <ExperienceSection />
        <GallerySection onOpenGalleryLightbox={handleOpenGalleryLightbox} />
        <ContactLocation />
      </main>

      <Footer
        floralCursorEnabled={floralCursorEnabled}
        onToggleFloralCursor={() => setFloralCursorEnabled((prev) => !prev)}
      />

      <LightboxModal
        item={currentLightboxItem}
        onClose={() => setLightbox(null)}
        onPrev={hasMultipleLightbox ? handlePrevLightbox : undefined}
        onNext={hasMultipleLightbox ? handleNextLightbox : undefined}
      />
    </div>
  );
}

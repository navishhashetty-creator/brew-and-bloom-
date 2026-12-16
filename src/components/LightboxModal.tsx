import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxImage {
  src: string;
  title: string;
  caption?: string;
  meta?: string;
}

interface LightboxModalProps {
  item: LightboxImage | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function LightboxModal({ item, onClose, onPrev, onNext }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#23150E]/85 backdrop-blur-xs p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FFF9F0] rounded-2xl overflow-hidden shadow-2xl border border-[#684735]/15 animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-[#EFE3D2]">
          <img
            src={item.src}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged photo"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FFF9F0]/95 text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center transition-colors shadow-md"
          >
            <X className="w-5 h-5" />
          </button>

          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF9F0]/90 text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center transition-colors shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF9F0]/90 text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center transition-colors shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            {item.meta && (
              <p className="text-xs font-medium text-[#4A5F43] mb-1">{item.meta}</p>
            )}
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#3B261B]">
              {item.title}
            </h3>
            {item.caption && (
              <p className="text-sm text-[#684735] mt-1 max-w-2xl">{item.caption}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="self-start sm:self-center px-4 py-2 text-xs font-medium rounded-lg border border-[#684735]/25 text-[#3B261B] hover:bg-[#684735]/10 transition-colors whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

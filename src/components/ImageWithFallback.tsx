import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#F4E6D2] via-[#E9B8C5]/25 to-[#A8B5A2]/30 ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF1DE] via-[#E9B8C5]/30 to-[#A8B5A2]/35">
          <div className="w-12 h-12 rounded-full border border-[#684735]/20 bg-[#FFF9F0] flex items-center justify-center mb-3 text-[#684735]">
            <Coffee className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="font-display text-lg font-semibold text-[#3B261B]">{fallbackTitle}</p>
          {fallbackSubtitle && (
            <p className="text-xs text-[#684735] mt-1 max-w-xs">{fallbackSubtitle}</p>
          )}
        </div>
      )}
    </div>
  );
}

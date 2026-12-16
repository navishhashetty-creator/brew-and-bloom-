import { useEffect, useRef, useState } from 'react';
import { Pause, Play, VolumeX } from 'lucide-react';

interface TourChapter {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
}

const TOUR_CHAPTERS: TourChapter[] = [
  { id: 'entrance', label: 'Entrance', startSec: 0, endSec: 2.7 },
  { id: 'lounge', label: 'Lounge', startSec: 2.7, endSec: 5.2 },
  { id: 'photobooth', label: 'Photo Booth', startSec: 5.2, endSec: 7.7 },
  { id: 'games', label: 'Games & Study', startSec: 7.7, endSec: 10.2 },
  { id: 'coffee', label: 'Brews', startSec: 10.2, endSec: 12.7 },
  { id: 'food', label: 'Food Spread', startSec: 12.7, endSec: 15.6 },
];

export function HeroCafeTour() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(15.5);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const jumpToChapter = (chapter: TourChapter) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = chapter.startSec + 0.05;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    }
  };

  const activeChapter =
    TOUR_CHAPTERS.find((c) => currentTime >= c.startSec && currentTime < c.endSec) ??
    TOUR_CHAPTERS[0];

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      aria-label="Brew & Bloom Café Video Tour"
      className="relative w-full rounded-3xl overflow-hidden border border-[#684735]/15 shadow-sm min-h-[320px] sm:min-h-[400px] lg:min-h-[450px] bg-[#EFE3D2]"
    >
      {!videoFailed ? (
        <video
          ref={videoRef}
          src="/videos/cafe-tour.mp4"
          poster="/src/assets/images/hero_cafe_interior_1797405573078.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            if (e.currentTarget.duration) setDuration(e.currentTarget.duration);
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setVideoFailed(true)}
          className="w-full h-full object-cover absolute inset-0"
        />
      ) : (
        <img
          src="/src/assets/images/hero_cafe_interior_1797405573078.jpg"
          alt="Brew & Bloom Café interior"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover absolute inset-0"
        />
      )}

      {/* Contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 z-10 bg-gradient-to-t from-[#23150E]/85 via-[#23150E]/35 to-transparent"
      />

      {/* Video Tour Controls & Clickable Chapter Stops */}
      <div className="absolute inset-x-4 bottom-4 z-20 space-y-2.5 text-[#FFF9F0]">
        {/* Chapter Quick-Jump Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {TOUR_CHAPTERS.map((chapter) => {
            const isActive = activeChapter.id === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpToChapter(chapter)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#FFF9F0] text-[#3B261B]'
                    : 'bg-[#23150E]/55 text-[#FFF9F0]/90 hover:bg-[#23150E]/80'
                }`}
              >
                {chapter.label}
              </button>
            );
          })}
        </div>

        {/* Continuous Progress Bar */}
        <div className="h-1 w-full rounded-full bg-[#FFF9F0]/25 overflow-hidden">
          <div
            className="h-full bg-[#E9B8C5] transition-[width] duration-150 ease-linear"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Bottom Play/Pause + Label */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause café tour video' : 'Play café tour video'}
              className="w-8 h-8 rounded-full bg-[#FFF9F0] text-[#3B261B] hover:scale-105 flex items-center justify-center transition-transform shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
            </button>
            <p className="text-xs sm:text-sm font-medium">
              Café Tour Video · {activeChapter.label}
            </p>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] text-[#FFF9F0]/80 tabular-nums">
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            <span>0:{String(Math.floor(currentTime)).padStart(2, '0')} / 0:{String(Math.round(duration)).padStart(2, '0')}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronUp, ChevronDown, Pause, Play, Maximize2 } from 'lucide-react';

export interface BendGalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  price?: number;
  badgeText?: string;
  dietary?: 'veg' | 'non-veg' | 'jain';
}

export interface BendGalleryProps {
  items: BendGalleryItem[];
  infinite?: boolean;
  itemWidth?: number;
  aspectRatio?: number;
  gap?: number;
  perspective?: number;
  bendAngle?: number;
  bendCurve?: number;
  depth?: number;
  depthFocus?: number;
  wheelSpeed?: number;
  dragSpeed?: number;
  autoScroll?: number;
  pauseOnHover?: boolean;
  targetIndex?: number | null;
  onActiveChange?: (item: BendGalleryItem, index: number) => void;
  onItemClick?: (item: BendGalleryItem, index: number) => void;
  className?: string;
}

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function BendGallery({
  items,
  infinite = true,
  itemWidth = 420,
  aspectRatio = 1.48,
  gap = 18,
  perspective = 920,
  bendAngle = 44,
  bendCurve = 1.32,
  depth = 120,
  depthFocus = 1,
  wheelSpeed = 0.9,
  dragSpeed = 1.25,
  autoScroll = 0.42,
  pauseOnHover = true,
  targetIndex = null,
  onActiveChange,
  onItemClick,
  className = '',
}: BendGalleryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [containerHeight, setContainerHeight] = useState(520);
  const [containerWidth, setContainerWidth] = useState(460);
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const effectiveWidth = Math.min(itemWidth, Math.max(250, containerWidth - 36));
  const itemHeight = effectiveWidth / aspectRatio;
  const step = itemHeight + gap;
  const count = items.length;
  const totalHeight = Math.max(step, count * step);
  const canLoop = infinite && count >= 3;

  const scrollState = useRef({
    current: 0,
    target: 0,
    velocity: 0,
    isDragging: false,
    startY: 0,
    startTarget: 0,
    dragDistance: 0,
    lastPointerY: 0,
    lastIndex: -1,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      setContainerHeight(el.clientHeight || 520);
      setContainerWidth(el.clientWidth || 460);
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset scroll cleanly when item list changes (e.g., dietary menu switched)
  const itemsSignature = useMemo(
    () => items.map((i) => i.id).slice(0, 6).join('|') + `:${items.length}`,
    [items]
  );

  useEffect(() => {
    scrollState.current.current = 0;
    scrollState.current.target = 0;
    scrollState.current.velocity = 0;
    scrollState.current.lastIndex = 0;
    setActiveIndex(0);
    if (items[0]) {
      onActiveChange?.(items[0], 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsSignature]);

  const jumpToIndex = useCallback(
    (index: number) => {
      if (count === 0) return;
      const clampedIdx = mod(index, count);
      if (!canLoop) {
        scrollState.current.target = clampedIdx * step;
        return;
      }
      // Find shortest looped distance from current scroll
      const currentWrapped = mod(scrollState.current.target, totalHeight);
      let delta = clampedIdx * step - currentWrapped;
      if (delta > totalHeight / 2) delta -= totalHeight;
      if (delta < -totalHeight / 2) delta += totalHeight;
      scrollState.current.target += delta;
    },
    [canLoop, count, step, totalHeight]
  );

  // Respond to external targetIndex jumps (e.g. category chips)
  useEffect(() => {
    if (targetIndex !== null && targetIndex !== undefined && targetIndex >= 0 && targetIndex < count) {
      jumpToIndex(targetIndex);
    }
  }, [targetIndex, count, jumpToIndex]);

  // Main 60/120fps 3D Bend Physics & Transform Loop
  useEffect(() => {
    if (count === 0) return;
    let rafId = 0;

    const applyTransforms = () => {
      const state = scrollState.current;

      // Gentle auto-scroll drift when active and not hovered/dragging
      const shouldDrift =
        isAutoPlaying &&
        !prefersReducedMotion &&
        !state.isDragging &&
        !(pauseOnHover && isHovered) &&
        autoScroll !== 0;

      if (shouldDrift) {
        state.target += autoScroll;
      } else if (!state.isDragging && Math.abs(state.velocity) > 0.05) {
        state.target += state.velocity;
        state.velocity *= 0.92;
      }

      if (!canLoop) {
        const maxScroll = Math.max(0, (count - 1) * step);
        state.target = Math.max(0, Math.min(maxScroll, state.target));
      }

      // Smooth spring lerp
      const ease = prefersReducedMotion ? 1 : 0.11;
      state.current += (state.target - state.current) * ease;

      // Determine centered item index
      const rawIdx = Math.round(state.current / step);
      const centeredIdx = canLoop ? mod(rawIdx, count) : Math.max(0, Math.min(count - 1, rawIdx));

      if (centeredIdx !== state.lastIndex) {
        state.lastIndex = centeredIdx;
        setActiveIndex(centeredIdx);
        const centeredItem = items[centeredIdx];
        if (centeredItem) {
          onActiveChange?.(centeredItem, centeredIdx);
        }
      }

      const halfSpan = Math.max(containerHeight * 0.56, step * 1.9);

      for (let i = 0; i < count; i++) {
        const el = tileRefs.current[i];
        if (!el) continue;

        let dy = i * step - state.current;
        if (canLoop) {
          dy = mod(dy, totalHeight);
          if (dy > totalHeight / 2) {
            dy -= totalHeight;
          }
        }

        const norm = dy / halfSpan;
        const absNorm = Math.abs(norm);

        // Hide tiles far off the curved cylinder so compositor stays ultra-light
        if (absNorm > 1.55) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.transform = 'translate3d(0, -9999px, -600px)';
          continue;
        }

        const clampedAbs = Math.min(absNorm, 1.38);
        const curved = Math.pow(clampedAbs, bendCurve);
        const rotX = prefersReducedMotion
          ? 0
          : -Math.sign(norm) * Math.min(bendAngle, curved * bendAngle);

        // Compress Y slightly at top & bottom to match true curved cylinder foreshortening
        const foreshortenedY = dy * (1 - 0.13 * Math.min(absNorm, 1.25) ** 2);
        const zOffset = prefersReducedMotion
          ? 0
          : depthFocus * 18 - depth * Math.pow(Math.min(absNorm, 1.35), 1.35);

        const scale = 1 - 0.14 * Math.min(absNorm, 1.25);
        const opacity = Math.max(0.06, 1 - Math.pow(Math.max(0, absNorm - 0.48), 1.35) * 1.15);
        const zIndex = Math.round(120 - absNorm * 50);

        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.18 ? 'auto' : 'none';
        el.style.transform = `translate3d(-50%, calc(-50% + ${foreshortenedY.toFixed(
          2
        )}px), ${zOffset.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(applyTransforms);
    };

    rafId = requestAnimationFrame(applyTransforms);
    return () => cancelAnimationFrame(rafId);
  }, [
    autoScroll,
    bendAngle,
    bendCurve,
    canLoop,
    containerHeight,
    count,
    depth,
    depthFocus,
    isAutoPlaying,
    isHovered,
    items,
    onActiveChange,
    pauseOnHover,
    prefersReducedMotion,
    step,
    totalHeight,
  ]);

  // Wheel handler bound inside stage so page scroll feels controlled
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    scrollState.current.target += e.deltaY * wheelSpeed;
    scrollState.current.velocity = 0;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-bend-control="true"]')) return;
    scrollState.current.isDragging = true;
    scrollState.current.startY = e.clientY;
    scrollState.current.lastPointerY = e.clientY;
    scrollState.current.startTarget = scrollState.current.target;
    scrollState.current.dragDistance = 0;
    scrollState.current.velocity = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = scrollState.current;
    if (!state.isDragging) return;
    const deltaTotal = (state.startY - e.clientY) * dragSpeed;
    const stepDelta = (state.lastPointerY - e.clientY) * dragSpeed;
    state.dragDistance = Math.max(state.dragDistance, Math.abs(e.clientY - state.startY));
    state.target = state.startTarget + deltaTotal;
    state.velocity = stepDelta * 0.45;
    state.lastPointerY = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrollState.current.isDragging) return;
    scrollState.current.isDragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleTileClick = (item: BendGalleryItem, index: number) => {
    if (scrollState.current.dragDistance > 8) return;
    if (index === activeIndex) {
      onItemClick?.(item, index);
    } else {
      jumpToIndex(index);
    }
  };

  return (
    <div
      className={`relative rounded-3xl bg-gradient-to-b from-[#FFF1DE]/95 via-[#FFF9F0] to-[#FFF1DE]/95 border border-[#684735]/18 shadow-sm overflow-hidden select-none ${className}`}
    >
      {/* Top & bottom warm cream vignettes so bending tiles melt smoothly into edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 z-30 bg-gradient-to-b from-[#FFF1DE] via-[#FFF1DE]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-30 bg-gradient-to-t from-[#FFF1DE] via-[#FFF1DE]/75 to-transparent"
      />

      {/* Interactive 3D Perspective Stage */}
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          perspective: `${perspective}px`,
          perspectiveOrigin: '50% 50%',
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-[460px] sm:h-[540px] cursor-grab active:cursor-grabbing touch-none"
        role="region"
        aria-label="Bend Gallery animated dish showcase"
      >
        {items.map((item, idx) => {
          const isCenter = idx === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tileRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => handleTileClick(item, idx)}
              style={{
                width: `${effectiveWidth}px`,
                height: `${itemHeight}px`,
                left: '50%',
                top: '50%',
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
              }}
              aria-current={isCenter ? 'true' : undefined}
              className={`group absolute rounded-2xl overflow-hidden text-left border transition-shadow duration-300 ${
                isCenter
                  ? 'border-[#684735]/45 shadow-2xl ring-2 ring-[#E9B8C5]/60'
                  : 'border-[#684735]/18 shadow-lg'
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Subtle bottom gradient scrim for crisp legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#23150E]/88 via-[#23150E]/22 to-transparent"
              />

              {/* Top-left subtle category mark & top-right zoom prompt on centered dish */}
              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                {item.badgeText && (
                  <span className="px-2.5 py-1 rounded-md bg-[#FFF9F0]/90 backdrop-blur-xs text-[11px] font-medium text-[#3B261B] shadow-xs">
                    {item.badgeText}
                  </span>
                )}
                {isCenter && (
                  <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#684735]/90 text-[#FFF9F0] text-[11px] font-medium shadow-xs">
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    <span>Details</span>
                  </span>
                )}
              </div>

              {/* Bottom Dish Name, Category & Tabular Price */}
              <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#FFF9F0] leading-tight truncate">
                    {item.title}
                  </p>
                  {item.subtitle && (
                    <p className="text-xs text-[#FFF1DE]/85 mt-0.5 truncate">{item.subtitle}</p>
                  )}
                </div>
                {typeof item.price === 'number' && (
                  <span className="font-semibold text-base sm:text-lg text-[#FFF9F0] tabular-nums whitespace-nowrap shrink-0 bg-[#3B261B]/75 px-2.5 py-1 rounded-lg border border-[#FFF9F0]/15">
                    ₹{item.price}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Floating Navigation & Auto-Drift Controls */}
      <div
        data-bend-control="true"
        className="relative z-40 px-4 sm:px-6 pb-4 pt-1 flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2 text-xs text-[#684735]">
          <span className="tabular-nums font-semibold text-[#3B261B]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <span className="hidden sm:inline text-[#684735]/80">
            · Scroll, drag column, or click dish
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-bend-control="true"
            onClick={() => setIsAutoPlaying((p) => !p)}
            aria-label={isAutoPlaying ? 'Pause automatic scroll' : 'Resume automatic scroll'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF9F0] border border-[#684735]/20 text-xs font-medium text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] transition-colors"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Auto</span>
              </>
            )}
          </button>

          <button
            type="button"
            data-bend-control="true"
            onClick={() => jumpToIndex(activeIndex - 1)}
            aria-label="Previous dish in Bend Gallery"
            className="w-8 h-8 rounded-lg bg-[#FFF9F0] border border-[#684735]/20 text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center transition-colors"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-bend-control="true"
            onClick={() => jumpToIndex(activeIndex + 1)}
            aria-label="Next dish in Bend Gallery"
            className="w-8 h-8 rounded-lg bg-[#FFF9F0] border border-[#684735]/20 text-[#3B261B] hover:bg-[#684735] hover:text-[#FFF9F0] flex items-center justify-center transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

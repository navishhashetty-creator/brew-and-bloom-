import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  enabled: boolean;
}

type CursorVariant = 'default' | 'interactive' | 'text' | 'image';

export function CustomCursor({ enabled }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [clickBurst, setClickBurst] = useState<{ x: number; y: number; id: number } | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fineQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCapability = () => {
      setIsFinePointer(fineQuery.matches && !motionQuery.matches);
    };

    updateCapability();
    fineQuery.addEventListener('change', updateCapability);
    motionQuery.addEventListener('change', updateCapability);

    return () => {
      fineQuery.removeEventListener('change', updateCapability);
      motionQuery.removeEventListener('change', updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !isFinePointer) {
      setIsVisible(false);
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const updateVariantFromTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) {
        setVariant('default');
        return;
      }

      if (target.closest('input, textarea, select')) {
        setVariant('text');
        return;
      }

      if (target.closest('button, a, [role="button"], [role="tab"], label')) {
        setVariant('interactive');
        return;
      }

      if (target.closest('img, figure, [data-cursor="bloom"]')) {
        setVariant('image');
        return;
      }

      setVariant('default');
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      updateVariantFromTarget(e.target);
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      setClickBurst({ x: e.clientX, y: e.clientY, id: Date.now() });
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled, isFinePointer]);

  if (!enabled || !isFinePointer) return null;

  const ringSizeClass =
    variant === 'interactive'
      ? 'w-11 h-11 border-[#4A5F43]/75 bg-[#A8B5A2]/18'
      : variant === 'image'
        ? 'w-12 h-12 border-[#8A4356]/75 bg-[#E9B8C5]/20'
        : variant === 'text'
          ? 'w-5 h-7 rounded-sm border-[#684735]/55 bg-transparent'
          : 'w-8 h-8 border-[#8A4356]/50 bg-[#E9B8C5]/10';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Click Blossom Ripple */}
      {clickBurst && (
        <span
          key={clickBurst.id}
          style={{
            left: `${clickBurst.x}px`,
            top: `${clickBurst.y}px`,
          }}
          onAnimationEnd={() => setClickBurst(null)}
          className="fixed -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#E9B8C5] animate-cursor-ripple"
        />
      )}

      {/* Smooth Trailing Botanical Aura Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-[opacity,width,height,border-color,background-color] duration-200 ease-out ${
          variant === 'text' ? 'rounded-sm' : 'rounded-full'
        } border ${ringSizeClass} ${isVisible ? 'opacity-100' : 'opacity-0'} ${
          isPressed ? 'scale-75' : 'scale-100'
        }`}
      />

      {/* Zero-Lag Precision Coffee & Blossom Center Pointer */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className={`transition-transform duration-150 ${
            isPressed ? 'scale-75' : variant === 'interactive' ? 'scale-110' : 'scale-100'
          } ${variant === 'text' ? 'w-2 h-5 opacity-75' : 'w-5 h-5'}`}
          fill="none"
        >
          {/* 5 delicate cherry-blossom petals around dark coffee-brown precision core */}
          {variant !== 'text' && (
            <>
              <circle cx="12" cy="4.8" r="2.6" fill="#E9B8C5" fillOpacity="0.92" />
              <circle cx="18.8" cy="9.8" r="2.6" fill="#E9B8C5" fillOpacity="0.92" />
              <circle cx="16.2" cy="17.6" r="2.6" fill="#E9B8C5" fillOpacity="0.92" />
              <circle cx="7.8" cy="17.6" r="2.6" fill="#E9B8C5" fillOpacity="0.92" />
              <circle cx="5.2" cy="9.8" r="2.6" fill="#E9B8C5" fillOpacity="0.92" />
            </>
          )}
          <circle
            cx="12"
            cy="12"
            r={variant === 'text' ? 2 : 3.2}
            fill="#3B261B"
            stroke="#FFF9F0"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </div>
  );
}

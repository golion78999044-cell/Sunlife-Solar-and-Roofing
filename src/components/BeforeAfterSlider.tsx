import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/sunlifeData';
import { ResilientImage } from './ResilientImage';

export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(52);
  const draggingRef = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        role="slider"
        tabIndex={0}
        aria-label="Before and after roof and solar transformation slider"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(position)}
        className="group relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1120] shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
      >
        {/* After Layer (Full Background) */}
        <ResilientImage
          src={GENERATED_IMAGES.roofAfter}
          alt="New Title 24 dark charcoal cool roof with flush all-black monocrystalline solar panels in Irvine"
          className="h-full w-full object-cover"
          fallbackTitle="After: Title 24 Cool Roof + All-Black Solar"
          loading="eager"
        />

        {/* Subtle bottom scrim for labels */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1120]/80 via-[#0B1120]/30 to-transparent" />

        {/* Before Layer (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ResilientImage
            src={GENERATED_IMAGES.roofBefore}
            alt="Aging weathered Orange County concrete tile roof before replacement and solar installation"
            className="h-full w-full object-cover"
            fallbackTitle="Before: Aging Weathered California Roof"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1120]/85 via-[#0B1120]/35 to-transparent" />
        </div>

        {/* Clean Unboxed Corner Captions */}
        <div className="pointer-events-none absolute bottom-4 left-4 text-left sm:bottom-6 sm:left-6">
          <p className="font-mono text-xs font-medium text-amber-300">Before</p>
          <p className="text-sm font-semibold text-white sm:text-base">
            Aging 1990s Tile Roof · No Solar
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-4 right-4 text-right sm:bottom-6 sm:right-6">
          <p className="font-mono text-xs font-medium text-[#10B981]">After · 3 Days</p>
          <p className="text-sm font-semibold text-white sm:text-base">
            Title 24 Cool Roof + 8.7 kW Array
          </p>
        </div>

        {/* Vertical Split Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/95 shadow-[0_0_16px_rgba(0,0,0,0.55)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#F59E0B] text-[#0F172A] shadow-lg transition-transform duration-150 group-hover:scale-105">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Quick comparison preset buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
        <span>Drag handle or use arrow keys to compare the roof &amp; solar transformation.</span>
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setPosition(88)}
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-white hover:text-slate-900"
          >
            View Before
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-white hover:text-slate-900"
          >
            50 / 50 Split
          </button>
          <button
            type="button"
            onClick={() => setPosition(12)}
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-white hover:text-slate-900"
          >
            View After
          </button>
        </div>
      </div>
    </div>
  );
}

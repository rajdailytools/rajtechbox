import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ToolCategory } from '../data/categories';
import { CircularMedallion } from './CircularMedallion';

interface CategoryCarouselProps {
  categories: Array<ToolCategory & { toolCount: number }>;
}

/**
 * Slow, smooth continuous horizontal circular 3D category carousel.
 * - Shows ALL available categories (never truncated to 5-6)
 * - Supports pause on hover/touch, swipe on mobile, drag on desktop
 * - Prev/Next arrows + indicator dots
 * - Respects prefers-reduced-motion
 */
export function CategoryCarousel({ categories }: CategoryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const didDragRef = useRef(false);
  const [activeDot, setActiveDot] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const pages = useMemo(() => {
    const count = Math.max(1, Math.ceil(categories.length / 5));
    return Array.from({ length: count }, (_, i) => i);
  }, [categories.length]);

  const setPaused = useCallback((val: boolean) => {
    pausedRef.current = val;
    setIsPaused(val);
  }, []);

  // Gentle auto-scroll loop using rAF (respects reduced motion)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTs = performance.now();
    const speedPxPerSec = 18; // Slow, calm drift so users never chase categories

    const step = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (!pausedRef.current && !draggingRef.current && el.scrollWidth > el.clientWidth + 4) {
        el.scrollLeft += speedPxPerSec * dt;
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [categories.length]);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const normalized = half > 0 ? el.scrollLeft % half : el.scrollLeft;
    const ratio = half > 0 ? normalized / half : 0;
    const idx = Math.min(pages.length - 1, Math.floor(ratio * pages.length));
    setActiveDot(idx);
  }, [pages.length]);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = Math.max(240, Math.floor(el.clientWidth * 0.65)) * direction;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const scrollToDot = (dotIdx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const target = (half / pages.length) * dotIdx;
    el.scrollTo({ left: target, behavior: 'smooth' });
    setActiveDot(dotIdx);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      setPaused(true);
      return;
    }
    const el = scrollRef.current;
    if (!el) return;
    draggingRef.current = true;
    didDragRef.current = false;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
    setPaused(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 6) didDragRef.current = true;
    el.scrollLeft = scrollLeftRef.current - walk;
  };

  const onPointerUp = () => {
    draggingRef.current = false;
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 60);
    setPaused(false);
  };

  // Duplicate list once for seamless continuous loop
  const looped = useMemo(() => [...categories, ...categories], [categories]);

  return (
    <div
      className="relative w-full max-w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        draggingRef.current = false;
        setPaused(false);
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        aria-label="Scroll categories left"
        className="absolute left-0 top-[42%] z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C88962]/40 bg-white/95 text-[#713A24] shadow-md transition hover:scale-105 hover:bg-[#FFF5E6] sm:flex dark:border-[#B99AF7]/30 dark:bg-[#22163A] dark:text-[#F5D6A6]"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Scroll categories right"
        className="absolute right-0 top-[42%] z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C88962]/40 bg-white/95 text-[#713A24] shadow-md transition hover:scale-105 hover:bg-[#FFF5E6] sm:flex dark:border-[#B99AF7]/30 dark:bg-[#22163A] dark:text-[#F5D6A6]"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Scrollable Track */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="no-scrollbar flex w-full cursor-grab gap-4 overflow-x-auto px-1 py-4 active:cursor-grabbing sm:gap-6 sm:px-12"
        aria-label="All technology tool categories carousel"
      >
        {looped.map((cat, idx) => (
          <Link
            key={`${cat.slug}-${idx}`}
            to={`/category/${cat.slug}`}
            onClick={(e) => {
              if (didDragRef.current) e.preventDefault();
            }}
            aria-hidden={idx >= categories.length ? true : undefined}
            tabIndex={idx >= categories.length ? -1 : 0}
            className="group flex w-[132px] shrink-0 flex-col items-center text-center focus:outline-none sm:w-[152px]"
          >
            <div className="transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:scale-[1.04]">
              <CircularMedallion iconName={cat.iconName} tone={cat.tone} size="xl" />
            </div>
            <h3 className="mt-3 line-clamp-2 text-sm font-extrabold leading-tight text-[#24183B] transition-colors group-hover:text-[#7652C8] dark:text-white dark:group-hover:text-[#F5D6A6]">
              {cat.name}
            </h3>
            <span className="mt-1 text-xs font-semibold tabular-nums text-[#713A24] dark:text-[#B99AF7]">
              ({cat.toolCount} {cat.toolCount === 1 ? 'Tool' : 'Tools'})
            </span>
          </Link>
        ))}
      </div>

      {/* Carousel Indicators & Accessibility Pause State */}
      <div className="mt-1 flex items-center justify-center gap-2">
        {pages.map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => scrollToDot(idx)}
            aria-label={`Jump to category group ${idx + 1}`}
            aria-current={activeDot === idx ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all ${
              activeDot === idx
                ? 'w-7 bg-gradient-to-r from-[#7652C8] to-[#A65A2E]'
                : 'w-2.5 bg-[#B99AF7]/50 hover:bg-[#7652C8]/70'
            }`}
          />
        ))}
        <span className="sr-only">{isPaused ? 'Carousel paused' : 'Carousel scrolling slowly'}</span>
      </div>
    </div>
  );
}

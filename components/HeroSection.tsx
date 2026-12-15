'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import {
  MapPin,
  Calendar,
  Users,
  Send,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Building2,
  Home,
  Sprout,
  Car,
  Sparkles,
  X,
} from 'lucide-react';
import {
  HERO_SLIDES,
  RAIL_THUMB_ORDER,
  OpportunityCategory,
} from '@/lib/data';

export interface SearchFilterState {
  category: OpportunityCategory;
  startDate: Date | null;
  endDate: Date | null;
  investors: number;
  greenhouseShares: number;
}

interface HeroSectionProps {
  filterState: SearchFilterState;
  onUpdateFilter: (next: Partial<SearchFilterState>) => void;
  onSearchSubmit: () => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function formatShortDate(date: Date | null): string {
  if (!date) return 'Add date';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

const SECTOR_OPTIONS: {
  id: OpportunityCategory;
  label: string;
  desc: string;
  icon: typeof Building2;
}[] = [
  { id: 'All', label: 'All Baku Sectors', desc: 'Business, Villas, Agriculture & Fleet', icon: Sparkles },
  { id: 'Business', label: 'Own Your Business', desc: 'LLC setup, Banking & TRC in Baku', icon: Building2 },
  { id: 'Real Estate', label: 'Own a Villa & Plots', desc: 'Caspian villas & heritage suites', icon: Home },
  { id: 'Agriculture', label: 'Shirvan Greenhouses', desc: '0.5 acre shares from 50,000 AZN', icon: Sprout },
  { id: 'Transport', label: 'Invest in Transport', desc: 'Rental & ride-hailing fleet', icon: Car },
];

export default function HeroSection({
  filterState,
  onUpdateFilter,
  onSearchSubmit,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [wipeProgress, setWipeProgress] = useState(1);
  const [introReady, setIntroReady] = useState(false);
  const [captionVisible, setCaptionVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [vh, setVh] = useState(900);
  const [vw, setVw] = useState(1440);
  const [kenBurnsTick, setKenBurnsTick] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  // Search bar popovers
  const [activeField, setActiveField] = useState<'sector' | 'checkin' | 'checkout' | 'visitors'>('checkin');
  const [openPopover, setOpenPopover] = useState<'sector' | 'calendar' | 'visitors' | null>(null);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(2026, 11, 1));
  const searchBarRef = useRef<HTMLDivElement>(null);

  const wipeRafRef = useRef<number | null>(null);
  const captionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeSlideRef = useRef(0);

  // Track viewport and scroll for choreography
  useEffect(() => {
    const syncViewport = () => {
      setVh(window.innerHeight || 900);
      setVw(window.innerWidth || 1440);
    };
    const handleScroll = () => {
      setScrollY(window.scrollY || 0);
    };

    syncViewport();
    handleScroll();
    window.addEventListener('resize', syncViewport);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const introTimer = setTimeout(() => setIntroReady(true), 180);
    const captionTimer = setTimeout(() => setCaptionVisible(true), 800);

    return () => {
      window.removeEventListener('resize', syncViewport);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(introTimer);
      clearTimeout(captionTimer);
    };
  }, []);

  // Gentle live Ken Burns timer
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const id = setInterval(() => {
      setKenBurnsTick((t) => (t < 120 ? t + 1 : 120));
    }, 100);
    return () => clearInterval(id);
  }, [activeSlide]);

  // Trigger soft misty right-to-left wipe
  const triggerSlideChange = useCallback((nextIdx: number) => {
    if (nextIdx === activeSlideRef.current) return;

    if (wipeRafRef.current) cancelAnimationFrame(wipeRafRef.current);
    if (captionTimerRef.current) clearTimeout(captionTimerRef.current);

    const outgoing = activeSlideRef.current;
    activeSlideRef.current = nextIdx;
    setPrevSlide(outgoing);
    setActiveSlide(nextIdx);
    setKenBurnsTick(0);
    setCaptionVisible(false);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setWipeProgress(1);
      setPrevSlide(null);
      setCaptionVisible(true);
      return;
    }

    setWipeProgress(0);
    const startTime = performance.now();
    const duration = 1250;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(rawT);
      setWipeProgress(eased);

      if (rawT < 1) {
        wipeRafRef.current = requestAnimationFrame(animate);
      } else {
        setPrevSlide(null);
        wipeRafRef.current = null;
      }
    };

    wipeRafRef.current = requestAnimationFrame(animate);
    captionTimerRef.current = setTimeout(() => {
      setCaptionVisible(true);
    }, 650);
  }, []);

  // Auto-advance every 5.2s
  useEffect(() => {
    const interval = setInterval(() => {
      if (openPopover) return;
      const next = (activeSlideRef.current + 1) % HERO_SLIDES.length;
      triggerSlideChange(next);
    }, 5200);

    return () => clearInterval(interval);
  }, [openPopover, triggerSlideChange]);

  // Close desktop popovers on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (window.innerWidth < 640) return;
      if (searchBarRef.current && !searchBarRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // Subtle pointer parallax on hero (desktop mouse only)
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({ x: nx * 0.6, y: ny * 0.5 });
  };

  // Desktop right-rail geometry calculations (only rendered sm+)
  const safeVw = Math.max(640, vw);
  const activeThumbSize = Math.max(96, Math.min(190, safeVw * 0.113));
  const inactiveThumbSize = Math.max(46, Math.min(92, safeVw * 0.054));
  const thumbGap = Math.max(8, safeVw * 0.009);
  const railCenterX = safeVw * 0.855;
  const railStartY = 74 + vh * 0.085;

  const thumbRects: Record<number, { top: number; left: number; size: number; centerY: number }> = {};
  let runningY = railStartY;
  for (const slideId of RAIL_THUMB_ORDER) {
    const isActive = slideId === activeSlide;
    const size = isActive ? activeThumbSize : inactiveThumbSize;
    thumbRects[slideId] = {
      top: runningY,
      left: railCenterX - size / 2,
      size,
      centerY: runningY + size / 2,
    };
    runningY += size + thumbGap;
  }

  const activeRect = thumbRects[activeSlide];
  const innerRingRadius = activeThumbSize / 2 + safeVw * 0.05;
  const outerRingRadius = activeThumbSize / 2 + safeVw * 0.108;
  const connectorWidth = Math.max(40, safeVw * 0.047);
  const connectorRightX = activeRect.left - safeVw * 0.008;
  const connectorLeftX = connectorRightX - connectorWidth;

  // Scroll choreography math
  const isDesktop = vw >= 640;
  const stackLagY = isDesktop ? scrollY * 0.42 : scrollY * 0.2;
  const cloudRiseY = isDesktop ? -scrollY * 0.38 : -scrollY * 0.18;
  const cloudScale = 1 + (scrollY / Math.max(vh, 1)) * (isDesktop ? 0.35 : 0.15);
  const topCloudOpacity = Math.min(1, Math.max(0, scrollY / (0.45 * Math.max(vh, 1))));
  const railOpacity = Math.max(0, 1 - scrollY / (0.5 * Math.max(vh, 1)));
  const railOffsetY = scrollY * 0.2;

  // Calendar grid builder (Monday first)
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const startWeekday = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarCells: (Date | null)[] = [
    ...Array(startWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];

  const handleDateClick = (day: Date) => {
    const { startDate, endDate } = filterState;
    if (!startDate || (startDate && endDate)) {
      onUpdateFilter({ startDate: day, endDate: null });
      setActiveField('checkout');
    } else if (day < startDate) {
      return;
    } else {
      onUpdateFilter({ endDate: day });
      setActiveField('visitors');
      setOpenPopover('visitors');
    }
  };

  const isWiping = prevSlide !== null && wipeProgress < 1;
  const wipeMask = isWiping
    ? `linear-gradient(to left, rgba(0,0,0,1) ${Math.max(0, wipeProgress * 135 - 35)}%, rgba(0,0,0,0.6) ${Math.max(0, wipeProgress * 135 - 17.5)}%, rgba(0,0,0,0) ${wipeProgress * 135}%)`
    : 'none';
  const mistBandOpacity = isWiping ? Math.sin(Math.PI * wipeProgress) * 0.95 : 0;
  const mistBandRightPercent = wipeProgress * 135 - 17.5;

  // Shared popover body renderer (used both in desktop dropdowns and mobile bottom sheet)
  const renderPopoverBody = () => {
    if (openPopover === 'sector') {
      return (
        <div>
          <p className="text-xs font-semibold text-[#8a7f83] px-1 pb-2">
            Select Azerbaijan Investment Sector
          </p>
          <div className="flex flex-col gap-1">
            {SECTOR_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const selected = filterState.category === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onUpdateFilter({ category: opt.id });
                    setOpenPopover(null);
                    onSearchSubmit();
                  }}
                  className={`w-full min-h-[50px] px-3 py-2.5 rounded-xl flex items-center gap-3 text-left transition-colors ${
                    selected
                      ? 'bg-[#f7d9c6]/65 text-[#1d1a1c]'
                      : 'hover:bg-[#fdf0e7] text-[#1d1a1c]'
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-[#fbe7da] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#c98f2b]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{opt.label}</div>
                    <div className="text-xs text-[#5c5156] truncate">{opt.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (openPopover === 'calendar') {
      return (
        <div>
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}
              className="w-10 h-10 rounded-full hover:bg-[#fbe7da] flex items-center justify-center text-[#1d1a1c]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold text-[#1d1a1c]">
              {calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}
              className="w-10 h-10 rounded-full hover:bg-[#fbe7da] flex items-center justify-center text-[#1d1a1c]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center text-[11px] font-medium text-[#8a7f83] mb-1">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
              <div key={d} className="h-6 flex items-center justify-center">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} className="h-[38px] sm:h-[34px]" />;

              const isStart = isSameDay(cell, filterState.startDate);
              const isEnd = isSameDay(cell, filterState.endDate);
              const inRange = Boolean(
                filterState.startDate &&
                  filterState.endDate &&
                  cell > filterState.startDate &&
                  cell < filterState.endDate
              );
              const isDisabled = Boolean(
                filterState.startDate &&
                  !filterState.endDate &&
                  cell < filterState.startDate
              );

              return (
                <button
                  key={cell.toISOString()}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleDateClick(cell)}
                  className={`h-[38px] sm:h-[34px] w-full text-xs font-medium tabular-nums flex items-center justify-center transition-colors ${
                    isStart || isEnd
                      ? 'bg-[#1d1a1c] text-white rounded-lg'
                      : inRange
                        ? 'bg-[#fbe7da] text-[#1d1a1c]'
                        : isDisabled
                          ? 'text-[#8a7f83]/40 cursor-not-allowed'
                          : 'text-[#1d1a1c] hover:bg-[#fbe7da]/60 rounded-lg'
                  }`}
                >
                  {cell.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (openPopover === 'visitors') {
      return (
        <div>
          <div className="flex items-center justify-between py-2.5 border-b border-[#1d1a1c]/10">
            <div>
              <div className="text-sm font-semibold text-[#1d1a1c]">Principals / Delegates</div>
              <div className="text-xs text-[#8a7f83]">For Baku visit or setup</div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Decrease principals"
                onClick={() =>
                  onUpdateFilter({ investors: Math.max(1, filterState.investors - 1) })
                }
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#1d1a1c]/20 flex items-center justify-center hover:border-[#1d1a1c]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-5 text-center text-sm font-semibold tabular-nums">
                {filterState.investors}
              </span>
              <button
                type="button"
                aria-label="Increase principals"
                onClick={() =>
                  onUpdateFilter({ investors: Math.min(12, filterState.investors + 1) })
                }
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#1d1a1c]/20 flex items-center justify-center hover:border-[#1d1a1c]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 pb-1">
            <div>
              <div className="text-sm font-semibold text-[#1d1a1c]">Greenhouse Shares</div>
              <div className="text-xs text-[#8a7f83]">0.5 acre · 50,000 AZN each</div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Decrease shares"
                onClick={() =>
                  onUpdateFilter({
                    greenhouseShares: Math.max(1, filterState.greenhouseShares - 1),
                  })
                }
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#1d1a1c]/20 flex items-center justify-center hover:border-[#1d1a1c]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-5 text-center text-sm font-semibold tabular-nums">
                {filterState.greenhouseShares}
              </span>
              <button
                type="button"
                aria-label="Increase shares"
                onClick={() =>
                  onUpdateFilter({
                    greenhouseShares: Math.min(10, filterState.greenhouseShares + 1),
                  })
                }
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#1d1a1c]/20 flex items-center justify-center hover:border-[#1d1a1c]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <section
      onPointerMove={handleHeroPointerMove}
      className="relative w-full min-h-[100svh] sm:h-[100svh] sm:min-h-[680px] flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Background Cinematic Stack (Full-bleed across mobile & desktop) */}
      <div
        className="absolute inset-0 will-change-transform pointer-events-none"
        style={{ transform: `translate3d(0, ${stackLagY}px, 0)` }}
      >
        {HERO_SLIDES.map((slide) => {
          const isCurrent = slide.id === activeSlide;
          const isOutgoing = slide.id === prevSlide;
          if (!isCurrent && !isOutgoing) return null;

          let scale = 1.04 + kenBurnsTick * 0.00035;
          let translateXPercent = pointerOffset.x;
          const translateYPercent = pointerOffset.y;

          if (isCurrent && isWiping) {
            scale = 1.12 - 0.08 * wipeProgress;
            translateXPercent = 2 * (1 - wipeProgress);
          } else if (isOutgoing && isWiping) {
            scale = 1.04 + 0.05 * wipeProgress;
            translateXPercent = -2 * wipeProgress;
          }

          return (
            <div
              key={slide.id}
              className="absolute inset-0"
              style={{
                zIndex: isCurrent ? 2 : 1,
                maskImage: isCurrent && isWiping ? wipeMask : undefined,
                WebkitMaskImage: isCurrent && isWiping ? wipeMask : undefined,
              }}
            >
              {/* Photo layer inset -3% */}
              <div
                className="absolute -inset-[3%] bg-cover bg-no-repeat will-change-transform"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundPosition: slide.objectPosition,
                  transform: `translate3d(${translateXPercent}%, ${translateYPercent}%, 0) scale(${scale})`,
                }}
              />

              {/* Dusk mauve & contrast scrim for crisp mobile & desktop legibility */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(44,30,38,0.68) 0%, rgba(72,52,60,0.34) 36%, rgba(44,30,38,0.12) 65%, transparent 100%)',
                }}
              />

              {/* DESKTOP Giant Frosted Title inside the slide so it wipes with the photo */}
              <div
                className={`hidden sm:block absolute pointer-events-none max-w-[72vw] ${
                  slide.isTwoLine
                    ? 'left-[7vw] top-[calc(74px+5vh)]'
                    : 'left-[2.6vw] top-[calc(74px+3.2vh)]'
                }`}
              >
                <h1
                  className={`font-sans-ui font-bold uppercase tracking-[-0.02em] ${
                    slide.isTwoLine
                      ? 'text-[9.2vw] leading-[0.95]'
                      : 'text-[8.1vw] leading-[0.9]'
                  }`}
                >
                  {slide.titleLines.map((line, lineIdx) => (
                    <span key={lineIdx} className="block">
                      {line.split(' ').map((word, wordIdx) => {
                        const globalWordIdx = lineIdx * 3 + wordIdx;
                        return (
                          <span
                            key={wordIdx}
                            className="inline-block overflow-hidden mr-[0.22em] align-bottom"
                          >
                            <span
                              className="inline-block hero-frosted-word will-change-transform"
                              style={{
                                transform: introReady
                                  ? 'translateY(0%)'
                                  : 'translateY(105%)',
                                transition: `transform 1.15s cubic-bezier(0.16, 1, 0.3, 1) ${globalWordIdx * 90}ms`,
                              }}
                            >
                              {word}
                            </span>
                          </span>
                        );
                      })}
                    </span>
                  ))}
                </h1>
              </div>
            </div>
          );
        })}
      </div>

      {/* Traveling Blush-White Mist Band along the Wipe Edge */}
      {isWiping && (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 z-[5] w-[34vw] pointer-events-none blur-[10px]"
          style={{
            right: `${mistBandRightPercent}%`,
            transform: 'translateX(50%)',
            opacity: mistBandOpacity,
            background:
              'radial-gradient(ellipse at center, rgba(255,236,226,0.78) 0%, rgba(255,236,226,0.32) 45%, transparent 75%)',
          }}
        />
      )}

      {/* Volumetric Drifting Clouds */}
      <div
        aria-hidden="true"
        className="absolute -left-[4%] -right-[4%] -bottom-[6%] h-[78%] z-[7] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${cloudRiseY}px, 0) scale(${cloudScale})`,
          mixBlendMode: 'screen',
          maskImage: 'linear-gradient(180deg, transparent 0%, black 38%, black 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 38%, black 100%)',
        }}
      >
        <div
          className="absolute inset-0 cloud-drift-front"
          style={{
            background: `
              radial-gradient(60% 45% at 22% 86%, rgba(255,248,242,0.72) 0%, rgba(255,244,235,0.28) 45%, transparent 78%),
              radial-gradient(55% 42% at 54% 92%, rgba(255,250,246,0.8) 0%, rgba(255,242,232,0.32) 48%, transparent 76%),
              radial-gradient(52% 40% at 82% 84%, rgba(255,246,238,0.68) 0%, rgba(255,240,228,0.22) 50%, transparent 78%)
            `,
          }}
        />
        <div
          className="absolute inset-0 opacity-85 cloud-drift-back"
          style={{
            background: `
              radial-gradient(58% 44% at 32% 78%, rgba(255,245,238,0.58) 0%, rgba(255,238,226,0.2) 50%, transparent 78%),
              radial-gradient(50% 38% at 72% 80%, rgba(255,249,244,0.64) 0%, rgba(255,240,228,0.22) 48%, transparent 76%)
            `,
          }}
        />
      </div>

      {/* Top Scroll-Activated Cloud Veil */}
      <div
        aria-hidden="true"
        className="absolute -left-[4%] -right-[4%] -top-[30%] h-[80%] z-[7] pointer-events-none will-change-transform"
        style={{
          opacity: topCloudOpacity,
          transform: `translate3d(0, ${-scrollY * 0.25}px, 0)`,
          mixBlendMode: 'screen',
          maskImage: 'linear-gradient(0deg, transparent 0%, black 40%, black 100%)',
          WebkitMaskImage: 'linear-gradient(0deg, transparent 0%, black 40%, black 100%)',
          background:
            'radial-gradient(65% 55% at 45% 55%, rgba(255,245,236,0.75) 0%, rgba(255,240,228,0.3) 50%, transparent 80%)',
        }}
      />

      {/* Seamless Bottom Peach Fade into Page Background (#f7d9c6) */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-[42%] sm:h-[46%] z-[8] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(247,217,198,0) 0%, rgba(247,217,198,0.45) 45%, rgba(247,217,198,0.92) 82%, #f7d9c6 100%)',
        }}
      />

      {/* DESKTOP Right Rail: Concentric Rings, Circular Thumbnails, Connector & Caption */}
      <div
        className="hidden sm:block absolute inset-0 z-[9] pointer-events-none"
        style={{
          opacity: railOpacity,
          transform: `translate3d(0, ${railOffsetY}px, 0)`,
        }}
      >
        <div
          className="absolute rounded-full border-[1.6px] border-white/50 pointer-events-none"
          style={{
            width: `${innerRingRadius * 2}px`,
            height: `${innerRingRadius * 2}px`,
            left: `${railCenterX - innerRingRadius}px`,
            top: `${activeRect.centerY - innerRingRadius}px`,
            opacity: introReady ? 1 : 0,
            transition:
              'top 0.9s cubic-bezier(0.65,0,0.35,1), left 0.9s cubic-bezier(0.65,0,0.35,1), width 0.9s cubic-bezier(0.65,0,0.35,1), height 0.9s cubic-bezier(0.65,0,0.35,1), opacity 1s ease 0.3s',
          }}
        />

        <div
          className="absolute rounded-full border-[1.6px] border-white/50 pointer-events-none"
          style={{
            width: `${outerRingRadius * 2}px`,
            height: `${outerRingRadius * 2}px`,
            left: `${railCenterX - outerRingRadius}px`,
            top: `${activeRect.centerY - outerRingRadius}px`,
            opacity: introReady ? 1 : 0,
            transition:
              'top 0.9s cubic-bezier(0.65,0,0.35,1), left 0.9s cubic-bezier(0.65,0,0.35,1), width 0.9s cubic-bezier(0.65,0,0.35,1), height 0.9s cubic-bezier(0.65,0,0.35,1), opacity 1s ease 0.4s',
          }}
        />

        <div
          className="absolute rounded-full border border-white/55 pointer-events-none"
          style={{
            width: `${activeRect.size + 18}px`,
            height: `${activeRect.size + 18}px`,
            left: `${activeRect.left - 9}px`,
            top: `${activeRect.top - 9}px`,
            opacity: introReady ? 1 : 0,
            transition:
              'top 0.9s cubic-bezier(0.65,0,0.35,1), left 0.9s cubic-bezier(0.65,0,0.35,1), width 0.9s cubic-bezier(0.65,0,0.35,1), height 0.9s cubic-bezier(0.65,0,0.35,1), opacity 0.6s ease',
          }}
        />

        {RAIL_THUMB_ORDER.map((slideId, orderIdx) => {
          const slide = HERO_SLIDES[slideId];
          const rect = thumbRects[slideId];
          const isActive = slideId === activeSlide;

          return (
            <button
              key={slideId}
              type="button"
              onClick={() => triggerSlideChange(slideId)}
              aria-label={`View slide: ${slide.captionTitle}`}
              className="pointer-events-auto absolute rounded-full overflow-hidden border-[3px] border-white/92 shadow-[0_10px_26px_rgba(60,30,30,0.28)] hover:scale-[1.07] hover:shadow-[0_14px_34px_rgba(40,20,20,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f39419]"
              style={{
                width: `${rect.size}px`,
                height: `${rect.size}px`,
                left: `${rect.left}px`,
                top: `${rect.top}px`,
                transform: introReady ? 'scale(1)' : 'scale(0)',
                transition: `top 0.9s cubic-bezier(0.65,0,0.35,1), left 0.9s cubic-bezier(0.65,0,0.35,1), width 0.9s cubic-bezier(0.65,0,0.35,1), height 0.9s cubic-bezier(0.65,0,0.35,1), transform 0.7s cubic-bezier(0.16,1,0.3,1) ${introReady ? 0 : 350 + orderIdx * 140}ms, box-shadow 0.3s ease`,
              }}
            >
              <Image
                src={slide.image}
                alt={slide.thumbLabel}
                fill
                sizes="190px"
                referrerPolicy="no-referrer"
                className={`object-cover transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-90 hover:opacity-100'
                }`}
              />
            </button>
          );
        })}

        <div
          className="absolute h-[3px] rounded-full bg-white origin-right"
          style={{
            width: `${connectorWidth}px`,
            left: `${connectorLeftX}px`,
            top: `${activeRect.centerY - 1.5}px`,
            transform: captionVisible ? 'scaleX(1)' : 'scaleX(0)',
            transition:
              'top 0.9s cubic-bezier(0.65,0,0.35,1), left 0.9s cubic-bezier(0.65,0,0.35,1), transform 0.5s cubic-bezier(0.16,1,0.3,1)',
          }}
        />

        <div
          className="absolute flex items-center gap-4"
          style={{
            right: `${safeVw - connectorLeftX + 18}px`,
            top: `${activeRect.centerY}px`,
            transform: 'translateY(-50%)',
            transition: 'top 0.9s cubic-bezier(0.65,0,0.35,1)',
          }}
        >
          <div
            className="text-right text-white max-w-[260px]"
            style={{
              clipPath: captionVisible ? 'inset(0 0% 0 0%)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.9s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <h2 className="font-sans-ui font-light text-[clamp(26px,2.75vw,40px)] leading-[1.08] drop-shadow-[0_2px_12px_rgba(30,20,20,0.36)]">
              {HERO_SLIDES[activeSlide].captionTitle}
            </h2>
            <p className="mt-1.5 text-[clamp(12px,1vw,14.5px)] text-white/90 leading-[1.45] drop-shadow-[0_1px_8px_rgba(20,14,14,0.45)]">
              {HERO_SLIDES[activeSlide].captionDesc}
            </p>
          </div>

          <div
            className="w-[3px] rounded-full bg-white shrink-0 origin-top"
            style={{
              height: `${Math.max(84, safeVw * 0.065)}px`,
              transform: captionVisible ? 'scaleY(1)' : 'scaleY(0)',
              transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        </div>
      </div>

      {/* MOBILE-FIRST FOREGROUND FLOW (< 640px): Zero collisions, clean hierarchy, thumb-zone controls */}
      <div className="sm:hidden relative z-[14] flex-1 flex flex-col justify-between pt-[72px] pb-6 px-4 gap-5">
        {/* Top Hero Copy Block */}
        <div className="space-y-3 pt-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fbe7da] drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
            Gold Mine Group · Azerbaijan
          </p>

          <h1 className="font-sans-ui font-bold uppercase tracking-[-0.02em] text-[clamp(2.35rem,11.5vw,3.4rem)] leading-[0.94] text-balance">
            {HERO_SLIDES[activeSlide].titleLines.map((line, lineIdx) => (
              <span key={lineIdx} className="block">
                {line.split(' ').map((word, wordIdx) => (
                  <span
                    key={wordIdx}
                    className="inline-block overflow-hidden mr-[0.2em] align-bottom"
                  >
                    <span
                      className="inline-block hero-frosted-word will-change-transform"
                      style={{
                        transform: introReady ? 'translateY(0%)' : 'translateY(105%)',
                        transition: `transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${(lineIdx * 3 + wordIdx) * 70}ms`,
                      }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div className="flex items-start gap-3 pt-1 max-w-[34ch]">
            <span className="w-[2.5px] self-stretch min-h-[36px] rounded-full bg-[#f7c325] shrink-0" />
            <div>
              <p className="text-[15px] font-semibold text-white leading-tight drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                {HERO_SLIDES[activeSlide].captionTitle}
              </p>
              <p className="text-[13px] text-white/90 leading-[1.42] mt-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                {HERO_SLIDES[activeSlide].captionDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Thumb-Friendly Slide Switcher Row (Horizontal, zero overlap) */}
        <div className="flex items-center justify-between gap-3 py-1">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((slide) => {
              const isActive = slide.id === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => triggerSlideChange(slide.id)}
                  aria-label={`View slide: ${slide.captionTitle}`}
                  className="relative min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none"
                >
                  <span
                    className={`relative block rounded-full overflow-hidden border-2 transition-all duration-500 shadow-[0_8px_20px_rgba(40,20,20,0.32)] ${
                      isActive
                        ? 'w-[58px] h-[58px] border-white ring-2 ring-white/45 ring-offset-2 ring-offset-transparent scale-100'
                        : 'w-[44px] h-[44px] border-white/80 opacity-85 scale-95'
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.thumbLabel}
                      fill
                      sizes="60px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-right text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
            <div className="text-[11px] font-semibold tracking-wider uppercase text-white/75 tabular-nums">
              0{activeSlide + 1} / 0{HERO_SLIDES.length}
            </div>
            <div className="text-xs font-medium">{HERO_SLIDES[activeSlide].thumbLabel}</div>
          </div>
        </div>
      </div>

      {/* Search / Consultation Filter Bar: In-flow at bottom on mobile, absolute floating at bottom 20vh on sm+ */}
      <div
        ref={searchBarRef}
        className="relative z-[15] w-full px-4 pb-6 sm:px-0 sm:pb-0 sm:absolute sm:left-1/2 sm:w-[min(900px,calc(100%-32px))] sm:bottom-[calc(20vh+2px)] sm:-translate-x-1/2"
        style={{
          opacity: introReady ? 1 : 0,
          transition: 'opacity 0.9s ease 0.35s',
        }}
      >
        <div className="bg-white/[0.95] backdrop-blur-md rounded-[22px] sm:rounded-[26px] shadow-[0_18px_60px_rgba(120,70,60,0.16)] p-2.5 sm:px-3 sm:py-2 sm:h-[90px] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-1.5">
          {/* Mobile 2x2 grid + Desktop flex row */}
          <div className="grid grid-cols-2 sm:flex sm:flex-1 sm:items-center gap-1.5 sm:gap-1">
            {/* Field 1: Sector */}
            <button
              type="button"
              onClick={() => {
                setActiveField('sector');
                setOpenPopover((p) => (p === 'sector' ? null : 'sector'));
              }}
              className={`sm:flex-[1.35] text-left px-3 sm:px-4 py-2 sm:py-0 sm:h-[72px] rounded-[14px] transition-all duration-200 flex flex-col justify-center min-h-[56px] ${
                activeField === 'sector' || openPopover === 'sector'
                  ? 'bg-white shadow-[0_8px_24px_rgba(120,80,70,0.14)]'
                  : 'hover:bg-white/80'
              }`}
            >
              <span className="flex items-center gap-1.5 text-[14.5px] sm:text-[19px] font-medium text-[#1d1a1c] leading-tight whitespace-nowrap truncate">
                <MapPin className="w-4 h-4 shrink-0 text-[#5c5156]" strokeWidth={1.6} />
                <span className="truncate">
                  {filterState.category === 'All' ? 'Baku & Shirvan' : filterState.category}
                </span>
              </span>
              <span className="text-[11.5px] sm:text-[13px] text-[#8a7f83] pl-[22px] mt-0.5 truncate">
                Choose sector
              </span>
            </button>

            {/* Field 2: Visit / Consultation Start */}
            <button
              type="button"
              onClick={() => {
                setActiveField('checkin');
                setOpenPopover((p) => (p === 'calendar' && activeField === 'checkin' ? null : 'calendar'));
              }}
              className={`sm:flex-1 text-left px-3 sm:px-4 py-2 sm:py-0 sm:h-[72px] rounded-[14px] transition-all duration-200 flex flex-col justify-center min-h-[56px] ${
                activeField === 'checkin'
                  ? 'bg-white shadow-[0_8px_24px_rgba(120,80,70,0.14)]'
                  : 'hover:bg-white/80'
              }`}
            >
              <span className="flex items-center gap-1.5 text-[14.5px] sm:text-[19px] font-medium text-[#1d1a1c] leading-tight whitespace-nowrap">
                <Calendar className="w-4 h-4 shrink-0 text-[#5c5156]" strokeWidth={1.6} />
                <span>Consult</span>
              </span>
              <span className="text-[11.5px] sm:text-[13px] text-[#8a7f83] pl-[22px] mt-0.5 tabular-nums truncate">
                {formatShortDate(filterState.startDate)}
              </span>
            </button>

            {/* Field 3: Target Date */}
            <button
              type="button"
              onClick={() => {
                setActiveField('checkout');
                setOpenPopover('calendar');
              }}
              className={`sm:flex-1 text-left px-3 sm:px-4 py-2 sm:py-0 sm:h-[72px] rounded-[14px] transition-all duration-200 flex flex-col justify-center min-h-[56px] ${
                activeField === 'checkout'
                  ? 'bg-white shadow-[0_8px_24px_rgba(120,80,70,0.14)]'
                  : 'hover:bg-white/80'
              }`}
            >
              <span className="flex items-center gap-1.5 text-[14.5px] sm:text-[19px] font-medium text-[#1d1a1c] leading-tight whitespace-nowrap">
                <Calendar className="w-4 h-4 shrink-0 text-[#5c5156]" strokeWidth={1.6} />
                <span>Target</span>
              </span>
              <span className="text-[11.5px] sm:text-[13px] text-[#8a7f83] pl-[22px] mt-0.5 tabular-nums truncate">
                {formatShortDate(filterState.endDate)}
              </span>
            </button>

            {/* Field 4: Investors / Visitors */}
            <button
              type="button"
              onClick={() => {
                setActiveField('visitors');
                setOpenPopover((p) => (p === 'visitors' ? null : 'visitors'));
              }}
              className={`sm:flex-1 text-left px-3 sm:px-4 py-2 sm:py-0 sm:h-[72px] rounded-[14px] transition-all duration-200 flex flex-col justify-center min-h-[56px] ${
                activeField === 'visitors' || openPopover === 'visitors'
                  ? 'bg-white shadow-[0_8px_24px_rgba(120,80,70,0.14)]'
                  : 'hover:bg-white/80'
              }`}
            >
              <span className="flex items-center gap-1.5 text-[14.5px] sm:text-[19px] font-medium text-[#1d1a1c] leading-tight whitespace-nowrap">
                <Users className="w-4 h-4 shrink-0 text-[#5c5156]" strokeWidth={1.6} />
                <span>Investors</span>
              </span>
              <span className="text-[11.5px] sm:text-[13px] text-[#8a7f83] pl-[22px] mt-0.5 tabular-nums truncate">
                {filterState.investors} {filterState.investors === 1 ? 'principal' : 'principals'}
              </span>
            </button>
          </div>

          {/* Send / Explore CTA Button */}
          <button
            type="button"
            onClick={() => {
              setOpenPopover(null);
              onSearchSubmit();
            }}
            aria-label="Explore matching opportunities"
            className="w-full sm:w-[46px] h-[48px] sm:h-[46px] rounded-[12px] sm:rounded-[11px] bg-[#1d1a1c] text-white flex items-center justify-center gap-2 shrink-0 sm:mr-2 transition-transform duration-200 hover:scale-[1.02] sm:hover:scale-110 sm:hover:-rotate-[8deg] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f39419]"
          >
            <Send className="w-4 h-4" strokeWidth={1.8} />
            <span className="sm:hidden text-sm font-semibold">Explore Baku Opportunities</span>
          </button>
        </div>

        {/* DESKTOP Dropdown Popovers (hidden on mobile; mobile uses Bottom Sheet below) */}
        {openPopover && (
          <div
            className={`hidden sm:block mt-3 bg-white rounded-[18px] shadow-[0_24px_64px_rgba(80,45,35,0.22)] p-4 animate-in fade-in slide-in-from-top-2 duration-200 ${
              openPopover === 'sector'
                ? 'w-[360px]'
                : openPopover === 'calendar'
                  ? 'ml-[220px] w-[300px]'
                  : 'ml-auto mr-[60px] w-[320px]'
            }`}
          >
            {renderPopoverBody()}
          </div>
        )}
      </div>

      {/* MOBILE Bottom Sheet Modal for Popovers (Never clips on small screens!) */}
      {openPopover && (
        <div className="sm:hidden fixed inset-0 z-[80]">
          <div
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setOpenPopover(null)}
          />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[26px] p-5 pb-7 shadow-[0_-16px_50px_rgba(20,10,10,0.25)] max-h-[82svh] overflow-y-auto">
            <div className="w-10 h-1.5 rounded-full bg-[#1d1a1c]/15 mx-auto mb-3" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-[#1d1a1c]">
                {openPopover === 'sector'
                  ? 'Choose Investment Sector'
                  : openPopover === 'calendar'
                    ? 'Select Consultation Dates'
                    : 'Investors & Share Units'}
              </span>
              <button
                type="button"
                aria-label="Close panel"
                onClick={() => setOpenPopover(null)}
                className="w-10 h-10 rounded-full bg-[#fdf0e7] flex items-center justify-center text-[#1d1a1c]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {renderPopoverBody()}

            <button
              type="button"
              onClick={() => setOpenPopover(null)}
              className="mt-4 w-full min-h-[48px] rounded-xl bg-[#1d1a1c] text-white text-sm font-semibold"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

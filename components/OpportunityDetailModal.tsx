'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Heart,
  ChevronRight,
  Star,
  Minus,
  Plus,
  Building2,
  ShieldCheck,
  FileCheck2,
  Landmark,
  Compass,
  Headphones,
  Check,
  ArrowLeft,
} from 'lucide-react';
import {
  GOLDMINE_LOGO_SRC,
  OPPORTUNITIES,
  OpportunityItem,
  REVIEW_AVATARS,
} from '@/lib/data';
import OpportunityCard from './OpportunityCard';

interface OpportunityDetailModalProps {
  item: OpportunityItem;
  originRect: DOMRect | null;
  startDate: Date | null;
  endDate: Date | null;
  initialInvestors: number;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectSimilar: (item: OpportunityItem, rect: DOMRect) => void;
  onClose: () => void;
  onOpenContactForm: (subject: string) => void;
}

const HIGHLIGHT_ICONS = {
  building: Building2,
  shield: ShieldCheck,
  file: FileCheck2,
  landmark: Landmark,
  compass: Compass,
  headphones: Headphones,
};

function formatDateLabel(date: Date | null, fallback: string): string {
  if (!date) return fallback;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function OpportunityDetailModal({
  item,
  originRect,
  startDate,
  endDate,
  initialInvestors,
  savedIds,
  onToggleSave,
  onSelectSimilar,
  onClose,
  onOpenContactForm,
}: OpportunityDetailModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const targetImageRef = useRef<HTMLDivElement>(null);

  const [pageFadeIn, setPageFadeIn] = useState(false);
  const [contentReveal, setContentReveal] = useState(false);
  const [flightDone, setFlightDone] = useState(!originRect);
  const [flightStyle, setFlightStyle] = useState<React.CSSProperties | null>(null);

  const [activePhoto, setActivePhoto] = useState(item.image);
  const [investors, setInvestors] = useState(initialInvestors);
  const [booked, setBooked] = useState(false);

  // Escape key closes modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  // Shared-element 900ms photo flight
  useLayoutEffect(() => {
    const fadeTimer = requestAnimationFrame(() => setPageFadeIn(true));
    const revealTimer = setTimeout(() => setContentReveal(true), 250);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!originRect || !targetImageRef.current || reduced) {
      setFlightDone(true);
      return () => {
        cancelAnimationFrame(fadeTimer);
        clearTimeout(revealTimer);
      };
    }

    setFlightDone(false);
    const targetRect = targetImageRef.current.getBoundingClientRect();

    setFlightStyle({
      position: 'fixed',
      top: `${originRect.top}px`,
      left: `${originRect.left}px`,
      width: `${originRect.width}px`,
      height: `${originRect.height}px`,
      borderRadius: '12px',
      zIndex: 70,
      pointerEvents: 'none',
      overflow: 'hidden',
      boxShadow: '0 22px 50px rgba(80,45,35,0.28)',
      transition:
        'top 900ms cubic-bezier(0.65,0,0.35,1), left 900ms cubic-bezier(0.65,0,0.35,1), width 900ms cubic-bezier(0.65,0,0.35,1), height 900ms cubic-bezier(0.65,0,0.35,1), border-radius 900ms cubic-bezier(0.65,0,0.35,1)',
    });

    const flyRaf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlightStyle((prev) =>
          prev
            ? {
                ...prev,
                top: `${targetRect.top}px`,
                left: `${targetRect.left}px`,
                width: `${targetRect.width}px`,
                height: `${targetRect.height}px`,
                borderRadius: '10px',
              }
            : null
        );
      });
    });

    const landTimer = setTimeout(() => {
      setFlightDone(true);
      setFlightStyle(null);
    }, 920);

    return () => {
      cancelAnimationFrame(fadeTimer);
      cancelAnimationFrame(flyRaf);
      clearTimeout(revealTimer);
      clearTimeout(landTimer);
    };
  }, [item.id, originRect]);

  const similarItems = OPPORTUNITIES.filter((o) => o.id !== item.id).slice(0, 4);
  const isSaved = savedIds.includes(item.id);

  return (
    <div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} details`}
      className={`fixed inset-0 z-40 overflow-y-auto bg-white transition-opacity duration-[550ms] ${
        pageFadeIn ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Shared-element floating image clone during 900ms flight */}
      {flightStyle && !flightDone && (
        <div style={flightStyle}>
          <Image
            src={item.image}
            alt=""
            fill
            sizes="50vw"
            referrerPolicy="no-referrer"
            style={{ objectPosition: item.objectPosition || 'center center' }}
            className="object-cover"
          />
        </div>
      )}

      {/* Top 290px Sunset Peach Band */}
      <div className="relative bg-gradient-to-b from-[#f7d9c6] via-[#f7d9c6] to-white pt-[74px] lg:pt-[96px]">
        <div className="px-4 sm:px-6 lg:px-[clamp(20px,9.5vw,170px)] pb-16">
          {/* Mobile quick back + Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-[12.5px] font-medium text-[#1d1a1c]"
            >
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 hover:underline font-semibold min-h-[36px] pr-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#8a7f83]" />
              <button
                type="button"
                onClick={onClose}
                className="hover:underline text-[#5c5156]"
              >
                Opportunities
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#8a7f83]" />
              <span className="text-[#5c5156]">{item.category}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#8a7f83]" />
              <span className="text-[#8a7f83] truncate max-w-[220px] sm:max-w-none">
                {item.name}, {item.area}
              </span>
            </nav>
          </div>

          {/* 2-Column Main Detail Split (1.18fr / 1fr on desktop, stacked <= 1000px) */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_1fr] gap-8 lg:gap-12 items-start mt-2">
            {/* Left Column: Main Photo + 3 Interior/Site Thumbnails */}
            <div>
              <div
                ref={targetImageRef}
                className="relative aspect-[512/445] w-full rounded-[10px] overflow-hidden bg-[#f7d9c6]/40 shadow-[0_18px_46px_rgba(90,50,40,0.14)]"
              >
                <Image
                  src={activePhoto}
                  alt={item.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  referrerPolicy="no-referrer"
                  style={{
                    opacity: flightDone ? 1 : 0,
                    objectPosition: item.objectPosition || 'center center',
                  }}
                  className="object-cover transition-opacity duration-300"
                />

                <button
                  type="button"
                  onClick={() => onToggleSave(item.id)}
                  aria-label={isSaved ? 'Remove from shortlist' : 'Shortlist opportunity'}
                  className="absolute top-4 right-4 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/90 shadow-md hover:scale-105 transition-transform"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isSaved ? 'fill-[#ff4d5e] text-[#ff4d5e]' : 'text-[#1d1a1c]'
                    }`}
                    strokeWidth={1.8}
                  />
                </button>
              </div>

              {/* Three Square Interior / Site Thumbnails */}
              <div className="grid grid-cols-3 gap-4 mt-4">
                {item.gallery.map((thumbUrl, tIdx) => {
                  const isSelected = activePhoto === thumbUrl;
                  return (
                    <button
                      key={tIdx}
                      type="button"
                      onClick={() => setActivePhoto(thumbUrl)}
                      className={`relative aspect-square rounded-[10px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f39419] ${
                        isSelected ? 'ring-2 ring-[#f39419] ring-offset-2' : ''
                      }`}
                    >
                      <Image
                        src={thumbUrl}
                        alt={`${item.name} view ${tIdx + 1}`}
                        fill
                        sizes="200px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                      {tIdx === 2 && (
                        <div className="absolute inset-0 bg-[#1d1a1c]/55 flex items-center justify-center text-white text-lg font-semibold tabular-nums">
                          +9
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Title, Advisor, Description, Booking Card, Track Record, Services */}
            <div className="flex flex-col gap-6">
              <div
                style={{
                  opacity: contentReveal ? 1 : 0,
                  transform: contentReveal ? 'translateY(0)' : 'translateY(26px)',
                  transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1) 0ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) 0ms',
                }}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#c98f2b] mb-1.5">
                  Opportunity {item.indexLabel} · {item.category}
                </p>
                <h1 className="font-serif-display text-[clamp(32px,3.2vw,42px)] leading-[1.12] text-[#1d1a1c]">
                  {item.name}
                </h1>
                <div className="mt-3 flex items-center gap-2.5 text-sm text-[#5c5156]">
                  <span>Coordinated by</span>
                  <Image
                    src={GOLDMINE_LOGO_SRC}
                    alt="Goldmine"
                    width={96}
                    height={28}
                    referrerPolicy="no-referrer"
                    className="h-5 w-auto object-contain"
                  />
                  <span className="font-semibold text-[#1d1a1c] truncate">
                    {item.advisorName}
                  </span>
                </div>
              </div>

              <div
                style={{
                  opacity: contentReveal ? 1 : 0,
                  transform: contentReveal ? 'translateY(0)' : 'translateY(26px)',
                  transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1) 70ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) 70ms',
                }}
              >
                <h2 className="font-serif-display text-xl text-[#1d1a1c] mb-2">
                  About {item.name}
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#5c5156]">
                  {item.detailDescription}
                </p>
              </div>

              {/* White Consultation & Booking Card */}
              <div
                style={{
                  opacity: contentReveal ? 1 : 0,
                  transform: contentReveal ? 'translateY(0)' : 'translateY(26px)',
                  transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1) 140ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) 140ms',
                }}
                className="bg-white rounded-[18px] p-5 sm:p-6 shadow-[0_14px_46px_rgba(90,50,40,0.12)] border border-[#1d1a1c]/[0.06]"
              >
                <div className="flex items-baseline justify-between gap-2 mb-4">
                  <div className="tabular-nums">
                    <span className="text-[26px] font-bold text-[#1d1a1c]">
                      {item.priceLabel}
                    </span>
                    <span className="text-sm text-[#8a7f83] ml-1">{item.priceUnit}</span>
                  </div>
                  <span className="text-xs font-medium text-[#5c5156]">
                    {item.minInvestment}
                  </span>
                </div>

                {/* Dates Box */}
                <div className="grid grid-cols-2 rounded-xl bg-[#f7f4f2] p-3 gap-3 mb-4">
                  <div className="border-r border-[#1d1a1c]/10 pr-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7f83]">
                      Consultation Date
                    </div>
                    <div className="text-sm font-semibold text-[#1d1a1c] mt-0.5 tabular-nums">
                      {formatDateLabel(startDate, 'Dec 22, 2026')}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7f83]">
                      Target Launch
                    </div>
                    <div className="text-sm font-semibold text-[#1d1a1c] mt-0.5 tabular-nums">
                      {formatDateLabel(endDate, 'Dec 27, 2026')}
                    </div>
                  </div>
                </div>

                {/* Principals / Investors Stepper */}
                <div className="flex items-center justify-between py-2 mb-5">
                  <div>
                    <div className="text-sm font-semibold text-[#1d1a1c]">
                      Principals / Investors
                    </div>
                    <div className="text-xs text-[#8a7f83]">
                      Briefing attendees in Islamabad, Karachi or Baku
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Decrease principals"
                      onClick={() => setInvestors((v) => Math.max(1, v - 1))}
                      className="w-9 h-9 rounded-full border border-[#1d1a1c]/20 flex items-center justify-center hover:border-[#1d1a1c]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center text-sm font-semibold tabular-nums">
                      {investors}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase principals"
                      onClick={() => setInvestors((v) => Math.min(12, v + 1))}
                      className="w-9 h-9 rounded-full border border-[#1d1a1c]/20 flex items-center justify-center hover:border-[#1d1a1c]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Primary Orange Book Now / Consultation Pill */}
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className={`w-full min-h-[48px] rounded-full font-semibold text-[15px] text-white flex items-center justify-center gap-2 transition-all duration-300 shadow-md active:scale-[0.99] ${
                    booked
                      ? 'bg-[#2a8c57] shadow-[#2a8c57]/20'
                      : 'bg-[#f39419] hover:bg-[#df8512] shadow-[#f39419]/25'
                  }`}
                >
                  {booked ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Consultation Booked</span>
                    </>
                  ) : (
                    <span>Book Consultation Now</span>
                  )}
                </button>
              </div>

              {/* Rating & Partner Track Record Hairline Row */}
              <div
                style={{
                  opacity: contentReveal ? 1 : 0,
                  transform: contentReveal ? 'translateY(0)' : 'translateY(26px)',
                  transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1) 210ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) 210ms',
                }}
                className="py-4 border-y border-[#1d1a1c]/10 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-[#1d1a1c] tabular-nums">
                      {item.rating}
                    </span>
                    <span className="text-xs text-[#8a7f83] tabular-nums">
                      ({item.reviewCount} investor briefings)
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#ff4d5e] text-[#ff4d5e]" />
                    ))}
                  </div>
                </div>

                <div className="flex items-center -space-x-2.5">
                  {REVIEW_AVATARS.map((src, idx) => (
                    <div
                      key={idx}
                      className="relative w-[38px] h-[38px] rounded-full overflow-hidden border-2 border-white shadow-sm"
                    >
                      <Image
                        src={src}
                        alt="Baku project site"
                        fill
                        sizes="38px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenContactForm(item.name)}
                  className="min-h-[40px] px-4 py-1.5 rounded-full border border-[#1d1a1c]/30 text-xs font-semibold text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors"
                >
                  Speak With Advisor
                </button>
              </div>

              {/* 3x2 Structured Services / Highlights */}
              <div
                style={{
                  opacity: contentReveal ? 1 : 0,
                  transform: contentReveal ? 'translateY(0)' : 'translateY(26px)',
                  transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1) 280ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) 280ms',
                }}
              >
                <h3 className="font-serif-display text-lg text-[#1d1a1c] mb-3.5">
                  Coordinated Support Included
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {item.highlights.map((h) => {
                    const Icon = HIGHLIGHT_ICONS[h.icon];
                    return (
                      <div key={h.label} className="flex items-start gap-2.5">
                        <Icon className="w-4 h-4 text-[#c98f2b] shrink-0 mt-0.5" strokeWidth={1.6} />
                        <div>
                          <div className="text-[13px] font-semibold text-[#1d1a1c] leading-tight">
                            {h.label}
                          </div>
                          <div className="text-[11.5px] text-[#8a7f83] mt-0.5">
                            {h.detail}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Similar Opportunities Row */}
          <div className="mt-16 sm:mt-20 pt-10 border-t border-[#1d1a1c]/10">
            <h2 className="font-serif-display text-[clamp(24px,2.4vw,34px)] text-[#1d1a1c] mb-7">
              Similar Opportunities in Azerbaijan
            </h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-[clamp(14px,2.2vw,30px)] pb-16 lg:pb-8">
              {similarItems.map((sim, idx) => (
                <OpportunityCard
                  key={sim.id}
                  item={sim}
                  index={idx}
                  isSaved={savedIds.includes(sim.id)}
                  onToggleSave={onToggleSave}
                  onSelect={onSelectSimilar}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

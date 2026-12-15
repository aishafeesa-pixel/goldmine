'use client';

import { useEffect, useRef, useState } from 'react';
import { OpportunityCategory, OpportunityItem } from '@/lib/data';
import OpportunityCard from './OpportunityCard';

interface OpportunitiesGridProps {
  opportunities: OpportunityItem[];
  activeCategory: OpportunityCategory;
  onCategoryChange: (cat: OpportunityCategory) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectOpportunity: (item: OpportunityItem, rect: DOMRect) => void;
}

const CATEGORIES: OpportunityCategory[] = [
  'All',
  'Business',
  'Real Estate',
  'Agriculture',
  'Transport',
];

export default function OpportunitiesGrid({
  opportunities,
  activeCategory,
  onCategoryChange,
  savedIds,
  onToggleSave,
  onSelectOpportunity,
}: OpportunitiesGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filtered =
    activeCategory === 'All'
      ? opportunities
      : opportunities.filter((item) => item.category === activeCategory);

  return (
    <section
      id="opportunities"
      ref={sectionRef}
      className="relative z-20 pt-2 sm:pt-0 sm:-mt-[16vh] px-4 sm:px-6 lg:px-[clamp(20px,9.5vw,170px)] pb-16 sm:pb-24"
    >
      {/* Heading & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-9">
        <div>
          <p className="text-xs sm:text-sm font-medium text-[#5c5156] mb-1.5">
            Gold Mine Group · Curated Azerbaijan Portfolio
          </p>
          <h2 className="font-serif-display text-[clamp(28px,3.1vw,40px)] leading-[1.15] text-[#1d1a1c] text-balance">
            Recommended Places &amp; Opportunities
          </h2>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          <div
            role="tablist"
            aria-label="Filter opportunities by sector"
            className="flex items-center flex-wrap gap-1.5 bg-white/55 backdrop-blur-sm p-1 rounded-full border border-[#1d1a1c]/[0.08]"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1d1a1c] text-white shadow-sm'
                      : 'text-[#5c5156] hover:text-[#1d1a1c]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {activeCategory !== 'All' && (
            <button
              type="button"
              onClick={() => onCategoryChange('All')}
              className="min-h-[40px] px-5 py-1.5 rounded-[20px] border-[1.4px] border-[#1d1a1c] text-[13px] font-semibold text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors whitespace-nowrap"
            >
              See All
            </button>
          )}
        </div>
      </div>

      {/* 4x2 Desktop / 2-col Tablet / 1-2 col Mobile Card Grid */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-[clamp(14px,2.2vw,30px)]">
        {filtered.map((item, idx) => (
          <OpportunityCard
            key={item.id}
            item={item}
            index={idx}
            isSaved={savedIds.includes(item.id)}
            isVisible={inView}
            onToggleSave={onToggleSave}
            onSelect={onSelectOpportunity}
          />
        ))}
      </div>
    </section>
  );
}

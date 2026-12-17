'use client';

import { useState, useEffect, useCallback } from 'react';
import { MessageCircle } from 'lucide-react';
import { OPPORTUNITIES, OpportunityItem } from '@/lib/data';
import CustomCursor from './CustomCursor';
import Navbar from './Navbar';
import HeroSection, { SearchFilterState } from './HeroSection';
import OpportunitiesGrid from './OpportunitiesGrid';
import OpportunityDetailModal from './OpportunityDetailModal';
import CompanySections from './CompanySections';

const STORAGE_KEY = 'goldmine_baku_shortlist_v1';

export default function LandingExperience() {
  const [navSolid, setNavSolid] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [filterState, setFilterState] = useState<SearchFilterState>({
    category: 'All',
    startDate: new Date(2026, 11, 22),
    endDate: new Date(2026, 11, 27),
    investors: 2,
    greenhouseShares: 1,
  });

  const [selectedOpportunity, setSelectedOpportunity] = useState<OpportunityItem | null>(null);
  const [flightOriginRect, setFlightOriginRect] = useState<DOMRect | null>(null);
  const [preselectedSubject, setPreselectedSubject] = useState('');

  // Load saved shortlist asynchronously after mount
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setSavedIds(parsed);
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Track 30vh scroll threshold for navbar solid transition
  useEffect(() => {
    const checkScroll = () => {
      const threshold = (window.innerHeight || 900) * 0.3;
      setNavSolid((window.scrollY || 0) > threshold);
    };
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  // Lock body scroll while detail view is open
  useEffect(() => {
    if (selectedOpportunity) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedOpportunity]);

  const handleToggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleUpdateFilter = useCallback((next: Partial<SearchFilterState>) => {
    setFilterState((prev) => ({ ...prev, ...next }));
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setSelectedOpportunity(null);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const handleHomeClick = useCallback(() => {
    setSelectedOpportunity(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectOpportunity = useCallback((item: OpportunityItem, rect: DOMRect) => {
    setFlightOriginRect(rect);
    setSelectedOpportunity(item);
  }, []);

  const handleOpenContactFromDetail = useCallback(
    (subject: string) => {
      setPreselectedSubject(subject);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <CustomCursor />

      <Navbar
        isSolid={navSolid || Boolean(selectedOpportunity)}
        onHomeClick={handleHomeClick}
        onConsultClick={() => scrollToSection('contact')}
        onSectionClick={scrollToSection}
      />

      <main>
        <HeroSection
          filterState={filterState}
          onUpdateFilter={handleUpdateFilter}
          onSearchSubmit={() => scrollToSection('opportunities')}
        />

        <OpportunitiesGrid
          opportunities={OPPORTUNITIES}
          activeCategory={filterState.category}
          onCategoryChange={(cat) => handleUpdateFilter({ category: cat })}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectOpportunity={handleSelectOpportunity}
        />

        <CompanySections
          key={preselectedSubject || 'default'}
          preselectedSubject={preselectedSubject}
          onExploreClick={() => scrollToSection('opportunities')}
        />
      </main>

      {selectedOpportunity && (
        <OpportunityDetailModal
          key={selectedOpportunity.id}
          item={selectedOpportunity}
          originRect={flightOriginRect}
          startDate={filterState.startDate}
          endDate={filterState.endDate}
          initialInvestors={filterState.investors}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectSimilar={handleSelectOpportunity}
          onClose={() => setSelectedOpportunity(null)}
          onOpenContactForm={handleOpenContactFromDetail}
        />
      )}

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href="https://wa.me/923330105100"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+92 333 010 5100)"
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 h-[52px] px-3.5 sm:px-4 rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(20,100,50,0.34)] hover:bg-[#1ebe5d] hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d1a1c]"
      >
        <MessageCircle className="w-6 h-6 shrink-0 fill-white/20" strokeWidth={2} />
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap pr-0.5">
          WhatsApp
        </span>
      </a>
    </div>
  );
}

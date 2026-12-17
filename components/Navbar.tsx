'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { GOLDMINE_LOGO_SRC } from '@/lib/data';

interface NavbarProps {
  isSolid: boolean;
  onHomeClick: () => void;
  onConsultClick: () => void;
  onSectionClick: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Opportunities', id: 'opportunities' },
  { label: 'Who We Are', id: 'about' },
  { label: 'How It Works', id: 'journey' },
  { label: 'Contact Us', id: 'contact' },
];

export default function Navbar({
  isSolid,
  onHomeClick,
  onConsultClick,
  onSectionClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onSectionClick(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[56px] lg:h-[74px] flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-[clamp(20px,9.5vw,170px)] transition-all duration-500 ${
          isSolid
            ? 'bg-[#f7d9c6]/90 backdrop-blur-[14px] text-[#1d1a1c] border-b border-[#1d1a1c]/[0.08] shadow-[0_4px_24px_rgba(80,45,35,0.06)]'
            : 'bg-transparent text-white/95 border-b border-white/[0.28]'
        }`}
      >
        {/* Zone 1: Single clean Goldmine Developers logo wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onHomeClick();
          }}
          aria-label="Goldmine Developers Home"
          className="flex items-center shrink-0 min-h-[44px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f39419] rounded-md"
        >
          <Image
            src={GOLDMINE_LOGO_SRC}
            alt="Goldmine Developers (Pvt) Ltd."
            width={280}
            height={84}
            priority
            referrerPolicy="no-referrer"
            className="h-8 sm:h-9 lg:h-11 w-auto object-contain transition-[filter] duration-500"
            style={{
              filter: isSolid
                ? 'drop-shadow(0 1px 2px rgba(29,26,28,0.28))'
                : 'drop-shadow(0 2px 8px rgba(0,0,0,0.45))',
            }}
          />
        </button>

        {/* Zone 2: Concise single-line navigation links (Desktop >1000px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-[44px] text-[14.5px] font-medium tracking-[0.01em]"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="nav-wipe-link whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f39419] rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onConsultClick();
            }}
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-[9px] border-[1.5px] text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f39419] ${
              isSolid
                ? 'border-[#1d1a1c]/80 text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white'
                : 'border-white/75 text-white hover:bg-white hover:text-[#1d1a1c]'
            }`}
          >
            <span>Start Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[9px] border-[1.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f39419] ${
              isSolid
                ? 'border-[#1d1a1c]/25 text-[#1d1a1c] hover:bg-[#1d1a1c]/10'
                : 'border-white/40 text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile-first slide-down / thumb-reachable navigation sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/45 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-[56px] left-0 right-0 bg-[#fdf0e7] text-[#1d1a1c] border-b border-[#1d1a1c]/10 shadow-2xl px-5 py-6 flex flex-col gap-2">
            <p className="text-xs font-medium text-[#8a7f83] px-2 pb-1">
              Goldmine Developers · Invest in Baku
            </p>
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="w-full min-h-[48px] px-3 rounded-xl flex items-center justify-between text-left text-[16px] font-semibold text-[#1d1a1c] hover:bg-[#f7d9c6]/60 active:bg-[#f7d9c6] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#5c5156]" />
              </button>
            ))}

            <div className="pt-3 mt-2 border-t border-[#1d1a1c]/10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onConsultClick();
                }}
                className="w-full min-h-[48px] rounded-xl bg-[#f39419] text-white font-semibold text-[15px] flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform"
              >
                <span>Start Your Investment Journey</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+994517860786"
                className="w-full min-h-[44px] rounded-xl border border-[#1d1a1c]/15 text-[#1d1a1c] text-sm font-medium flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#c98f2b]" />
                <span className="tabular-nums">Baku Office: +994 517 860 786</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Heart, MapPin, Star } from 'lucide-react';
import { OpportunityItem } from '@/lib/data';

interface OpportunityCardProps {
  item: OpportunityItem;
  index: number;
  isSaved: boolean;
  isVisible?: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (item: OpportunityItem, imageRect: DOMRect) => void;
}

export default function OpportunityCard({
  item,
  index,
  isSaved,
  isVisible = true,
  onToggleSave,
  onSelect,
}: OpportunityCardProps) {
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const [popHeart, setPopHeart] = useState(false);

  const handleCardClick = () => {
    const rect = imageBoxRef.current?.getBoundingClientRect();
    if (rect) {
      onSelect(item, rect);
    }
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPopHeart(true);
    onToggleSave(item.id);
    setTimeout(() => setPopHeart(false), 300);
  };

  const colDelay = (index % 4) * 90;

  return (
    <article
      data-clickable="true"
      onClick={handleCardClick}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${colDelay}ms, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${colDelay}ms`,
      }}
      className="group relative cursor-pointer"
    >
      <div
        ref={imageBoxRef}
        className="relative aspect-[203/268] w-full rounded-[12px] overflow-hidden bg-[#2b2220] shadow-[0_12px_30px_rgba(110,60,50,0.16)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_44px_rgba(90,45,35,0.24)]"
      >
        <Image
          src={item.image}
          alt={`${item.name} in ${item.area}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          referrerPolicy="no-referrer"
          style={{ objectPosition: item.objectPosition || 'center center' }}
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
        />

        {/* Measured bottom darkening scrim for WCAG legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/28 to-black/10 pointer-events-none"
        />

        {/* Top row: Investment badge & Heart button */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          <div className="px-2.5 py-1.5 rounded-[6px] bg-white/[0.86] backdrop-blur-[6px] text-[#1d1a1c] text-[11.5px] font-semibold tabular-nums whitespace-nowrap shadow-sm">
            <span>{item.priceLabel}</span>
            <span className="text-[#1d1a1c]/60 font-medium">{item.priceUnit}</span>
          </div>

          <button
            type="button"
            onClick={handleHeartClick}
            aria-label={isSaved ? `Remove ${item.name} from shortlist` : `Shortlist ${item.name}`}
            className="min-h-[44px] min-w-[44px] -m-1.5 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f39419]"
          >
            <span
              className={`w-[32px] h-[32px] rounded-full bg-white/95 shadow-sm flex items-center justify-center transition-transform duration-300 ${
                popHeart ? 'scale-[1.35]' : 'scale-100 hover:scale-110'
              }`}
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isSaved ? 'fill-[#ff4d5e] text-[#ff4d5e]' : 'text-[#1d1a1c]'
                }`}
                strokeWidth={1.8}
              />
            </span>
          </button>
        </div>

        {/* Bottom-left metadata */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 text-white">
          <p className="text-[11px] font-medium text-white/75 tracking-wide mb-0.5 tabular-nums">
            {item.indexLabel} · {item.category}
          </p>
          <h3 className="text-[16px] font-semibold leading-snug text-white truncate">
            {item.name}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-[12px] text-white/85">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#f7c325]" strokeWidth={1.8} />
            <span className="truncate">{item.area}</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5" aria-label={`Rated ${item.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="w-3 h-3 fill-[#f7c325] text-[#f7c325]"
                />
              ))}
            </div>
            <span className="text-[12px] font-semibold text-white/95 tabular-nums">
              {item.rating}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

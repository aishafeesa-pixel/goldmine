'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const subscribeNoop = () => () => {};

function subscribeFinePointer(cb: () => void) {
  const mql = window.matchMedia('(hover: hover) and (pointer: fine)');
  mql.addEventListener('change', cb);
  return () => mql.removeEventListener('change', cb);
}

function getFinePointerSnapshot() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function getRecModeSnapshot() {
  return window.location.search.includes('rec');
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const enabled = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );
  const isRecMode = useSyncExternalStore(
    subscribeNoop,
    getRecModeSnapshot,
    () => false
  );

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add('custom-cursor-active');

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;

    const updatePos = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      rafId = 0;
    };

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const clickable = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"], [data-clickable="true"]')
      );
      setIsHovering(clickable);

      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePos);
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const baseSize = isRecMode ? 50 : 26;
  const hoverSize = isRecMode ? 58 : 38;
  const pressSize = isRecMode ? 62 : 44;
  const pressBorder = isRecMode ? 7 : 5;

  const size = isPressed ? pressSize : isHovering ? hoverSize : baseSize;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        marginLeft: `${-size / 2}px`,
        marginTop: `${-size / 2}px`,
        opacity: isVisible ? 1 : 0,
        backgroundColor: isPressed
          ? 'transparent'
          : isHovering
            ? 'rgba(72, 62, 68, 0.35)'
            : 'rgba(72, 62, 68, 0.55)',
        border: isPressed ? `${pressBorder}px solid rgba(20, 16, 18, 0.9)` : '0px solid transparent',
        transition:
          'width 0.25s cubic-bezier(0.16,1,0.3,1), height 0.25s cubic-bezier(0.16,1,0.3,1), margin 0.25s cubic-bezier(0.16,1,0.3,1), background-color 0.25s cubic-bezier(0.16,1,0.3,1), border 0.2s cubic-bezier(0.16,1,0.3,1), opacity 0.2s ease',
      }}
    />
  );
}

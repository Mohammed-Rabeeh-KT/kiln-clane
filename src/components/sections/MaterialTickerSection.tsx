import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TICKER_ITEMS = [
  'KILN-SMOKED TEAK',
  'WEDGED MORTISE & TENON',
  'OCTAGONAL RATTAN CANE',
  'MALABAR ROSEWOOD',
  'UNLACQUERED BRASS',
  '45-DAY SOLAR KILN',
] as const;

export function MaterialTickerSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !trackRef.current || !wrapperRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocityBoost = Math.min(2.6, Math.abs(self.getVelocity()) / 600);
          tween.timeScale(1 + velocityBoost);
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const lineContent = TICKER_ITEMS.join(' — ') + ' — ';

  return (
    <div
      ref={wrapperRef}
      aria-label="Signature Materials and Joinery"
      style={{
        width: '100%',
        overflow: 'hidden',
        borderBottom: '1px solid var(--hairline)',
        backgroundColor: 'var(--bg-surface)',
        padding: '0.95rem 0',
      }}
    >
      <div
        ref={trackRef}
        style={{
          display: 'flex',
          width: 'max-content',
          whiteSpace: 'nowrap',
          willChange: 'transform',
        }}
      >
        {[0, 1].map((dup) => (
          <span
            key={dup}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'var(--accent-brass)',
              paddingRight: '1.5rem',
            }}
          >
            {lineContent}
          </span>
        ))}
      </div>
    </div>
  );
}

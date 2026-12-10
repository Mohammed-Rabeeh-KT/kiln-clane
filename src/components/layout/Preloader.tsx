import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BRAND_IDENTITY,
  KilnClaneBrand,
} from '../brand/KilnClaneBrand.tsx';

const PRELOADER_SEEN_KEY = 'kiln-clane-preloader-seen';

export function Preloader() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      return window.sessionStorage.getItem(PRELOADER_SEEN_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const exitingRef = useRef(false);

  const dismiss = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    try {
      window.sessionStorage.setItem(PRELOADER_SEEN_KEY, '1');
    } catch {
      // Ignore storage access errors
    }
    window.setTimeout(() => {
      setVisible(false);
    }, 360);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const start = performance.now();
    const totalDuration = 720; // Fast < 1.1s total including exit
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(step);
      } else {
        dismiss();
      }
    };

    rafId = window.requestAnimationFrame(step);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, dismiss]);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      aria-label="Loading KILN & CLANE Atelier"
      onClick={dismiss}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#100402',
        color: '#FBEADB',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        clipPath: exiting ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)',
        transition: 'clip-path 340ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Subtle Drafting Grid Ticks */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '24px',
          border: '1px solid rgba(251, 234, 219, 0.08)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* 1px Architectural Drafting Crosshair Frame (46mm × 46mm) */}
        <div
          style={{
            position: 'relative',
            width: '156px',
            height: '156px',
            border: '1px solid rgba(251, 234, 219, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Corner Crosshair Ticks */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-5px',
              left: '-1px',
              width: '9px',
              height: '9px',
              borderTop: '1px solid #E69B5F',
              borderLeft: '1px solid #E69B5F',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-5px',
              right: '-1px',
              width: '9px',
              height: '9px',
              borderTop: '1px solid #E69B5F',
              borderRight: '1px solid #E69B5F',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-5px',
              left: '-1px',
              width: '9px',
              height: '9px',
              borderBottom: '1px solid #E69B5F',
              borderLeft: '1px solid #E69B5F',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-5px',
              right: '-1px',
              width: '9px',
              height: '9px',
              borderBottom: '1px solid #E69B5F',
              borderRight: '1px solid #E69B5F',
            }}
          />

          {/* 46mm × 46mm Micro-Ticks */}
          <span
            style={{
              position: 'absolute',
              top: '-18px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-mono)',
              fontSize: '9px',
              letterSpacing: '0.2em',
              color: '#8A7982',
              whiteSpace: 'nowrap',
            }}
          >
            46MM × 46MM
          </span>
          <span
            style={{
              position: 'absolute',
              bottom: '-18px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-mono)',
              fontSize: '9px',
              letterSpacing: '0.2em',
              color: '#8A7982',
              whiteSpace: 'nowrap',
            }}
          >
            {BRAND_IDENTITY.draftingCallouts.joineryAngle}
          </span>

          <KilnClaneBrand variant="monogram" height={84} />
        </div>

        <div
          style={{
            marginTop: '10px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#E69B5F',
          }}
        >
          {BRAND_IDENTITY.established}
        </div>

        {/* Hairline Progress Bar */}
        <div
          style={{
            width: '220px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: 'rgba(251, 234, 219, 0.16)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                bottom: 0,
                width: `${progress}%`,
                backgroundColor: '#E69B5F',
                transition: 'width 60ms linear',
              }}
            />
          </div>
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              color: '#8A7982',
            }}
          >
            <span>CALIBRATING</span>
            <span style={{ color: '#FBEADB' }}>
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

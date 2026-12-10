import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Custom Architectural Reticle Cursor
 * Renders a minimalist crosshair/reticle follower on desktop fine-pointer devices
 * that morphs into contextual micro-labels (INSPECT, ORBIT 3D, READ DOSSIER, OPEN).
 */
export function AtelierCursor() {
  const reticleRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !reticleRef.current) return;

    const el = reticleRef.current;
    const quickX = gsap.quickTo(el, 'x', { duration: 0.24, ease: 'power3.out' });
    const quickY = gsap.quickTo(el, 'y', { duration: 0.24, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setVisible(true);
      quickX(e.clientX);
      quickY(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setLabel(null);
        setInteractive(false);
        return;
      }

      const labeledEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (labeledEl) {
        setLabel(labeledEl.getAttribute('data-cursor'));
        setInteractive(true);
        return;
      }

      const clickableEl = target.closest('a, button, [role="button"], [role="tab"]');
      setLabel(null);
      setInteractive(Boolean(clickableEl));
    };

    const onPointerLeave = () => {
      setVisible(false);
      setLabel(null);
      setInteractive(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9995,
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        transform: 'translate3d(-50%, -50%, 0)',
        transition: 'opacity 180ms ease',
      }}
    >
      {label ? (
        <div
          style={{
            transform: 'translate(-50%, -50%)',
            padding: '5px 10px',
            border: '1px solid var(--accent-brass)',
            backgroundColor: 'var(--bg-elevated)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            color: 'var(--accent-brass)',
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </div>
      ) : (
        <div
          style={{
            transform: 'translate(-50%, -50%)',
            width: interactive ? '30px' : '18px',
            height: interactive ? '30px' : '18px',
            border: `1px solid ${
              interactive ? 'var(--accent-brass)' : 'var(--hairline-strong)'
            }`,
            position: 'relative',
            transition:
              'width 200ms cubic-bezier(0.22, 1, 0.36, 1), height 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '3px',
              height: '3px',
              backgroundColor: 'var(--accent-brass)',
              transform: 'translate(-50%, -50%)',
            }}
          />
        </div>
      )}
    </div>
  );
}

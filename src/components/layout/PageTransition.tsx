import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider.tsx';

gsap.registerPlugin(ScrollTrigger);

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Architectural Curtain Page Transition
 * Resets scroll to top on route change and animates a brief hairline curtain
 * reveal unless prefers-reduced-motion is active.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation();
  const { scrollTo } = useSmoothScroll();
  const curtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Scroll immediately to top on route navigation
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    scrollTo(0, 0);

    // Refresh ScrollTrigger measurements after route content mounts
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return () => window.clearTimeout(refreshId);
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !curtainRef.current || !contentRef.current) {
      return () => window.clearTimeout(refreshId);
    }

    const tl = gsap.timeline();
    tl.set(curtainRef.current, {
      display: 'flex',
      clipPath: 'inset(100% 0 0% 0)',
    })
      .to(curtainRef.current, {
        clipPath: 'inset(0% 0 0% 0)',
        duration: 0.26,
        ease: 'power3.inOut',
      })
      .fromTo(
        contentRef.current,
        { opacity: 0.2, y: 12 },
        { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' },
        '-=0.05'
      )
      .to(
        curtainRef.current,
        {
          clipPath: 'inset(0% 0 100% 0)',
          duration: 0.36,
          ease: 'power3.inOut',
          onComplete: () => {
            if (curtainRef.current) {
              curtainRef.current.style.display = 'none';
            }
          },
        },
        '<'
      );

    return () => {
      window.clearTimeout(refreshId);
      tl.kill();
    };
  }, [pathname, scrollTo]);

  return (
    <>
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 85,
          display: 'none',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#100402',
          borderTop: '1px solid #E69B5F',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#E69B5F',
          }}
        >
          KILN &amp; CLANE • ATELIER
        </span>
      </div>
      <div ref={contentRef}>{children}</div>
    </>
  );
}

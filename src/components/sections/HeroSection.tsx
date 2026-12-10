import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { type NormalizedArchivePiece } from '../../data/catalogAdapter.ts';
import { KilnClaneBrand } from '../brand/KilnClaneBrand.tsx';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider.tsx';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  flagshipPiece: NormalizedArchivePiece;
  onInspectFlagship: (code: string) => void;
}

const STUDIO_MATERIALS = [
  'Kiln-Smoked Teak',
  'Sun-Bleached Jackwood',
  'Malabar Rosewood',
  'Octagonal Rattan',
] as const;

export function HeroSection({
  flagshipPiece,
  onInspectFlagship,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-masked-line', {
        yPercent: 108,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.12,
      });

      gsap.from('.hero-fade-in', {
        y: 16,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        delay: 0.28,
      });

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.06 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        minHeight: 'calc(100svh - var(--nav-height))',
        borderBottom: '1px solid var(--hairline)',
        maxWidth: '1440px',
        margin: '0 auto',
        padding: 'clamp(1.5rem, 3vw, 2.75rem) clamp(1.25rem, 3.5vw, 3rem)',
        display: 'flex',
        alignItems: 'stretch',
      }}
    >
      <div className="hero-split-layout">
        {/* Left Architectural Editorial Column (46%) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '2.5rem',
            paddingTop: 'clamp(0.5rem, 2vw, 1.5rem)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem',
              justifyContent: 'center',
              flex: 1,
            }}
          >
            <div
              className="hero-fade-in"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-brass)',
              }}
            >
              KILN &amp; CLANE — ARCHITECTURAL TIMBER &amp; WOVEN
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.9rem, 5.4vw, 5.6rem)',
                fontWeight: 300,
                lineHeight: 0.98,
                letterSpacing: '-0.025em',
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              <span className="masked-line-wrap">
                <span className="masked-line hero-masked-line">
                  Solid Timber,
                </span>
              </span>
              <span className="masked-line-wrap">
                <span
                  className="masked-line hero-masked-line"
                  style={{ fontStyle: 'italic', color: 'var(--accent-brass)' }}
                >
                  Tensioned in Cane.
                </span>
              </span>
            </h1>

            <p
              className="hero-fade-in"
              style={{
                fontSize: 'var(--text-lead)',
                color: 'var(--ink-muted)',
                maxWidth: '44ch',
                margin: 0,
                lineHeight: 1.65,
              }}
            >
              Kiln-seasoned hardwoods, hand-cut mortise joinery, and octagonal
              rattan—built to order in limited studio runs.
            </p>

            {/* Clean Action Row */}
            <div
              className="hero-fade-in"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1.25rem',
                paddingTop: '0.25rem',
              }}
            >
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => scrollToSection('#atelier')}
                  style={{
                    padding: '14px 24px',
                    borderRadius: '0px',
                    border: '1px solid var(--accent-brass)',
                    backgroundColor: 'var(--accent-brass)',
                    color: 'var(--cta-ink)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  Inspect in 3D
                </button>
              </MagneticWrapper>

              <a
                href="#archive"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#archive');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '13px 20px',
                  borderRadius: '0px',
                  border: '1px solid var(--hairline-strong)',
                  color: 'var(--ink-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                <span>Explore Collection</span>
                <ArrowDown size={14} />
              </a>
            </div>
          </div>

          {/* Bottom Anchor Bar — Four Studio Materials */}
          <div
            className="hero-fade-in"
            style={{
              paddingTop: '1.15rem',
              borderTop: '1px solid var(--hairline)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              color: 'var(--ink-muted)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.45rem 0.85rem',
            }}
          >
            {STUDIO_MATERIALS.map((mat, idx) => (
              <span key={mat}>
                {mat}
                {idx < STUDIO_MATERIALS.length - 1 ? '  •' : ''}
              </span>
            ))}
          </div>
        </div>

        {/* Right Full-Bleed Gallery Frame (54%) */}
        <div
          className="hero-fade-in hero-gallery-frame"
          style={{
            border: '1px solid var(--hairline)',
            backgroundColor: 'var(--bg-surface)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'relative',
              flex: 1,
              minHeight: '380px',
              overflow: 'hidden',
              backgroundColor: '#100402',
            }}
          >
            <img
              ref={photoRef}
              src="/assets/atelier-showroom.jpg"
              alt="KILN & CLANE architectural timber and woven cane gallery showroom"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                willChange: 'transform',
              }}
            />

            {/* Top-Right Rotating Atelier Seal */}
            <div
              aria-hidden="true"
              className="hero-seal-orbit"
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                pointerEvents: 'none',
                opacity: 0.92,
              }}
            >
              <KilnClaneBrand variant="seal" height={72} />
            </div>
          </div>

          {/* Minimal Bottom Caption Bar (KC-01 Live Data) */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.9rem 1.15rem',
              borderTop: '1px solid var(--hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                color: 'var(--ink-muted)',
              }}
            >
              <strong style={{ color: 'var(--ink-primary)', fontWeight: 500 }}>
                {flagshipPiece.code}
              </strong>{' '}
              • {flagshipPiece.name} — {flagshipPiece.dimensions}
            </span>

            <button
              type="button"
              onClick={() => onInspectFlagship(flagshipPiece.code)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--accent-brass)',
              }}
            >
              <span>Configure</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .hero-split-layout {
          width: 100%;
          display: grid;
          grid-template-columns: 0.46fr 0.54fr;
          gap: clamp(2rem, 4vw, 4rem);
          align-items: stretch;
        }
        @keyframes hero-seal-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .hero-seal-orbit {
          animation: hero-seal-spin 36s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-seal-orbit {
            animation: none !important;
          }
        }
        @media (max-width: 960px) {
          .hero-split-layout {
            grid-template-columns: 1fr;
          }
          .hero-gallery-frame {
            min-height: 320px;
          }
        }
        @media (max-width: 640px) {
          .hero-seal-orbit img {
            height: 50px !important;
          }
          .hero-gallery-frame > div:first-child {
            min-height: 260px !important;
            aspect-ratio: 4 / 3;
          }
        }
      `}</style>
    </section>
  );
}

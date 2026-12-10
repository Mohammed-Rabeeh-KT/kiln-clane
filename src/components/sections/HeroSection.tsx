import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { type NormalizedArchivePiece } from '../../data/catalogAdapter.ts';
import {
  BRAND_IDENTITY,
  KilnClaneBrand,
} from '../brand/KilnClaneBrand.tsx';
import { ArchitecturalElevationSvg } from '../ui/ArchitecturalElevationSvg.tsx';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider.tsx';

interface HeroSectionProps {
  flagshipPiece: NormalizedArchivePiece;
  totalCount: number;
  onInspectFlagship: (code: string) => void;
}

export function HeroSection({
  flagshipPiece,
  totalCount,
  onInspectFlagship,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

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
        delay: 0.15,
      });
      gsap.from('.hero-fade-in', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        delay: 0.35,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        minHeight: 'calc(100svh - var(--nav-height))',
        position: 'relative',
        borderBottom: '1px solid var(--hairline)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.75rem, 3.5vw, 3.25rem) clamp(1.25rem, 3.5vw, 3rem)',
        maxWidth: '1440px',
        margin: '0 auto',
      }}
    >
      {/* Top Drafting Coordinate Bar */}
      <div
        className="hero-fade-in"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid var(--hairline)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          letterSpacing: '0.18em',
          color: 'var(--ink-muted)',
          textTransform: 'uppercase',
        }}
      >
        <span>46MM SLAB • 90° MORTISE-TENON JOINERY</span>
        <span>
          ARCHIVE ({String(totalCount).padStart(2, '0')}) • FORT KOCHI &amp;
          CALICUT ATELIER
        </span>
      </div>

      {/* Main 55% / 45% Asymmetric Composition */}
      <div className="hero-grid">
        {/* Left Editorial Column (55%) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '1.75rem',
          }}
        >
          <div
            className="hero-fade-in"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent-brass)',
            }}
          >
            COLLECTION 01 — ARCHITECTURAL TIMBER &amp; WOVEN CANE
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'var(--text-hero)',
              fontWeight: 300,
              lineHeight: 0.98,
              letterSpacing: '-0.025em',
              margin: 0,
              color: 'var(--ink-primary)',
            }}
          >
            <span className="masked-line-wrap">
              <span className="masked-line hero-masked-line">
                Timber cut by joinery.
              </span>
            </span>
            <span className="masked-line-wrap">
              <span
                className="masked-line hero-masked-line"
                style={{ fontStyle: 'italic', color: 'var(--accent-brass)' }}
              >
                Tensioned in cane.
              </span>
            </span>
          </h1>

          <p
            className="hero-fade-in"
            style={{
              fontSize: 'var(--text-lead)',
              color: 'var(--ink-muted)',
              maxWidth: '50ch',
              margin: 0,
              lineHeight: 1.65,
            }}
          >
            45-day solar-kiln seasoned Nilambur teak, jackwood, and Malabar
            rosewood—shaped to 46mm architectural tolerances, wedged with
            unlacquered brass pins, and hand-loomed with Western Ghats rattan.
          </p>

          {/* Dual Action Row */}
          <div
            className="hero-fade-in"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '1.25rem',
              paddingTop: '0.5rem',
            }}
          >
            <MagneticWrapper>
              <button
                type="button"
                onClick={() => scrollTo('#atelier', -76, 1.2)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '14px 24px',
                  borderRadius: '0px',
                  border: '1px solid var(--accent-brass)',
                  backgroundColor: 'var(--accent-brass)',
                  color: 'var(--cta-ink)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                <span>View 3D Atelier</span>
                <ArrowDown size={14} />
              </button>
            </MagneticWrapper>

            <a
              href="#bespoke"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#bespoke', -76, 1.2);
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
              <span>Private Commission</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Right Architectural Spotlight Stage (45%) */}
        <div
          className="hero-fade-in"
          style={{
            border: '1px solid var(--hairline)',
            backgroundColor: 'var(--bg-surface)',
            padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              borderBottom: '1px solid var(--hairline)',
              paddingBottom: '0.9rem',
            }}
          >
            <span style={{ color: 'var(--accent-brass)' }}>
              {flagshipPiece.code} • FLAGSHIP SILHOUETTE
            </span>
            <span>{flagshipPiece.seasoningSpec}</span>
          </div>

          {/* Elevation Plate with Rotating Atelier Seal */}
          <div
            style={{
              padding: '2rem 1rem',
              border: '1px solid var(--hairline)',
              backgroundColor: 'var(--bg-canvas)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              position: 'relative',
            }}
          >
            <div
              aria-hidden="true"
              className="hero-seal-orbit"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                opacity: 0.9,
                pointerEvents: 'none',
              }}
            >
              <KilnClaneBrand variant="seal" height={78} />
            </div>
            <ArchitecturalElevationSvg code={flagshipPiece.code} />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                color: 'var(--ink-muted)',
              }}
            >
              {flagshipPiece.dimensions}
            </span>
          </div>

          {/* Material-Provenance Preview Strip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.9rem',
              padding: '0.65rem 0.85rem',
              border: '1px solid var(--hairline)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            <img
              src={BRAND_IDENTITY.assets.timberEngravedPlaquePng}
              alt="Crafted Joinery Atelier engraved timber plaque"
              style={{
                width: '56px',
                height: '36px',
                objectFit: 'cover',
                border: '1px solid var(--hairline)',
                flexShrink: 0,
              }}
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-brass)',
                }}
              >
                {BRAND_IDENTITY.atelierTagline}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  color: 'var(--ink-muted)',
                }}
              >
                SOLAR-KILN SEASONED • NUMBERED BRASS PLAQUE
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                fontWeight: 400,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              {flagshipPiece.name}
            </h2>

            {/* Live Architectural Callout Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="hero-callout-tag">{flagshipPiece.seatSpec}</span>
              <span className="hero-callout-tag">{flagshipPiece.joinery}</span>
            </div>

            <div
              style={{
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--hairline)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--ink-muted)',
                  letterSpacing: '0.12em',
                }}
              >
                {flagshipPiece.defaultTimber}
              </span>
              <button
                type="button"
                onClick={() => onInspectFlagship(flagshipPiece.code)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-brass)',
                }}
              >
                <span>Inspect in 3D</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Signature Material Drafting Bar */}
      <div
        className="hero-fade-in"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid var(--hairline)',
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          letterSpacing: '0.18em',
          color: 'var(--ink-muted)',
          textTransform: 'uppercase',
        }}
      >
        <span>{BRAND_IDENTITY.signatureMaterials.join(' • ')}</span>
        <span style={{ color: 'var(--accent-brass)' }}>
          {BRAND_IDENTITY.draftingCallouts.moduleSpec} •{' '}
          {BRAND_IDENTITY.draftingCallouts.joineryAngle}
        </span>
      </div>

      <style>{`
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
        .hero-grid {
          display: grid;
          grid-template-columns: 1.22fr 1fr;
          gap: clamp(2rem, 4vw, 4.5rem);
          align-items: center;
          padding: clamp(2rem, 4vw, 3.5rem) 0;
        }
        .hero-callout-tag {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          padding: 5px 10px;
          border: 1px solid var(--hairline);
          color: var(--ink-muted);
          text-transform: uppercase;
        }
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

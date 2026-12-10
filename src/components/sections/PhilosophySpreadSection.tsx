import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_IDENTITY } from '../brand/KilnClaneBrand.tsx';

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySpreadSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current || !plateRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        plateRef.current,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4.5rem, 8vw, 7.5rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7.5rem)',
        borderBottom: '1px solid var(--hairline)',
      }}
    >
      <div className="philosophy-spread-grid">
        {/* Left 5fr Column: Engraved Timber Plaque + Marginalia */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'stretch',
          }}
        >
          <span className="editorial-marginalia">
            ESSAY 01 • MECHANICAL PERMANENCE
          </span>
          <div
            className="arch-frame"
            style={{
              flex: 1,
              backgroundColor: 'var(--bg-surface)',
              padding: 'clamp(1rem, 2vw, 1.75rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <div
              style={{
                overflow: 'hidden',
                border: '1px solid var(--hairline)',
                aspectRatio: '4 / 3',
                backgroundColor: '#100402',
              }}
            >
              <img
                ref={plateRef}
                src={BRAND_IDENTITY.assets.timberEngravedPlaquePng}
                alt="Kiln & Clane engraved timber joinery plaque"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid var(--hairline)',
                paddingTop: '0.85rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.64rem',
                letterSpacing: '0.16em',
                color: 'var(--ink-muted)',
                textTransform: 'uppercase',
              }}
            >
              <span>BEYPORE WHARF KILN</span>
              <span style={{ color: 'var(--accent-brass)' }}>8.2% MC EQUILIBRIUM</span>
            </div>
          </div>
        </div>

        {/* Right 7fr Column: Editorial Essay Preview */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '1.75rem',
            paddingLeft: 'clamp(0rem, 2vw, 2rem)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent-brass)',
            }}
          >
            01 / THE ATELIER PHILOSOPHY
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'var(--text-h1)',
              fontWeight: 300,
              lineHeight: 1.04,
              margin: 0,
              color: 'var(--ink-primary)',
            }}
          >
            Why Mechanical Timber Joinery Outlasts Concealed Screws.
          </h2>

          <p
            className="editorial-indent"
            style={{
              margin: 0,
              fontSize: 'var(--text-lead)',
              color: 'var(--ink-muted)',
              lineHeight: 1.75,
              maxWidth: '62ch',
            }}
          >
            Tropical hardwoods breathe across monsoon humidity and dry winter
            interiors. Concealed steel screws fight that seasonal expansion until
            fibers split. By wedging mortise-and-tenon shoulders with solid
            unlacquered brass pins and stabilizing slabs for 45 days in our solar
            kiln, each joint tightens with age rather than loosening.
          </p>

          <p
            style={{
              margin: 0,
              fontSize: 'var(--text-body)',
              color: 'var(--ink-muted)',
              lineHeight: 1.75,
              maxWidth: '62ch',
            }}
          >
            Paired with Western Ghats octagonal rattan cane—soaked, hand-loomed,
            and locked into routed perimeter spline grooves—every silhouette
            carries architectural tension without visual weight.
          </p>

          <div style={{ paddingTop: '0.5rem' }}>
            <Link to="/story" className="arch-link" data-cursor="READ DOSSIER">
              <span>Read Our Story &amp; Kiln Process</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .philosophy-spread-grid {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: clamp(2rem, 4.5vw, 4.5rem);
          align-items: center;
        }
        @media (max-width: 960px) {
          .philosophy-spread-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

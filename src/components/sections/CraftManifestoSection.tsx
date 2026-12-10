import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    code: '01 / KILN-SEASONED HARDWOODS',
    title: '45-Day Solar Kiln Equilibrium',
    copy: 'Sustainably sourced Nilambur teak, sun-bleached jackwood, and Malabar rosewood rested and solar-kiln stabilized to 8.2% moisture content for dimensional permanence across humid coastal and dry interior climates.',
  },
  {
    code: '02 / OCTAGONAL RATTAN WEAVE',
    title: 'Hand-Tensioned Cane Elasticity',
    copy: 'Hand-tensioned natural and smoked rattan cane panels woven in traditional 8-way octagonal lattices, offering breathable structural elasticity, acoustic warmth, and architectural shadow play.',
  },
  {
    code: '03 / EXPOSED BRASS & MORTISE JOINERY',
    title: 'Honest Mechanical Interlocks',
    copy: 'Wedged mortise-and-tenon joints, flush brass butterfly bowties, and turned unlacquered brass hardware engineered without concealed ferrous screws so every piece ages with honest patina.',
  },
] as const;

export function CraftManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.manifesto-masked-line', {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="craft-manifesto"
      ref={sectionRef}
      style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: 'clamp(4.5rem, 8vw, 7.5rem) clamp(1.25rem, 3.5vw, 3rem)',
      }}
    >
      <div
        style={{
          paddingBottom: '2.5rem',
          borderBottom: '1px solid var(--hairline)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--accent-brass)',
          }}
        >
          ATELIER MANIFESTO — MATERIAL DISCIPLINE
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'var(--text-h1)',
            fontWeight: 300,
            lineHeight: 1.02,
            margin: 0,
            color: 'var(--ink-primary)',
          }}
        >
          <span className="masked-line-wrap">
            <span className="masked-line manifesto-masked-line">
              Built Without Concealed Shortcuts.
            </span>
          </span>
        </h2>
      </div>

      {/* Asymmetric 3-Column Architectural Grid */}
      <div className="manifesto-grid">
        {PILLARS.map((pillar, idx) => (
          <article
            key={pillar.code}
            className="manifesto-pillar"
            style={{
              padding: 'clamp(1.75rem, 3vw, 2.75rem) 0',
              paddingRight: idx < 2 ? 'clamp(1.25rem, 2.5vw, 2.5rem)' : 0,
              paddingLeft: idx > 0 ? 'clamp(1.25rem, 2.5vw, 2.5rem)' : 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                color: 'var(--accent-brass)',
              }}
            >
              {pillar.code}
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.65rem',
                fontWeight: 400,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              {pillar.title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: '0.92rem',
                color: 'var(--ink-muted)',
                lineHeight: 1.7,
              }}
            >
              {pillar.copy}
            </p>
          </article>
        ))}
      </div>

      <style>{`
        .manifesto-grid {
          display: grid;
          grid-template-columns: 1.12fr 1fr 1fr;
          border-bottom: 1px solid var(--hairline);
        }
        .manifesto-pillar + .manifesto-pillar {
          border-left: 1px solid var(--hairline);
        }
        @media (max-width: 960px) {
          .manifesto-grid {
            grid-template-columns: 1fr;
          }
          .manifesto-pillar {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .manifesto-pillar + .manifesto-pillar {
            border-left: none;
            border-top: 1px solid var(--hairline);
          }
        }
      `}</style>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const PROCESS_STEPS = [
  {
    numeral: 'I.',
    title: 'Spatial Consultation & CAD',
    meta: 'WEEK 01 • ARCHITECTURAL BRIEF',
    copy: 'Review floor plans, room proportions, and custom span adjustments directly with our Fort Kochi studio architects and receive CAD elevation sheets.',
  },
  {
    numeral: 'II.',
    title: 'Timber Slab & Cane Selection',
    meta: 'WEEK 02 • SWATCH & GRAIN MATCH',
    copy: 'Select book-matched Nilambur teak, sun-bleached jackwood, or Malabar rosewood slabs paired with hand-loomed natural or carbon octagonal rattan.',
  },
  {
    numeral: 'III.',
    title: '6–8 Week Hand Joinery & Crating',
    meta: 'WEEKS 03–08 • KILN TO RESIDENCE',
    copy: 'Crafted to order with wedged mortise-and-tenon joinery, hand-rubbed tung oil & beeswax, numbered brass plaque, and custom timber crating.',
  },
] as const;

export function ProcessStripSection() {
  return (
    <section
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4.5rem, 8vw, 7.5rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7.5rem)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.5rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent-brass)',
              marginBottom: '0.65rem',
            }}
          >
            ARCHITECTURAL COLLABORATIONS — BESPOKE PROCESS
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'var(--text-h2)',
              fontWeight: 300,
              lineHeight: 1.04,
              margin: 0,
              color: 'var(--ink-primary)',
            }}
          >
            Commissioned From Slab to Site
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Link to="/bespoke" className="arch-link" data-cursor="OPEN">
            <span>Bespoke &amp; Trade Program</span>
            <ArrowUpRight size={14} />
          </Link>
          <Link to="/contact" className="arch-link" data-cursor="OPEN">
            <span>Book Private Viewing</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* 3-Step Horizontal Architectural Ledger */}
      <div className="process-ledger-grid">
        {PROCESS_STEPS.map((step, idx) => (
          <article
            key={step.numeral}
            className="process-ledger-col"
            style={{
              padding: 'clamp(1.75rem, 3vw, 2.75rem) 0',
              paddingRight: idx < 2 ? 'clamp(1.25rem, 2.5vw, 2.5rem)' : 0,
              paddingLeft: idx > 0 ? 'clamp(1.25rem, 2.5vw, 2.5rem)' : 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.1rem',
                  fontWeight: 300,
                  color: 'var(--accent-brass)',
                  lineHeight: 1,
                }}
              >
                {step.numeral}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.64rem',
                  letterSpacing: '0.14em',
                  color: 'var(--ink-muted)',
                }}
              >
                {step.meta}
              </span>
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.55rem',
                fontWeight: 400,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              {step.title}
            </h3>

            <p
              style={{
                margin: 0,
                fontSize: '0.9rem',
                color: 'var(--ink-muted)',
                lineHeight: 1.7,
              }}
            >
              {step.copy}
            </p>
          </article>
        ))}
      </div>

      <style>{`
        .process-ledger-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          border-bottom: 1px solid var(--hairline);
        }
        .process-ledger-col + .process-ledger-col {
          border-left: 1px solid var(--hairline);
        }
        @media (max-width: 960px) {
          .process-ledger-grid {
            grid-template-columns: 1fr;
          }
          .process-ledger-col {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .process-ledger-col + .process-ledger-col {
            border-left: none;
            border-top: 1px solid var(--hairline);
          }
        }
      `}</style>
    </section>
  );
}

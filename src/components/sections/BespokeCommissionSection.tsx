import { RAW_ATELIER_INFO } from '../../data/catalogAdapter.ts';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';

interface BespokeCommissionSectionProps {
  onOpenCommission: () => void;
}

const COMMISSION_STEPS = [
  {
    numeral: 'I.',
    title: 'Spatial Brief & CAD',
    meta: 'WEEK 01',
    copy: 'Confirm piece dimensions, custom span tolerances (±15%), and 2D/3D CAD shop drawings.',
  },
  {
    numeral: 'II.',
    title: 'Slab & Cane Pairing',
    meta: 'WEEK 02',
    copy: 'Select book-matched timber slabs and natural or smoked-carbon octagonal rattan.',
  },
  {
    numeral: 'III.',
    title: 'Hand Joinery & Crating',
    meta: RAW_ATELIER_INFO.commissionLeadTime.toUpperCase(),
    copy: 'Bench-built to order, stamped with a numbered brass plaque, and crated in zero-plastic timber.',
  },
] as const;

export function BespokeCommissionSection({
  onOpenCommission,
}: BespokeCommissionSectionProps) {
  return (
    <section
      id="bespoke"
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4.5rem, 8vw, 7rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
        borderBottom: '1px solid var(--hairline)',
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
              fontSize: '0.68rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-brass)',
              textTransform: 'uppercase',
              marginBottom: '0.65rem',
            }}
          >
            04 / COMMISSIONS &amp; ARCHITECTURAL TRADE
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

        <MagneticWrapper>
          <button
            type="button"
            onClick={onOpenCommission}
            data-cursor="OPEN"
            style={{
              padding: '13px 22px',
              borderRadius: '0px',
              border: '1px solid var(--accent-brass)',
              backgroundColor: 'var(--accent-terracotta)',
              color: '#FBEADB',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Open Specification Desk →
          </button>
        </MagneticWrapper>
      </div>

      <div className="bespoke-ledger-grid">
        {COMMISSION_STEPS.map((step, idx) => (
          <article
            key={step.numeral}
            className="bespoke-ledger-col"
            style={{
              padding: 'clamp(1.75rem, 3vw, 2.5rem) 0',
              paddingRight: idx < 2 ? 'clamp(1.25rem, 2.5vw, 2.5rem)' : 0,
              paddingLeft: idx > 0 ? 'clamp(1.25rem, 2.5vw, 2.5rem)' : 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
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
                  fontSize: '2rem',
                  fontWeight: 300,
                  color: 'var(--accent-brass)',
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
                lineHeight: 1.68,
              }}
            >
              {step.copy}
            </p>
          </article>
        ))}
      </div>

      <style>{`
        .bespoke-ledger-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          border-bottom: 1px solid var(--hairline);
        }
        .bespoke-ledger-col + .bespoke-ledger-col {
          border-left: 1px solid var(--hairline);
        }
        @media (max-width: 960px) {
          .bespoke-ledger-grid {
            grid-template-columns: 1fr;
          }
          .bespoke-ledger-col {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .bespoke-ledger-col + .bespoke-ledger-col {
            border-left: none;
            border-top: 1px solid var(--hairline);
          }
        }
      `}</style>
    </section>
  );
}

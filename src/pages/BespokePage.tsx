import { RAW_ATELIER_INFO } from '../data/catalogAdapter.ts';
import { ProcessStripSection } from '../components/sections/ProcessStripSection.tsx';
import { JoineryBlueprintSection } from '../components/sections/JoineryBlueprintSection.tsx';
import { MagneticWrapper } from '../components/ui/MagneticWrapper.tsx';

interface BespokePageProps {
  onOpenCommission: () => void;
}

export function BespokePage({ onOpenCommission }: BespokePageProps) {
  return (
    <>
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)',
          paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid var(--hairline)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.18em',
            color: 'var(--ink-muted)',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: 'var(--accent-brass)' }}>
            04 / BESPOKE COMMISSIONS &amp; ARCHITECTURAL TRADE
          </span>
          <span>LEAD TIME: {RAW_ATELIER_INFO.commissionLeadTime}</span>
        </div>

        <div
          style={{
            paddingTop: 'clamp(2rem, 4vw, 3.5rem)',
            maxWidth: '72ch',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem',
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'var(--text-hero)',
              fontWeight: 300,
              lineHeight: 0.98,
              margin: 0,
              color: 'var(--ink-primary)',
            }}
          >
            Tailored Spans for Architects &amp; Collectors.
          </h1>

          <p
            className="editorial-indent"
            style={{
              margin: 0,
              fontSize: 'var(--text-lead)',
              color: 'var(--ink-muted)',
              lineHeight: 1.75,
            }}
          >
            Every KILN &amp; CLANE piece is built to order. We collaborate with
            architectural practices, boutique hospitality studios, and private
            collectors on custom table lengths, timber slab grain matching,
            smoked-carbon cane inlays, and CAD shop drawings.
          </p>

          <div>
            <MagneticWrapper>
              <button
                type="button"
                onClick={onOpenCommission}
                data-cursor="OPEN"
                style={{
                  padding: '15px 28px',
                  border: '1px solid var(--accent-brass)',
                  backgroundColor: 'var(--accent-terracotta)',
                  color: '#FBEADB',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Open Architectural Specification Desk
              </button>
            </MagneticWrapper>
          </div>
        </div>
      </section>

      <ProcessStripSection />
      <JoineryBlueprintSection />
    </>
  );
}

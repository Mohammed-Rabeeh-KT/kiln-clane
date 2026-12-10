import { ExternalLink } from 'lucide-react';
import {
  RAW_ATELIER_INFO,
  STUDIO_WHATSAPP_NUMBER,
} from '../data/catalogAdapter.ts';
import { MagneticWrapper } from '../components/ui/MagneticWrapper.tsx';

interface ContactPageProps {
  onOpenCommission: () => void;
}

export function ContactPage({ onOpenCommission }: ContactPageProps) {
  const whatsappUrl = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello KILN & CLANE Atelier, I would like to schedule a private studio viewing or discuss an architectural commission.'
  )}`;

  return (
    <section
      className="atelier-container"
      style={{
        paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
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
          05 / CONTACT &amp; PRIVATE STUDIO VIEWINGS
        </span>
        <span>{RAW_ATELIER_INFO.hours}</span>
      </div>

      <div className="contact-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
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
            Private Studio Viewings.
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: 'var(--text-lead)',
              color: 'var(--ink-muted)',
              lineHeight: 1.7,
              maxWidth: '54ch',
            }}
          >
            Experience full-scale timber slabs, hand-loomed octagonal cane
            samples, and unlacquered brass hardware in person at our Fort Kochi
            Gallery or Beypore Kiln Atelier.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <MagneticWrapper>
              <button
                type="button"
                onClick={onOpenCommission}
                data-cursor="OPEN"
                style={{
                  padding: '15px 26px',
                  border: '1px solid var(--accent-brass)',
                  backgroundColor: 'var(--accent-terracotta)',
                  color: '#FBEADB',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Request Specification Sheet
              </button>
            </MagneticWrapper>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '15px 22px',
                border: '1px solid var(--hairline-strong)',
                color: 'var(--ink-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <span>WhatsApp +{STUDIO_WHATSAPP_NUMBER}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {RAW_ATELIER_INFO.showrooms.map((showroom, idx) => (
            <div
              key={showroom.name}
              className="arch-frame"
              style={{
                backgroundColor: 'var(--bg-surface)',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.18em',
                  color: 'var(--accent-brass)',
                }}
              >
                ATELIER 0{idx + 1}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.65rem',
                  fontWeight: 400,
                  margin: 0,
                  color: 'var(--ink-primary)',
                }}
              >
                {showroom.name}
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.92rem',
                  color: 'var(--ink-muted)',
                  lineHeight: 1.6,
                }}
              >
                {showroom.address}
              </p>
            </div>
          ))}

          <div
            className="arch-frame"
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: '1.5rem 1.75rem',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--ink-muted)',
            }}
          >
            <span>EMAIL: {RAW_ATELIER_INFO.email}</span>
            <span>{RAW_ATELIER_INFO.hours}</span>
          </div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(2rem, 4.5vw, 4.5rem);
          padding-top: clamp(2rem, 4vw, 3.5rem);
          align-items: start;
        }
        @media (max-width: 960px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

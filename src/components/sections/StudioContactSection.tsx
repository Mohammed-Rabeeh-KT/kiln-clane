import { ExternalLink } from 'lucide-react';
import {
  RAW_ATELIER_INFO,
  STUDIO_WHATSAPP_NUMBER,
  type NormalizedArchivePiece,
} from '../../data/catalogAdapter.ts';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';

interface StudioContactSectionProps {
  selectedPiece: NormalizedArchivePiece;
  activeTimber: string;
  activeCane: string;
  onOpenCommission: () => void;
}

export function StudioContactSection({
  selectedPiece,
  activeTimber,
  activeCane,
  onOpenCommission,
}: StudioContactSectionProps) {
  const whatsappUrl = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello KILN & CLANE Atelier, I would like to commission:\n• Piece: ${selectedPiece.code} — ${selectedPiece.name}\n• Timber: ${activeTimber}\n• Cane: ${activeCane}\n• Dimensions: ${selectedPiece.dimensions}`
  )}`;

  return (
    <section
      id="contact"
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4.5rem, 8vw, 7rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
      }}
    >
      <div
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
        <span style={{ color: 'var(--accent-brass)' }}>
          05 / STUDIO CONTACT &amp; PRIVATE VIEWINGS
        </span>
        <span>{RAW_ATELIER_INFO.hours}</span>
      </div>

      <div className="studio-contact-grid">
        {/* Left: Coordinates & Direct Channels */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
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
              Private Gallery Viewings.
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: 'var(--text-lead)',
                color: 'var(--ink-muted)',
                lineHeight: 1.7,
                maxWidth: '48ch',
              }}
            >
              Examine full-scale 46mm timber slabs, octagonal rattan tensioning,
              and unlacquered brass hardware by appointment at our Fort Kochi
              Gallery or Beypore Kiln Atelier.
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--hairline)' }}>
            {RAW_ATELIER_INFO.showrooms.map((showroom, idx) => (
              <div
                key={showroom.name}
                style={{
                  padding: '1.1rem 0',
                  borderBottom: '1px solid var(--hairline)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    letterSpacing: '0.16em',
                    color: 'var(--accent-brass)',
                    marginBottom: '0.25rem',
                  }}
                >
                  LOCATION 0{idx + 1}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.4rem',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {showroom.name}
                </div>
                <div
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--ink-muted)',
                    marginTop: '0.2rem',
                  }}
                >
                  {showroom.address}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '0.9rem 1rem',
              border: '1px solid var(--hairline)',
              backgroundColor: 'var(--bg-surface)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.08em',
              color: 'var(--ink-muted)',
            }}
          >
            <span style={{ color: 'var(--accent-brass)' }}>
              ACTIVE SPECIFICATION:
            </span>{' '}
            {selectedPiece.code} — {selectedPiece.name} ({activeTimber} /{' '}
            {activeCane})
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <MagneticWrapper>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '14px 22px',
                  border: '1px solid var(--accent-brass)',
                  backgroundColor: 'var(--accent-terracotta)',
                  color: '#FBEADB',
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
            </MagneticWrapper>

            <button
              type="button"
              onClick={onOpenCommission}
              style={{
                padding: '14px 20px',
                border: '1px solid var(--hairline-strong)',
                backgroundColor: 'transparent',
                color: 'var(--ink-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Commission Brief Form
            </button>
          </div>
        </div>

        {/* Right: Authentic Showroom Photography */}
        <div
          className="arch-frame"
          style={{
            backgroundColor: 'var(--bg-surface)',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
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
              src="/assets/atelier-showroom.jpg"
              alt="Kiln & Clane physical architectural gallery showroom"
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
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              letterSpacing: '0.14em',
              color: 'var(--ink-muted)',
              textTransform: 'uppercase',
            }}
          >
            <span>FIG. 02 — FORT KOCHI GALLERY VIEWING</span>
            <span style={{ color: 'var(--accent-brass)' }}>
              {RAW_ATELIER_INFO.email}
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .studio-contact-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(2rem, 4.5vw, 4.5rem);
          padding-top: clamp(2rem, 4vw, 3.5rem);
          align-items: center;
        }
        @media (max-width: 960px) {
          .studio-contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

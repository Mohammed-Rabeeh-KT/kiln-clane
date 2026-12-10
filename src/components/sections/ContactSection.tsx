import { useEffect, useState } from 'react';
import { Check, ChevronDown, Copy, ExternalLink } from 'lucide-react';
import {
  NORMALIZED_CATALOG,
  STUDIO_WHATSAPP_NUMBER,
  type NormalizedArchivePiece,
} from '../../data/catalogAdapter.ts';
import { KilnClaneBrand } from '../brand/KilnClaneBrand.tsx';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';

export type InquiryMode =
  | 'Bespoke Piece'
  | 'Private Viewing'
  | 'Sample Box'
  | 'Architect Trade';

interface ContactSectionProps {
  selectedPiece: NormalizedArchivePiece;
  activeTimber: string;
  activeCane: string;
  requestedSwatches: string[];
  inquiryMode: InquiryMode;
  onChangeInquiryMode: (mode: InquiryMode) => void;
  onSelectPiece: (code: string) => void;
}

const INQUIRY_MODES: readonly InquiryMode[] = [
  'Bespoke Piece',
  'Private Viewing',
  'Sample Box',
  'Architect Trade',
] as const;

const CONCIERGE_FAQS = [
  {
    q: 'Can archive pieces be commissioned in custom dimensions?',
    a: 'Yes. Dining tables (KC-03), credenzas (KC-04), and courtyard tables (KC-06) can be adjusted within ±15% of standard archive spans while preserving our 46mm slab proportions and mortise-tenon geometry.',
  },
  {
    q: 'How is seasonal wood stability ensured across humid or dry climates?',
    a: 'All Nilambur teak, jackwood, and Malabar rosewood slabs undergo 45-day solar kiln seasoning to reach 7.9%–8.4% moisture equilibrium, paired with wedged mechanical joinery that accommodates natural seasonal movement.',
  },
  {
    q: 'How do I care for raw unbleached linen and unlacquered brass?',
    a: 'Raw linen cushions may be spot-cleaned with pH-neutral castile soap. Unlacquered brass hardware naturally deepens into an antique bronze patina, or can be lightly buffed with a soft flannel cloth.',
  },
  {
    q: 'How does nationwide timber-crate delivery work?',
    a: 'Every piece ships wrapped in breathable handloom cotton covers inside custom-built, zero-plastic reusable timber crates for insured white-glove delivery across India.',
  },
] as const;

function formatStudioPhone(raw: string): string {
  if (raw.length === 12 && raw.startsWith('91')) {
    return `+91 ${raw.slice(2, 7)} ${raw.slice(7)}`;
  }
  return `+${raw}`;
}

export function ContactSection({
  selectedPiece,
  activeTimber,
  activeCane,
  requestedSwatches,
  inquiryMode,
  onChangeInquiryMode,
  onSelectPiece,
}: ContactSectionProps) {
  const [pieceSelection, setPieceSelection] = useState<string>(
    selectedPiece.code
  );
  const [name, setName] = useState('');
  const [cityOrStudio, setCityOrStudio] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setPieceSelection(selectedPiece.code);
  }, [selectedPiece.code]);

  const activePieceObj =
    NORMALIZED_CATALOG.find((p) => p.code === pieceSelection) ?? null;

  const pieceLabel = activePieceObj
    ? `${activePieceObj.code} — ${activePieceObj.name} (${activePieceObj.dimensions})`
    : 'Custom Architectural Brief';

  const specLines = [
    'KILN & CLANE — STUDIO CONCIERGE INQUIRY',
    `Inquiry Mode: ${inquiryMode}`,
    `Archive Piece: ${pieceLabel}`,
    `Timber & Cane: ${activeTimber} • ${activeCane}`,
    requestedSwatches.length > 0
      ? `Sample Box Swatches: ${requestedSwatches.join(', ')}`
      : null,
    name.trim() ? `Name: ${name.trim()}` : null,
    cityOrStudio.trim() ? `City / Studio: ${cityOrStudio.trim()}` : null,
    notes.trim() ? `Custom Dimensions / Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    specLines
  )}`;

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(specLines);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = specLines;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4.5rem, 8vw, 7rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
      }}
    >
      {/* 5fr / 7fr Asymmetric Layout separated by 1px vertical hairline */}
      <div className="contact-concierge-split">
        {/* Left Column (5fr): Direct Studio Desk */}
        <div className="contact-desk-col">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                color: 'var(--accent-brass)',
                textTransform: 'uppercase',
              }}
            >
              STUDIO CONCIERGE
            </div>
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
              Commission or Visit the Atelier.
            </h2>
          </div>

          {/* Framed Preview of atelier-showroom.jpg */}
          <div
            className="arch-frame"
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: '0.75rem',
            }}
          >
            <div
              style={{
                aspectRatio: '16 / 10',
                overflow: 'hidden',
                border: '1px solid var(--hairline)',
                backgroundColor: '#100402',
              }}
            >
              <img
                src="/assets/atelier-showroom.jpg"
                alt="Kiln & Clane physical gallery showroom"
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
                paddingTop: '0.6rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.14em',
                color: 'var(--ink-muted)',
                textTransform: 'uppercase',
              }}
            >
              Private Studio Viewings by Appointment
            </div>
          </div>

          {/* Direct Details + Seal */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--hairline)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
              }}
            >
              <span style={{ color: 'var(--ink-muted)' }}>
                Mon – Sat, 10:00 – 18:30 IST
              </span>
              <a
                href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--accent-brass)',
                  textDecoration: 'none',
                }}
              >
                <span>
                  WhatsApp Desk: {formatStudioPhone(STUDIO_WHATSAPP_NUMBER)}
                </span>
                <ExternalLink size={12} />
              </a>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginTop: '0.35rem',
                  fontSize: '0.64rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                {[
                  { label: 'Instagram', href: 'https://instagram.com/kilnandclane' },
                  { label: 'Pinterest', href: 'https://pinterest.com/kilnandclane' },
                  { label: 'LinkedIn', href: 'https://linkedin.com/company/kilnandclane' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'var(--ink-muted)',
                      textDecoration: 'none',
                    }}
                  >
                    {social.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <KilnClaneBrand variant="seal" height={68} />
          </div>
        </div>

        {/* Right Column (7fr): Minimal Hairline-Underlined Concierge Form */}
        <div className="contact-form-col">
          {/* Inquiry Mode Toggle */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="concierge-label">Inquiry Mode</span>
            <div
              role="group"
              aria-label="Inquiry mode"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              {INQUIRY_MODES.map((mode) => {
                const active = inquiryMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChangeInquiryMode(mode)}
                    aria-pressed={active}
                    style={{
                      padding: '8px 14px',
                      border: active
                        ? '1px solid var(--accent-brass)'
                        : '1px solid var(--hairline)',
                      backgroundColor: active
                        ? 'var(--accent-brass)'
                        : 'transparent',
                      color: active ? 'var(--cta-ink)' : 'var(--ink-muted)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pre-filled Archive Piece Selector */}
          <div className="concierge-form-grid">
            <label className="concierge-field" style={{ gridColumn: '1 / -1' }}>
              <span className="concierge-label">Archive Piece</span>
              <select
                value={pieceSelection}
                onChange={(e) => {
                  const val = e.target.value;
                  setPieceSelection(val);
                  if (val !== 'CUSTOM') {
                    onSelectPiece(val);
                  }
                }}
                className="concierge-hairline-input"
              >
                {NORMALIZED_CATALOG.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.code} — {p.name} ({p.dimensions})
                  </option>
                ))}
                <option value="CUSTOM">Custom Brief</option>
              </select>
            </label>

            {/* Pre-filled Timber & Cane Readout */}
            <div
              className="concierge-field"
              style={{
                gridColumn: '1 / -1',
                padding: '0.75rem 0',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <span className="concierge-label">
                Selected Finishes &amp; Swatches
              </span>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--ink-primary)',
                  marginTop: '0.25rem',
                }}
              >
                {activeTimber} &bull; {activeCane}
                {requestedSwatches.length > 0 && (
                  <span style={{ color: 'var(--accent-brass)' }}>
                    {' '}
                    | Swatches: {requestedSwatches.join(', ')}
                  </span>
                )}
              </div>
            </div>

            <label className="concierge-field">
              <span className="concierge-label">Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Arjun Menon"
                className="concierge-hairline-input"
              />
            </label>

            <label className="concierge-field">
              <span className="concierge-label">City / Studio</span>
              <input
                type="text"
                value={cityOrStudio}
                onChange={(e) => setCityOrStudio(e.target.value)}
                placeholder="Kochi / Studio Malabar"
                className="concierge-hairline-input"
              />
            </label>

            <label className="concierge-field" style={{ gridColumn: '1 / -1' }}>
              <span className="concierge-label">
                Optional Custom Dimensions / Notes
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Custom span, preferred viewing date, or project brief..."
                className="concierge-hairline-input"
                style={{ resize: 'vertical' }}
              />
            </label>
          </div>

          {/* Dual Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <MagneticWrapper>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '14px 24px',
                  border: '1px solid var(--accent-brass)',
                  backgroundColor: 'var(--accent-terracotta)',
                  color: '#FBEADB',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                <span>Dispatch via WhatsApp →</span>
              </a>
            </MagneticWrapper>

            <button
              type="button"
              onClick={handleCopySpec}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '14px 20px',
                border: '1px solid var(--hairline-strong)',
                backgroundColor: 'transparent',
                color: copied ? 'var(--accent-brass)' : 'var(--ink-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied ✓' : 'Copy Spec Sheet'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Compact 4-Item Hairline FAQ Accordion */}
      <div
        style={{
          marginTop: 'clamp(3.5rem, 6vw, 5rem)',
          borderTop: '1px solid var(--hairline)',
        }}
      >
        {CONCIERGE_FAQS.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div
              key={faq.q}
              style={{ borderBottom: '1px solid var(--hairline)' }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                style={{
                  width: '100%',
                  padding: '1.25rem 0',
                  background: 'none',
                  border: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: 'var(--ink-primary)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.15rem, 1.6vw, 1.4rem)',
                    fontWeight: 400,
                  }}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  size={15}
                  style={{
                    flexShrink: 0,
                    color: 'var(--accent-brass)',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </button>
              {isOpen && (
                <div
                  style={{
                    paddingBottom: '1.25rem',
                    maxWidth: '68ch',
                    fontSize: '0.9rem',
                    color: 'var(--ink-muted)',
                    lineHeight: 1.68,
                  }}
                >
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style>{`
        .contact-concierge-split {
          display: grid;
          grid-template-columns: 5fr 7fr;
        }
        .contact-desk-col {
          padding-right: clamp(1.5rem, 3.5vw, 3.5rem);
          border-right: 1px solid var(--hairline);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.75rem;
        }
        .contact-form-col {
          padding-left: clamp(1.5rem, 3.5vw, 3.5rem);
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }
        .concierge-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem 1.5rem;
        }
        .concierge-field {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }
        .concierge-label {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--ink-muted);
        }
        .concierge-hairline-input {
          width: 100%;
          padding: 9px 0;
          background: transparent;
          color: var(--ink-primary);
          border: none;
          border-bottom: 1px solid var(--hairline-strong);
          font-family: var(--font-sans);
          font-size: 0.9rem;
        }
        .concierge-hairline-input option {
          background-color: var(--bg-canvas);
          color: var(--ink-primary);
        }
        .concierge-hairline-input:focus {
          outline: none;
          border-bottom-color: var(--accent-brass);
        }
        @media (max-width: 960px) {
          .contact-concierge-split {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .contact-desk-col {
            padding-right: 0;
            border-right: none;
            border-bottom: 1px solid var(--hairline);
            padding-bottom: 2rem;
          }
          .contact-form-col {
            padding-left: 0;
          }
        }
        @media (max-width: 600px) {
          .concierge-form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

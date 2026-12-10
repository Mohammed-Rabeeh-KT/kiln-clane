import { useState } from 'react';
import { Check, ChevronDown, Copy, ExternalLink } from 'lucide-react';
import {
  CANE_WEAVE_REGISTRY,
  NORMALIZED_CATALOG,
  RAW_ATELIER_INFO,
  STUDIO_WHATSAPP_NUMBER,
  TIMBER_FINISH_REGISTRY,
} from '../data/catalogAdapter.ts';
import { KilnClaneBrand } from '../components/brand/KilnClaneBrand.tsx';
import { MagneticWrapper } from '../components/ui/MagneticWrapper.tsx';

interface ContactPageProps {
  onOpenCommission: () => void;
}

const INQUIRY_TYPES = [
  'Bespoke Piece Commission',
  'Private Studio Viewing',
  'Architect / Trade Account',
  'Material Sample Box',
] as const;

const ARCHITECTURAL_FAQS = [
  {
    q: 'Can standard archive pieces (KC-01 to KC-06) be resized for custom floor plans?',
    a: 'Yes. Dining tables (KC-03), credenzas (KC-04), and low courtyard tables (KC-06) can be commissioned in custom lengths and widths within ±15% of standard archive spans while preserving our 46mm slab proportions and joinery geometry.',
  },
  {
    q: 'How do your hardwoods handle coastal monsoon humidity and dry air-conditioned interiors?',
    a: 'All Nilambur teak, jackwood, and Malabar rosewood slabs undergo 45 days of solar-assisted kiln seasoning to reach 7.9%–8.4% moisture equilibrium, combined with mechanical mortise-and-tenon joinery that accommodates natural seasonal micro-movement without cracking.',
  },
  {
    q: 'How should unlacquered brass hardware and raw unbleached linen cushions be maintained?',
    a: 'Unlacquered brass pins, ferrules, and butterfly bowties are left raw to develop an honest antique bronze patina; if a bright finish is preferred, polish lightly with a soft flannel cloth. Raw linen cushions may be spot-cleaned with pH-neutral castile soap.',
  },
  {
    q: 'Do you ship outside Kerala and internationally?',
    a: 'Yes. Finished pieces are wrapped in breathable unbleached handloom cotton covers inside custom-built, zero-plastic reusable timber crates for pan-India white-glove delivery and insured international air or sea freight.',
  },
  {
    q: 'How does trade pricing and CAD support work for architecture practices?',
    a: 'Registered architecture and interior design studios receive dedicated trade terms, 2D DWG / 3D STEP geometry files, and complimentary physical timber-and-cane sample boxes for client presentations.',
  },
] as const;

function formatPhoneDisplay(raw: string): string {
  if (raw.length === 12 && raw.startsWith('91')) {
    return `+91 ${raw.slice(2, 7)} ${raw.slice(7)}`;
  }
  return `+${raw}`;
}

export function ContactPage({ onOpenCommission }: ContactPageProps) {
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [pieceInterest, setPieceInterest] = useState<string>(
    `${NORMALIZED_CATALOG[0].code} — ${NORMALIZED_CATALOG[0].name}`
  );
  const [preferredTimber, setPreferredTimber] = useState<string>(
    Object.keys(TIMBER_FINISH_REGISTRY)[0]
  );
  const [preferredCane, setPreferredCane] = useState<string>(
    Object.keys(CANE_WEAVE_REGISTRY)[0]
  );
  const [clientName, setClientName] = useState('');
  const [city, setCity] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const formattedBrief = [
    'KILN & CLANE — ARCHITECTURAL CONCIERGE INQUIRY',
    `Inquiry Type: ${inquiryType}`,
    `Piece / Brief: ${pieceInterest}`,
    `Preferred Timber: ${preferredTimber}`,
    `Preferred Cane: ${preferredCane}`,
    clientName.trim() ? `Client / Studio: ${clientName.trim()}` : null,
    city.trim() ? `City: ${city.trim()}` : null,
    projectNotes.trim() ? `Project Notes: ${projectNotes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappBriefUrl = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formattedBrief
  )}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = formattedBrief;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)',
          paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        {/* Top Coordinate Bar */}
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
          <span>MONDAY – SATURDAY, 10:00 – 18:30 IST • BY APPOINTMENT</span>
        </div>

        {/* Asymmetric Studio Concierge Layout */}
        <div className="contact-concierge-grid">
          {/* Left Column: Studio Coordinates & Direct Channels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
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
                  lineHeight: 1.72,
                  maxWidth: '50ch',
                }}
              >
                Inspect full-scale 46mm timber slabs, hand-tensioned octagonal
                rattan panels, and unlacquered brass joinery at our Fort Kochi
                Gallery or Beypore Kiln Atelier.
              </p>
            </div>

            {/* Viewing Hours & Direct WhatsApp */}
            <div
              className="arch-frame"
              style={{
                backgroundColor: 'var(--bg-surface)',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      letterSpacing: '0.18em',
                      color: 'var(--accent-brass)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    ATELIER DESK &amp; PRIVATE VIEWING HOURS
                  </div>
                  <div style={{ fontSize: '0.94rem', color: 'var(--ink-primary)' }}>
                    Monday – Saturday, 10:00 – 18:30 IST &bull; By Appointment
                  </div>
                </div>
                <KilnClaneBrand variant="seal" height={96} />
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--hairline)',
                  paddingTop: '1.15rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.85rem',
                }}
              >
                <a
                  href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '13px 20px',
                    backgroundColor: 'var(--accent-terracotta)',
                    border: '1px solid var(--accent-brass)',
                    color: '#FBEADB',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                  }}
                >
                  <span>
                    WhatsApp Concierge ({formatPhoneDisplay(STUDIO_WHATSAPP_NUMBER)})
                  </span>
                  <ExternalLink size={13} />
                </a>

                <button
                  type="button"
                  onClick={onOpenCommission}
                  style={{
                    padding: '13px 18px',
                    border: '1px solid var(--hairline-strong)',
                    backgroundColor: 'transparent',
                    color: 'var(--ink-primary)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  Quick Spec Modal
                </button>
              </div>
            </div>

            {/* Showrooms & Trade / Press Desk */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {RAW_ATELIER_INFO.showrooms.map((showroom, idx) => (
                <div
                  key={showroom.name}
                  style={{
                    padding: '1.25rem 0',
                    borderTop: '1px solid var(--hairline)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.64rem',
                      letterSpacing: '0.18em',
                      color: 'var(--accent-brass)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    STUDIO 0{idx + 1}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.45rem',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {showroom.name}
                  </div>
                  <div
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--ink-muted)',
                      marginTop: '0.25rem',
                    }}
                  >
                    {showroom.address}
                  </div>
                </div>
              ))}

              <div
                style={{
                  padding: '1.25rem 0',
                  borderTop: '1px solid var(--hairline)',
                  borderBottom: '1px solid var(--hairline)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                }}
              >
                <span style={{ color: 'var(--ink-muted)' }}>
                  TRADE &amp; PRESS DESK
                </span>
                <a
                  href={`mailto:${RAW_ATELIER_INFO.email}`}
                  style={{
                    color: 'var(--accent-brass)',
                    textDecoration: 'none',
                  }}
                >
                  {RAW_ATELIER_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hairline-Underlined Architectural Inquiry Form */}
          <div
            className="arch-frame"
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.6rem',
            }}
          >
            <div
              style={{
                borderBottom: '1px solid var(--hairline)',
                paddingBottom: '1rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.18em',
                  color: 'var(--accent-brass)',
                }}
              >
                ARCHITECTURAL INQUIRY &amp; VIEWING SCHEDULER
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.85rem',
                  fontWeight: 400,
                  margin: '0.35rem 0 0',
                  color: 'var(--ink-primary)',
                }}
              >
                Dispatch Studio Brief
              </h2>
            </div>

            <div className="contact-form-fields">
              <label className="contact-field">
                <span className="contact-field-label">Inquiry Type</span>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="contact-hairline-input"
                >
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label className="contact-field">
                <span className="contact-field-label">Piece of Interest</span>
                <select
                  value={pieceInterest}
                  onChange={(e) => setPieceInterest(e.target.value)}
                  className="contact-hairline-input"
                >
                  {NORMALIZED_CATALOG.map((p) => (
                    <option key={p.code} value={`${p.code} — ${p.name}`}>
                      {p.code} — {p.name}
                    </option>
                  ))}
                  <option value="Custom Architectural Brief">
                    Custom Architectural Brief
                  </option>
                </select>
              </label>

              <label className="contact-field">
                <span className="contact-field-label">Preferred Timber</span>
                <select
                  value={preferredTimber}
                  onChange={(e) => setPreferredTimber(e.target.value)}
                  className="contact-hairline-input"
                >
                  {Object.keys(TIMBER_FINISH_REGISTRY).map((timber) => (
                    <option key={timber} value={timber}>
                      {timber}
                    </option>
                  ))}
                </select>
              </label>

              <label className="contact-field">
                <span className="contact-field-label">Preferred Cane</span>
                <select
                  value={preferredCane}
                  onChange={(e) => setPreferredCane(e.target.value)}
                  className="contact-hairline-input"
                >
                  {Object.keys(CANE_WEAVE_REGISTRY).map((cane) => (
                    <option key={cane} value={cane}>
                      {cane}
                    </option>
                  ))}
                </select>
              </label>

              <label className="contact-field">
                <span className="contact-field-label">Client / Studio Name</span>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Arjun Menon / Studio Malabar"
                  className="contact-hairline-input"
                />
              </label>

              <label className="contact-field">
                <span className="contact-field-label">City</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Kochi / Bengaluru / Mumbai"
                  className="contact-hairline-input"
                />
              </label>

              <label
                className="contact-field"
                style={{ gridColumn: '1 / -1' }}
              >
                <span className="contact-field-label">Project Notes</span>
                <textarea
                  rows={3}
                  value={projectNotes}
                  onChange={(e) => setProjectNotes(e.target.value)}
                  placeholder="Preferred viewing date, custom dimensions, or architectural schedule..."
                  className="contact-hairline-input"
                  style={{ resize: 'vertical' }}
                />
              </label>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                paddingTop: '0.5rem',
              }}
            >
              <MagneticWrapper maxPull={5} className="full-width-magnetic">
                <a
                  href={whatsappBriefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '100%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.55rem',
                    padding: '15px 20px',
                    backgroundColor: 'var(--accent-terracotta)',
                    border: '1px solid var(--accent-brass)',
                    color: '#FBEADB',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                  }}
                >
                  <span>Dispatch Inquiry via WhatsApp</span>
                  <ExternalLink size={14} />
                </a>
              </MagneticWrapper>

              <button
                type="button"
                onClick={handleCopyBrief}
                style={{
                  width: '100%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '13px 20px',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--hairline-strong)',
                  color: copied ? 'var(--accent-brass)' : 'var(--ink-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>
                  {copied
                    ? 'Architectural Brief Copied ✓'
                    : 'Copy Formatted Architectural Brief'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural FAQ Accordion */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(4rem, 7vw, 6.5rem)',
          paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
        }}
      >
        <div
          style={{
            paddingBottom: '2rem',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-brass)',
              marginBottom: '0.65rem',
            }}
          >
            ARCHITECTURAL FAQ — STUDIO PROTOCOLS
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'var(--text-h2)',
              fontWeight: 300,
              margin: 0,
              color: 'var(--ink-primary)',
            }}
          >
            Materials, Climate &amp; Commissions
          </h2>
        </div>

        <div>
          {ARCHITECTURAL_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                style={{ borderBottom: '1px solid var(--hairline)' }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '1.5rem 0',
                    background: 'none',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1.5rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'baseline',
                      gap: '1.25rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--accent-brass)',
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.25rem, 1.8vw, 1.55rem)',
                        fontWeight: 400,
                      }}
                    >
                      {faq.q}
                    </span>
                  </span>
                  <ChevronDown
                    size={16}
                    style={{
                      flexShrink: 0,
                      color: 'var(--accent-brass)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    style={{
                      paddingBottom: '1.5rem',
                      paddingLeft: '2.35rem',
                      maxWidth: '70ch',
                      fontSize: '0.94rem',
                      color: 'var(--ink-muted)',
                      lineHeight: 1.72,
                    }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <style>{`
        .contact-concierge-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: clamp(2rem, 4.5vw, 4.5rem);
          padding-top: clamp(2.25rem, 4vw, 3.5rem);
          align-items: start;
        }
        .contact-form-fields {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem 1.5rem;
        }
        .contact-field {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .contact-field-label {
          font-family: var(--font-mono);
          font-size: 0.64rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--ink-muted);
        }
        .contact-hairline-input {
          width: 100%;
          padding: 10px 0;
          background-color: transparent;
          color: var(--ink-primary);
          border: none;
          border-bottom: 1px solid var(--hairline-strong);
          font-family: var(--font-sans);
          font-size: 0.9rem;
        }
        .contact-hairline-input option {
          background-color: var(--bg-canvas);
          color: var(--ink-primary);
        }
        .contact-hairline-input:focus {
          outline: none;
          border-bottom-color: var(--accent-brass);
        }
        .full-width-magnetic {
          width: 100%;
          display: block !important;
        }
        @media (max-width: 960px) {
          .contact-concierge-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .contact-form-fields {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

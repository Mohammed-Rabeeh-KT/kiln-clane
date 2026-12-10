import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  NORMALIZED_CATALOG,
  RAW_ATELIER_INFO,
  STUDIO_WHATSAPP_NUMBER,
} from '../data/catalogAdapter.ts';
import { ProcessStripSection } from '../components/sections/ProcessStripSection.tsx';
import { MagneticWrapper } from '../components/ui/MagneticWrapper.tsx';

interface BespokePageProps {
  onOpenCommission: () => void;
}

const SAMPLE_SWATCHES = [
  {
    id: 'teak-block',
    name: 'Kiln-Smoked Teak block',
    spec: '8.2% MC • Tung Oil & Beeswax',
    hex: '#7A4B26',
  },
  {
    id: 'jackwood-block',
    name: 'Sun-Bleached Jackwood block',
    spec: '8.4% MC • Solar-Cured Honey',
    hex: '#B9873E',
  },
  {
    id: 'rosewood-block',
    name: 'Malabar Rosewood block',
    spec: '7.9% MC • Heartwood Figuring',
    hex: '#361B14',
  },
  {
    id: 'natural-cane',
    name: 'Natural Octagonal Cane weave',
    spec: '6.5 mm Pitch • Western Ghats',
    hex: '#CFA96E',
  },
  {
    id: 'carbon-cane',
    name: 'Smoked Carbon Cane weave',
    spec: 'Kiln-Smoked Charcoal Mesh',
    hex: '#433931',
  },
  {
    id: 'raw-linen',
    name: 'Raw Unbleached Linen',
    spec: 'Heavyweight Handloom Textile',
    hex: '#EAE2D3',
  },
] as const;

const BESPOKE_LEDGER = [
  {
    label: 'STANDARD COMMISSION LEAD TIME',
    value: RAW_ATELIER_INFO.commissionLeadTime,
  },
  {
    label: 'BESPOKE SPAN TOLERANCE',
    value: '±15% LENGTH / WIDTH ADJUSTMENTS ON KC-01 TO KC-06',
  },
  {
    label: 'ARCHITECTURAL CAD PACKAGES',
    value: '2D DWG ELEVATIONS + 3D STEP / OBJ MODELS PROVIDED',
  },
  {
    label: 'PROTOTYPING & MOCKUP',
    value: 'FULL-SCALE 1:1 JOINERY MOCKUP AVAILABLE FOR HOSPITALITY',
  },
  {
    label: 'WHITE-GLOVE CRATING',
    value: 'ZERO-PLASTIC REUSABLE TIMBER CRATES + COTTON COVERS',
  },
] as const;

export function BespokePage({ onOpenCommission }: BespokePageProps) {
  const [selectedSwatches, setSelectedSwatches] = useState<string[]>([
    'Kiln-Smoked Teak block',
    'Natural Octagonal Cane weave',
  ]);
  const [studioName, setStudioName] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleSwatch = (name: string) => {
    setSelectedSwatches((prev) => {
      if (prev.includes(name)) {
        return prev.filter((item) => item !== name);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), name];
      }
      return [...prev, name];
    });
  };

  const sampleBrief = [
    'KILN & CLANE — ARCHITECTURAL SAMPLE BOX REQUEST',
    `Selected Physical Swatches (${selectedSwatches.length}/3):`,
    ...selectedSwatches.map((s, i) => `  0${i + 1}. ${s}`),
    studioName.trim() ? `Architect / Client: ${studioName.trim()}` : null,
    shippingCity.trim() ? `Delivery City: ${shippingCity.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappSampleUrl = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    sampleBrief
  )}`;

  const handleCopySample = async () => {
    try {
      await navigator.clipboard.writeText(sampleBrief);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = sampleBrief;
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
      {/* Hero & Trade Program Overview */}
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
          <span>
            ARCHIVE SPANS: {NORMALIZED_CATALOG[0].code} –{' '}
            {NORMALIZED_CATALOG[NORMALIZED_CATALOG.length - 1].code}
          </span>
        </div>

        <div
          style={{
            paddingTop: 'clamp(2.25rem, 4.5vw, 4rem)',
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
            Every piece in the KILN &amp; CLANE archive is built to order. We
            partner with residential architects, boutique hospitality practices,
            and private collectors on custom table lengths, book-matched timber
            slabs, and trade specifications across{' '}
            {NORMALIZED_CATALOG.map((p) => p.code).join(', ')}.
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

      {/* Interactive Material Sample Box Configurator */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(4rem, 7vw, 6.5rem)',
          paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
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
                color: 'var(--accent-brass)',
                marginBottom: '0.65rem',
              }}
            >
              PHYSICAL MATERIAL SAMPLE BOX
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
              Curate Up to 3 Studio Swatches
            </h2>
          </div>

          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.16em',
              color: 'var(--accent-brass)',
            }}
          >
            {selectedSwatches.length} / 3 SELECTED
          </span>
        </div>

        <div className="sample-box-grid">
          {/* Swatch Picker List */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {SAMPLE_SWATCHES.map((swatch) => {
              const active = selectedSwatches.includes(swatch.name);
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => toggleSwatch(swatch.name)}
                  aria-pressed={active}
                  data-cursor="INSPECT"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1.15rem 1rem',
                    border: 'none',
                    borderBottom: '1px solid var(--hairline)',
                    borderLeft: active
                      ? '2px solid var(--accent-brass)'
                      : '2px solid transparent',
                    backgroundColor: active
                      ? 'var(--bg-surface)'
                      : 'transparent',
                    color: 'var(--ink-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.9rem',
                    }}
                  >
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        backgroundColor: swatch.hex,
                        boxShadow: active
                          ? '0 0 0 2px var(--bg-canvas), 0 0 0 3.5px var(--accent-brass)'
                          : 'inset 0 0 0 1px rgba(255,255,255,0.2)',
                        flexShrink: 0,
                      }}
                    />
                    <span>
                      <span
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.35rem',
                        }}
                      >
                        {swatch.name}
                      </span>
                      <span
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.64rem',
                          color: 'var(--ink-muted)',
                          letterSpacing: '0.1em',
                        }}
                      >
                        {swatch.spec}
                      </span>
                    </span>
                  </span>

                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      letterSpacing: '0.14em',
                      color: active ? 'var(--accent-brass)' : 'var(--ink-muted)',
                    }}
                  >
                    {active ? 'INCLUDED ✓' : 'SELECT +'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sample Box Dispatch Panel */}
          <div
            className="arch-frame"
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                color: 'var(--accent-brass)',
              }}
            >
              SAMPLE BOX DISPATCH BRIEF
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span className="bespoke-field-label">Architect / Client Name</span>
                <input
                  type="text"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  placeholder="e.g., Studio Malabar"
                  className="bespoke-hairline-input"
                />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <span className="bespoke-field-label">Delivery City</span>
                <input
                  type="text"
                  value={shippingCity}
                  onChange={(e) => setShippingCity(e.target.value)}
                  placeholder="e.g., Bengaluru / Mumbai / Kochi"
                  className="bespoke-hairline-input"
                />
              </label>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                marginTop: '0.5rem',
              }}
            >
              <a
                href={whatsappSampleUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '14px 20px',
                  backgroundColor: 'var(--accent-terracotta)',
                  border: '1px solid var(--accent-brass)',
                  color: '#FBEADB',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                <span>Request Sample Box via WhatsApp</span>
                <ExternalLink size={14} />
              </a>

              <button
                type="button"
                onClick={handleCopySample}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '13px 20px',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--hairline-strong)',
                  color: copied ? 'var(--accent-brass)' : 'var(--ink-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>
                  {copied ? 'Sample Request Copied ✓' : 'Copy Sample Request Sheet'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Lead-Time, CAD & White-Glove Crating Ledger */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(4rem, 7vw, 6.5rem)',
          paddingBottom: 'clamp(2rem, 4vw, 3rem)',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            color: 'var(--accent-brass)',
            marginBottom: '1rem',
          }}
        >
          TRADE SPECIFICATIONS — LEAD TIMES &amp; CRATING LEDGER
        </div>

        <dl style={{ margin: 0, borderTop: '1px solid var(--hairline)' }}>
          {BESPOKE_LEDGER.map((row) => (
            <div
              key={row.label}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.75rem',
                padding: '1.1rem 0',
                borderBottom: '1px solid var(--hairline)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
              }}
            >
              <dt style={{ color: 'var(--ink-muted)', letterSpacing: '0.14em' }}>
                {row.label}
              </dt>
              <dd style={{ margin: 0, color: 'var(--ink-primary)' }}>
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <ProcessStripSection />

      <style>{`
        .sample-box-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: clamp(2rem, 4vw, 4rem);
          margin-top: 2rem;
          align-items: start;
        }
        .bespoke-field-label {
          font-family: var(--font-mono);
          font-size: 0.64rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--ink-muted);
        }
        .bespoke-hairline-input {
          padding: 10px 0;
          background: transparent;
          color: var(--ink-primary);
          border: none;
          border-bottom: 1px solid var(--hairline-strong);
          font-family: var(--font-sans);
          font-size: 0.92rem;
        }
        .bespoke-hairline-input:focus {
          outline: none;
          border-bottom-color: var(--accent-brass);
        }
        @media (max-width: 960px) {
          .sample-box-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';

interface BespokeSampleSectionProps {
  onRequestSwatches: (swatches: string[]) => void;
}

const SAMPLE_SWATCHES = [
  {
    name: 'Kiln-Smoked Teak',
    note: '8.2% MC • Oil-Wax',
    hex: '#7A4B26',
  },
  {
    name: 'Sun-Bleached Jackwood',
    note: '8.4% MC • Solar Cured',
    hex: '#B9873E',
  },
  {
    name: 'Malabar Rosewood',
    note: '7.9% MC • Heartwood',
    hex: '#361B14',
  },
  {
    name: 'Natural Octagonal Rattan',
    note: '6.5 mm Hand-Loomed',
    hex: '#CFA96E',
  },
  {
    name: 'Smoked Carbon Cane',
    note: 'Kiln-Smoked Charcoal',
    hex: '#433931',
  },
  {
    name: 'Raw Unbleached Linen',
    note: 'Heavyweight Handloom',
    hex: '#EAE2D3',
  },
] as const;

export function BespokeSampleSection({
  onRequestSwatches,
}: BespokeSampleSectionProps) {
  const [selected, setSelected] = useState<string[]>([
    'Kiln-Smoked Teak',
    'Natural Octagonal Rattan',
  ]);

  const toggleSwatch = (name: string) => {
    setSelected((prev) => {
      if (prev.includes(name)) {
        return prev.filter((s) => s !== name);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), name];
      }
      return [...prev, name];
    });
  };

  return (
    <section
      id="bespoke"
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4rem, 7vw, 6.5rem)',
        paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
        borderBottom: '1px solid var(--hairline)',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.25rem',
          paddingBottom: '1.75rem',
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
              marginBottom: '0.6rem',
            }}
          >
            PHYSICAL MATERIAL SAMPLE BOX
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
            Select Up to 3 Swatches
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
          {selected.length} / 3 SELECTED
        </span>
      </div>

      {/* Swatch Selector Grid */}
      <div className="sample-strip-grid">
        {SAMPLE_SWATCHES.map((swatch) => {
          const active = selected.includes(swatch.name);
          return (
            <button
              key={swatch.name}
              type="button"
              onClick={() => toggleSwatch(swatch.name)}
              aria-pressed={active}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.85rem',
                padding: '1.15rem 1rem',
                border: active
                  ? '1px solid var(--accent-brass)'
                  : '1px solid var(--hairline)',
                backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                color: 'var(--ink-primary)',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'border-color 220ms ease, background-color 220ms ease',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                }}
              >
                <span
                  style={{
                    width: '20px',
                    height: '20px',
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
                      fontSize: '1.25rem',
                      lineHeight: 1.15,
                    }}
                  >
                    {swatch.name}
                  </span>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.62rem',
                      color: 'var(--ink-muted)',
                      marginTop: '2px',
                    }}
                  >
                    {swatch.note}
                  </span>
                </span>
              </span>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  color: active ? 'var(--accent-brass)' : 'var(--ink-muted)',
                }}
              >
                {active ? '✓' : '+'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Action Bar */}
      <div
        style={{
          marginTop: '1.75rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.08em',
            color: 'var(--ink-muted)',
          }}
        >
          {selected.length > 0
            ? `Selected: ${selected.join(' • ')}`
            : 'Select up to 3 physical timber, cane, or linen swatches.'}
        </span>

        <MagneticWrapper>
          <button
            type="button"
            disabled={selected.length === 0}
            onClick={() => onRequestSwatches(selected)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '13px 22px',
              borderRadius: '0px',
              border: '1px solid var(--accent-brass)',
              backgroundColor: 'var(--accent-terracotta)',
              color: '#FBEADB',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: selected.length === 0 ? 'not-allowed' : 'pointer',
              opacity: selected.length === 0 ? 0.5 : 1,
            }}
          >
            <span>Request Selected Swatches</span>
            <ArrowDown size={14} />
          </button>
        </MagneticWrapper>
      </div>

      <style>{`
        .sample-strip-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.85rem;
          margin-top: 2rem;
        }
        @media (max-width: 960px) {
          .sample-strip-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 600px) {
          .sample-strip-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

import { RAW_ATELIER_INFO } from '../../data/catalogAdapter.ts';

export function WorkshopStorySection() {
  return (
    <section
      id="story"
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4.5rem, 8vw, 7rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
        borderBottom: '1px solid var(--hairline)',
      }}
    >
      {/* Top Coordinate Strip */}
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
          03 / WORKSHOP &amp; STORY
        </span>
        <span>
          BEYPORE KILN • {RAW_ATELIER_INFO.kilnSeasoningDays}-DAY SOLAR
          SEASONING ({RAW_ATELIER_INFO.targetMoistureContent})
        </span>
      </div>

      {/* Asymmetric 2-Column Photography & Factual Narrative */}
      <div className="workshop-story-grid">
        {/* Authentic Craft Photography */}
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
              src="/assets/craftsman-at-work.jpg"
              alt="Master weaver hand-tensioning octagonal rattan cane at the Kiln & Clane workshop"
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
            <span>FIG. 01 — HAND-TENSIONED OCTAGONAL WEAVE</span>
            <span style={{ color: 'var(--accent-brass)' }}>WESTERN GHATS RATTAN</span>
          </div>
        </div>

        {/* Sparse Architectural Facts */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '1.75rem',
          }}
        >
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
            Built Without Concealed Shortcuts.
          </h2>

          <p
            className="editorial-indent"
            style={{
              margin: 0,
              fontSize: 'var(--text-lead)',
              color: 'var(--ink-muted)',
              lineHeight: 1.72,
              maxWidth: '56ch',
            }}
          >
            Nilambur teak, coastal jackwood, and Malabar rosewood slabs rest
            for {RAW_ATELIER_INFO.kilnSeasoningDays} days in our Beypore solar
            kiln until reaching {RAW_ATELIER_INFO.targetMoistureContent}.
            Joinery is cut to ±0.15 mm tolerances using wedged mortise-and-tenon
            interlocks and solid unlacquered brass pins—never steel screws.
          </p>

          <dl style={{ margin: 0, borderTop: '1px solid var(--hairline)' }}>
            {[
              {
                label: 'TIMBER ORIGIN',
                value: 'Nilambur Teak • Malabar Rosewood • Kerala Jackwood',
              },
              {
                label: 'WEAVE SPECIFICATION',
                value: 'Soaked 8-Way Octagonal Cane • Routed Perimeter Spline',
              },
              {
                label: 'SURFACE TREATMENT',
                value: '4-Coat Pure Tung Oil & Raw Beeswax (Zero Polyurethane)',
              },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem 1rem',
                  padding: '0.85rem 0',
                  borderBottom: '1px solid var(--hairline)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                }}
              >
                <dt style={{ color: 'var(--ink-muted)' }}>{row.label}</dt>
                <dd style={{ margin: 0, color: 'var(--ink-primary)' }}>
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <style>{`
        .workshop-story-grid {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: clamp(2rem, 4.5vw, 4.5rem);
          padding-top: clamp(2rem, 4vw, 3.5rem);
          align-items: center;
        }
        @media (max-width: 960px) {
          .workshop-story-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

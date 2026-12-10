import { useState } from 'react';

interface AnatomyNode {
  id: string;
  code: string;
  title: string;
  tolerance: string;
  summary: string;
  x: number;
  y: number;
}

const ANATOMY_NODES: readonly AnatomyNode[] = [
  {
    id: 'mortise',
    code: '01',
    title: 'Wedged Mortise-Tenon',
    tolerance: '±0.15 MM SHOULDER FIT • 90° INTERLOCK',
    summary:
      'Through-cut hardwood tenons split and wedged with contrasting heartwood keys, pinned with solid unlacquered brass dowels. Zero concealed ferrous screws.',
    x: 165,
    y: 160,
  },
  {
    id: 'cane',
    code: '02',
    title: '8-Way Octagonal Cane Spline',
    tolerance: '6.5 MM PITCH • HAND-SOAKED RATTAN',
    summary:
      'Selected Western Ghats rattan strands soaked for pliability, tensioned diagonally across an octagonal grid, and locked into a routed perimeter spline channel.',
    x: 345,
    y: 108,
  },
  {
    id: 'bowtie',
    code: '03',
    title: 'Unlacquered Brass Butterfly Bowtie',
    tolerance: '8.0 MM FLUSH INLAY • C36000 BRASS',
    summary:
      'Hand-chiseled dovetail keys milled from solid architectural brass bar stock, inlaid flush across book-matched 46mm slab seams to arrest seasonal checking.',
    x: 265,
    y: 232,
  },
  {
    id: 'kiln',
    code: '04',
    title: '<8% Kiln Equilibrium Grain',
    tolerance: '45-DAY SOLAR KILN • 8.2% TARGET MC',
    summary:
      'Quarter-sawn Nilambur teak, jackwood, and Malabar rosewood seasoned to 8.2% moisture equilibrium, then hand-burnished with pure tung oil and raw beeswax.',
    x: 455,
    y: 205,
  },
] as const;

export function JoineryBlueprintSection() {
  const [activeId, setActiveId] = useState<string>(ANATOMY_NODES[0].id);
  const activeNode =
    ANATOMY_NODES.find((n) => n.id === activeId) ?? ANATOMY_NODES[0];

  return (
    <section
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4.5rem, 8vw, 7.5rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7.5rem)',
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
            SECTIONAL ANATOMY — DRAFTING PLATE 04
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
            Joinery &amp; Cane Anatomy Blueprint
          </h2>
        </div>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.16em',
            color: 'var(--ink-muted)',
            textTransform: 'uppercase',
          }}
        >
          SELECT DRAFTING NODE TO INSPECT TOLERANCES
        </span>
      </div>

      {/* Blueprint Grid */}
      <div className="blueprint-grid">
        {/* Interactive SVG Cross-Section */}
        <div
          className="arch-frame"
          style={{
            backgroundColor: 'var(--bg-surface)',
            padding: 'clamp(1.25rem, 3vw, 2.5rem)',
            position: 'relative',
          }}
        >
          <svg
            viewBox="0 0 600 320"
            fill="none"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Interactive Joinery and Cane Cross-Section Blueprint"
          >
            {/* Subtle Drafting Grid */}
            <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
              <line x1="0" y1="80" x2="600" y2="80" />
              <line x1="0" y1="160" x2="600" y2="160" />
              <line x1="0" y1="240" x2="600" y2="240" />
              <line x1="150" y1="0" x2="150" y2="320" />
              <line x1="300" y1="0" x2="300" y2="320" />
              <line x1="450" y1="0" x2="450" y2="320" />
            </g>

            {/* Timber Section Silhouette */}
            <rect
              x="70"
              y="72"
              width="460"
              height="186"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            {/* Mortise-Tenon Joint Lines */}
            <path
              d="M70 155H195V178H70M155 72V258"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            {/* Octagonal Cane Lattice Cutaway */}
            <g stroke="var(--accent-brass)" strokeOpacity="0.48" strokeWidth="1">
              <rect x="275" y="88" width="150" height="72" />
              <line x1="275" y1="108" x2="425" y2="108" />
              <line x1="275" y1="128" x2="425" y2="128" />
              <line x1="275" y1="148" x2="425" y2="148" />
              <line x1="305" y1="88" x2="305" y2="160" />
              <line x1="335" y1="88" x2="335" y2="160" />
              <line x1="365" y1="88" x2="365" y2="160" />
              <line x1="395" y1="88" x2="395" y2="160" />
              <line x1="275" y1="88" x2="350" y2="160" />
              <line x1="320" y1="88" x2="395" y2="160" />
              <line x1="425" y1="88" x2="350" y2="160" />
            </g>

            {/* Brass Butterfly Bowtie Inlay */}
            <polygon
              points="240,220 265,229 265,235 240,244"
              stroke="var(--accent-brass)"
              strokeWidth="1.4"
              fill="var(--accent-brass)"
              fillOpacity="0.18"
            />
            <polygon
              points="290,220 265,229 265,235 290,244"
              stroke="var(--accent-brass)"
              strokeWidth="1.4"
              fill="var(--accent-brass)"
              fillOpacity="0.18"
            />

            {/* Longitudinal Kiln Grain Lines */}
            <path
              d="M360 198C400 190 440 212 515 198M360 216C405 208 445 228 515 216"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="1.1"
            />

            {/* Interactive Drafting Nodes */}
            {ANATOMY_NODES.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.code} ${node.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isActive ? 22 : 16}
                    fill={isActive ? 'var(--accent-brass)' : 'var(--bg-canvas)'}
                    fillOpacity={isActive ? 0.2 : 0.9}
                    stroke="var(--accent-brass)"
                    strokeWidth={isActive ? 1.8 : 1.1}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill={isActive ? 'var(--accent-brass)' : 'var(--ink-primary)'}
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                    fontWeight="500"
                  >
                    {node.code}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Technical Callout Inspector */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          {/* Node Tabs */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {ANATOMY_NODES.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  data-cursor="INSPECT"
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1rem 0.75rem',
                    border: 'none',
                    borderBottom: '1px solid var(--hairline)',
                    borderLeft: isActive
                      ? '2px solid var(--accent-brass)'
                      : '2px solid transparent',
                    backgroundColor: isActive
                      ? 'var(--bg-surface)'
                      : 'transparent',
                    color: 'var(--ink-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'background-color 200ms ease, border-color 200ms ease',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.3rem',
                      fontWeight: 400,
                    }}
                  >
                    {node.title}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.16em',
                      color: isActive ? 'var(--accent-brass)' : 'var(--ink-muted)',
                    }}
                  >
                    {node.code}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Callout Readout */}
          <div
            className="arch-frame"
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.16em',
                color: 'var(--accent-brass)',
                textTransform: 'uppercase',
              }}
            >
              {activeNode.code} • {activeNode.tolerance}
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.65rem',
                fontWeight: 400,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              {activeNode.title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: '0.9rem',
                color: 'var(--ink-muted)',
                lineHeight: 1.68,
              }}
            >
              {activeNode.summary}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .blueprint-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.95fr;
          gap: clamp(1.5rem, 3.5vw, 3.5rem);
          margin-top: 2.5rem;
          align-items: stretch;
        }
        @media (max-width: 960px) {
          .blueprint-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

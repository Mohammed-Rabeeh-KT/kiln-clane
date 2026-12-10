import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  type NormalizedArchivePiece,
  TIMBER_FINISH_REGISTRY,
  CANE_WEAVE_REGISTRY,
} from '../../data/catalogAdapter.ts';
import {
  ThreeViewport,
  type CameraPreset,
} from '../three/ThreeViewport.tsx';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';

interface ProductAtelierProps {
  item: NormalizedArchivePiece;
  activeTimber: string;
  activeCane: string;
  cameraPreset: CameraPreset;
  onSelectTimber: (timber: string) => void;
  onSelectCane: (cane: string) => void;
  onSelectCameraPreset: (preset: CameraPreset) => void;
  onStepPiece: (direction: 'prev' | 'next') => void;
  onOpenProvenance: () => void;
  onOpenCommission: () => void;
}

const CAMERA_PRESETS: readonly { id: CameraPreset; label: string }[] = [
  { id: 'perspective', label: 'Perspective' },
  { id: 'elevation', label: 'Elevation' },
  { id: 'detail', label: 'Detail' },
  { id: 'reset', label: 'Reset' },
];

export function ProductAtelier({
  item,
  activeTimber,
  activeCane,
  cameraPreset,
  onSelectTimber,
  onSelectCane,
  onSelectCameraPreset,
  onStepPiece,
  onOpenProvenance,
  onOpenCommission,
}: ProductAtelierProps) {
  const timberOptions = Object.values(TIMBER_FINISH_REGISTRY);
  const caneOptions = Object.values(CANE_WEAVE_REGISTRY);

  return (
    <section
      id="atelier"
      style={{
        borderBottom: '1px solid var(--hairline)',
        maxWidth: '1440px',
        margin: '0 auto',
      }}
    >
      <div className="atelier-split-grid">
        {/* LEFT STICKY 3D VIEWPORT */}
        <div className="atelier-viewport-col">
          <ThreeViewport
            item={item}
            activeTimber={activeTimber}
            activeCane={activeCane}
            cameraPreset={cameraPreset}
          />

          {/* Top-Left Overlay HUD */}
          <div
            style={{
              position: 'absolute',
              top: '1.25rem',
              left: '1.25rem',
              pointerEvents: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              <span
                style={{
                  padding: '4px 9px',
                  backgroundColor: 'var(--accent-brass)',
                  color: 'var(--cta-ink)',
                  fontWeight: 500,
                }}
              >
                {item.code}
              </span>
              <span style={{ color: 'var(--ink-primary)' }}>
                {item.category}
              </span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.08em',
                color: 'var(--ink-muted)',
                marginTop: '4px',
              }}
            >
              Drag to Orbit • Scroll to Zoom
            </span>
          </div>

          {/* Top-Right Prev / Next Piece Stepper */}
          <div
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              display: 'inline-flex',
              gap: '0.4rem',
            }}
          >
            <button
              type="button"
              onClick={() => onStepPiece('prev')}
              aria-label="Previous piece"
              className="atelier-hud-btn"
            >
              <ArrowLeft size={13} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => onStepPiece('next')}
              aria-label="Next piece"
              className="atelier-hud-btn"
            >
              <span>Next</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Bottom-Center Floating Camera Preset Dock */}
          <div
            role="group"
            aria-label="3D Camera Presets"
            className="atelier-camera-dock"
            style={{
              position: 'absolute',
              bottom: '1.25rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px',
              borderRadius: '999px',
              border: '1px solid var(--hairline)',
              backgroundColor: 'var(--bg-elevated)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              maxWidth: 'calc(100% - 1.5rem)',
            }}
          >
            {CAMERA_PRESETS.map((preset) => {
              const active = cameraPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectCameraPreset(preset.id)}
                  aria-pressed={active}
                  className="atelier-camera-btn"
                  style={{
                    padding: '7px 13px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    backgroundColor: active
                      ? 'var(--accent-brass)'
                      : 'transparent',
                    color: active ? 'var(--cta-ink)' : 'var(--ink-muted)',
                    transition:
                      'background-color 240ms ease-in-out, color 240ms ease-in-out',
                  }}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT SCROLLABLE ATELIER SPECIFICATION PANEL */}
        <div
          style={{
            padding: 'clamp(1.75rem, 4vw, 4rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '2.25rem',
          }}
        >
          {/* Header Block */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              paddingBottom: '1.75rem',
              borderBottom: '1px solid var(--hairline)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-brass)',
              }}
            >
              {item.code} • {item.category} • {item.seasoningSpec}
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 3.2vw, 3.1rem)',
                fontWeight: 300,
                lineHeight: 1.06,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              {item.name}
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: '0.95rem',
                color: 'var(--ink-muted)',
                lineHeight: 1.68,
              }}
            >
              {item.description}
            </p>
          </div>

          {/* Interactive Timber Finish Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
              }}
            >
              <span>Seasoned Timber Finish</span>
              <span style={{ color: 'var(--accent-brass)' }}>{activeTimber}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {timberOptions.map((timber) => {
                const active = activeTimber === timber.name;
                return (
                  <button
                    key={timber.name}
                    type="button"
                    onClick={() => onSelectTimber(timber.name)}
                    aria-pressed={active}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.85rem 1rem',
                      border: active
                        ? '1px solid var(--accent-brass)'
                        : '1px solid var(--hairline)',
                      backgroundColor: active
                        ? 'var(--bg-surface)'
                        : 'transparent',
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: 'var(--ink-primary)',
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
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: `radial-gradient(circle at 35% 35%, ${timber.swatchHex}, ${timber.grainHex})`,
                          boxShadow: active
                            ? '0 0 0 2px var(--bg-canvas), 0 0 0 3.5px var(--accent-brass)'
                            : 'inset 0 0 0 1px rgba(255,255,255,0.18)',
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                        {timber.name}
                      </span>
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {timber.moistureContent}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Woven Cane Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
              }}
            >
              <span>Woven Cane</span>
              <span style={{ color: 'var(--accent-brass)' }}>{activeCane}</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.65rem',
              }}
            >
              {caneOptions.map((cane) => {
                const active = activeCane === cane.name;
                return (
                  <button
                    key={cane.name}
                    type="button"
                    onClick={() => onSelectCane(cane.name)}
                    aria-pressed={active}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.7rem',
                      padding: '0.85rem 0.9rem',
                      border: active
                        ? '1px solid var(--accent-brass)'
                        : '1px solid var(--hairline)',
                      backgroundColor: active
                        ? 'var(--bg-surface)'
                        : 'transparent',
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: 'var(--ink-primary)',
                      transition: 'border-color 220ms ease, background-color 220ms ease',
                    }}
                  >
                    <span
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        backgroundColor: cane.swatchHex,
                        boxShadow: active
                          ? '0 0 0 2px var(--bg-canvas), 0 0 0 3.5px var(--accent-brass)'
                          : 'inset 0 0 0 1px rgba(255,255,255,0.2)',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>
                      {cane.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Architectural Dimension & Craft Ledger */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                marginBottom: '0.75rem',
              }}
            >
              Architectural Dimension &amp; Craft Ledger
            </div>

            <dl style={{ margin: 0, borderTop: '1px solid var(--hairline)' }}>
              {[
                { label: 'OVERALL DIMENSIONS', value: item.dimensions },
                { label: 'ARCHITECTURAL SPEC', value: item.seatSpec },
                { label: 'JOINERY SYSTEM', value: item.joinery },
                { label: 'SELECTED TIMBER', value: activeTimber },
                { label: 'WOVEN CANE', value: activeCane },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '1rem',
                    padding: '0.78rem 0',
                    borderBottom: '1px solid var(--hairline)',
                  }}
                >
                  <dt
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      letterSpacing: '0.14em',
                      color: 'var(--ink-muted)',
                      flexShrink: 0,
                    }}
                  >
                    {row.label}
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--ink-primary)',
                      textAlign: 'right',
                    }}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Action Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <button
              type="button"
              onClick={onOpenProvenance}
              style={{
                width: '100%',
                padding: '14px 20px',
                border: '1px solid var(--hairline-strong)',
                backgroundColor: 'transparent',
                color: 'var(--ink-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Material &amp; Care Dossier →
            </button>

            <MagneticWrapper maxPull={5} className="full-width-magnetic">
              <button
                type="button"
                onClick={onOpenCommission}
                style={{
                  width: '100%',
                  padding: '16px 24px',
                  borderRadius: '0px',
                  border: '1px solid var(--accent-brass)',
                  backgroundColor: 'var(--accent-terracotta)',
                  color: '#FBEADB',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Commission This Piece
              </button>
            </MagneticWrapper>
          </div>
        </div>
      </div>

      <style>{`
        .atelier-split-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
        }
        .atelier-viewport-col {
          position: sticky;
          top: var(--nav-height);
          height: calc(100vh - var(--nav-height));
          border-right: 1px solid var(--hairline);
          background-color: var(--bg-canvas);
          overflow: hidden;
        }
        .atelier-hud-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 12px;
          border: 1px solid var(--hairline);
          background-color: var(--bg-elevated);
          backdrop-filter: blur(10px);
          color: var(--ink-primary);
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
        }
        .atelier-hud-btn:hover {
          border-color: var(--accent-brass);
          color: var(--accent-brass);
        }
        .full-width-magnetic {
          width: 100%;
          display: block !important;
        }
        @media (max-width: 1023px) {
          .atelier-split-grid {
            grid-template-columns: 1fr;
          }
          .atelier-viewport-col {
            position: relative;
            top: 0;
            height: 52vh;
            min-height: 340px;
            border-right: none;
            border-bottom: 1px solid var(--hairline);
          }
        }
        @media (max-width: 520px) {
          .atelier-camera-btn {
            padding: 6px 8px !important;
            font-size: 0.56rem !important;
            letter-spacing: 0.08em !important;
          }
          .atelier-hud-btn {
            padding: 6px 9px;
            font-size: 0.58rem;
          }
        }
      `}</style>
    </section>
  );
}

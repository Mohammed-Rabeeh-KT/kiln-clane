import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { type NormalizedArchivePiece } from '../../data/catalogAdapter.ts';
import { ArchitecturalElevationSvg } from '../ui/ArchitecturalElevationSvg.tsx';

gsap.registerPlugin(ScrollTrigger);

interface CollectionExplorerProps {
  pieces: readonly NormalizedArchivePiece[];
  activeCode: string;
  onSelectPiece: (code: string) => void;
}

type ExplorerMode = 'index' | 'lookbook';

export function CollectionExplorer({
  pieces,
  activeCode,
  onSelectPiece,
}: CollectionExplorerProps) {
  const [mode, setMode] = useState<ExplorerMode>('index');
  const [hoveredPiece, setHoveredPiece] =
    useState<NormalizedArchivePiece | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.explorer-masked-line', {
        yPercent: 105,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (mode !== 'lookbook') return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.lookbook-card-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.lookbook-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [mode]);

  useEffect(() => {
    if (!previewCardRef.current) return;
    quickXRef.current = gsap.quickTo(previewCardRef.current, 'x', {
      duration: 0.26,
      ease: 'power3.out',
    });
    quickYRef.current = gsap.quickTo(previewCardRef.current, 'y', {
      duration: 0.26,
      ease: 'power3.out',
    });
  }, []);

  const handleRowPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    quickXRef.current?.(e.clientX + 24);
    quickYRef.current?.(e.clientY - 90);
  };

  return (
    <section
      id="archive"
      ref={sectionRef}
      style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: 'clamp(4rem, 7vw, 6.5rem) clamp(1.25rem, 3.5vw, 3rem)',
        borderBottom: '1px solid var(--hairline)',
        position: 'relative',
      }}
    >
      {/* Header & Instant Two-State Toggle */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.5rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '1.15rem',
            flexWrap: 'wrap',
          }}
        >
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
            <span className="masked-line-wrap">
              <span className="masked-line explorer-masked-line">
                The Permanent Archive
              </span>
            </span>
          </h2>
        </div>

        {/* Minimal Two-State Hairline Toggle */}
        <div
          role="tablist"
          aria-label="Archive view mode"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1.5rem',
          }}
        >
          {(
            [
              { id: 'index', label: 'Index' },
              { id: 'lookbook', label: 'Lookbook' },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                style={{
                  padding: '6px 0',
                  border: 'none',
                  borderBottom: active
                    ? '1px solid var(--accent-brass)'
                    : '1px solid transparent',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
                  transition:
                    'color 240ms ease-in-out, border-color 240ms ease-in-out',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE A: EDITORIAL INDEX (DEFAULT) */}
      {mode === 'index' && (
        <div
          onPointerMove={handleRowPointerMove}
          onPointerLeave={() => setHoveredPiece(null)}
          style={{ display: 'flex', flexDirection: 'column' }}
        >
          {pieces.map((piece) => {
            const isActive = piece.code === activeCode;
            return (
              <button
                key={piece.code}
                type="button"
                onClick={() => onSelectPiece(piece.code)}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    setHoveredPiece(piece);
                  }
                }}
                className="editorial-index-row"
                style={{
                  width: '100%',
                  background: isActive ? 'var(--bg-surface)' : 'transparent',
                  border: 'none',
                  borderBottom: '1px solid var(--hairline)',
                  padding: '1.35rem 0.75rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: 'var(--ink-primary)',
                }}
              >
                <span
                  className="editorial-row-code"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.12em',
                    color: 'var(--accent-brass)',
                  }}
                >
                  {piece.code}
                </span>

                <span className="editorial-row-name">{piece.name}</span>

                <span
                  className="editorial-row-material"
                  style={{
                    fontSize: '0.86rem',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {piece.defaultTimber} &bull; {piece.defaultCane}
                </span>

                <span
                  className="editorial-row-dims"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    fontVariantNumeric: 'tabular-nums',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {piece.dimensions}
                </span>

                <span
                  className="editorial-row-action"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '0.4rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: isActive
                      ? 'var(--accent-brass)'
                      : 'var(--ink-primary)',
                  }}
                >
                  <span>Inspect 3D</span>
                  <ArrowRight size={13} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* MODE B: ASYMMETRIC LOOKBOOK GALLERY */}
      {mode === 'lookbook' && (
        <div className="lookbook-grid">
          {pieces.map((piece, idx) => {
            const isWide = idx % 2 === 0;
            return (
              <article
                key={piece.code}
                className={`${
                  isWide ? 'lookbook-card-wide' : 'lookbook-card-tall'
                } lookbook-card-reveal`}
                style={{
                  border: '1px solid var(--hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  padding: 'clamp(1.25rem, 2.5vw, 2rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                }}
              >
                <div>
                  {/* Code + Category Hairline */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: '0.85rem',
                      borderBottom: '1px solid var(--hairline)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    <span style={{ color: 'var(--accent-brass)' }}>
                      {piece.code} • {piece.category}
                    </span>
                    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {piece.dimensions}
                    </span>
                  </div>

                  {/* Gallery Elevation Plate */}
                  <div
                    className="lookbook-plate"
                    onClick={() => onSelectPiece(piece.code)}
                    style={{
                      marginTop: '1.25rem',
                      padding: isWide ? '2.5rem 1.5rem' : '3rem 1.25rem',
                      border: '1px solid var(--hairline)',
                      backgroundColor: 'var(--bg-canvas)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      overflow: 'hidden',
                    }}
                  >
                    <div className="lookbook-plate-inner">
                      <ArchitecturalElevationSvg code={piece.code} />
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.65rem',
                      fontWeight: 400,
                      margin: 0,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {piece.name}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.88rem',
                      color: 'var(--ink-muted)',
                      lineHeight: 1.6,
                    }}
                  >
                    {piece.description}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--hairline)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.66rem',
                        letterSpacing: '0.1em',
                        color: 'var(--ink-muted)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {piece.joinery}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectPiece(piece.code)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-brass)',
                      }}
                    >
                      <span>Configure in 3D</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Cursor-Tracked Floating Preview Card (Desktop Fine-Pointer Only) */}
      <div
        ref={previewCardRef}
        aria-hidden="true"
        className="archive-floating-preview"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '240px',
          height: '180px',
          pointerEvents: 'none',
          zIndex: 60,
          opacity: hoveredPiece && mode === 'index' ? 1 : 0,
          transition: 'opacity 180ms ease',
          border: '1px solid var(--hairline-strong)',
          backgroundColor: 'var(--bg-elevated)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {hoveredPiece && (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.12em',
                color: 'var(--accent-brass)',
              }}
            >
              <span>{hoveredPiece.code}</span>
              <span style={{ display: 'inline-flex', gap: '4px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: hoveredPiece.defaultTimberMeta.swatchHex,
                  }}
                />
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: hoveredPiece.defaultCaneMeta.swatchHex,
                  }}
                />
              </span>
            </div>

            <div style={{ height: '74px' }}>
              <ArchitecturalElevationSvg code={hoveredPiece.code} />
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '3px',
                borderTop: '1px solid var(--hairline)',
                paddingTop: '6px',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.56rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-brass)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {hoveredPiece.joinery}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.08em',
                  color: 'var(--ink-muted)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {hoveredPiece.seatSpec}
              </div>
            </div>
          </>
        )}
      </div>

      <style>{`
        .editorial-index-row {
          display: grid;
          grid-template-columns: 80px 1.65fr 1.35fr 1.1fr 125px;
          align-items: center;
          gap: 1rem;
          transition: background-color 220ms ease;
        }
        .editorial-index-row:hover {
          background-color: var(--bg-surface) !important;
        }
        .editorial-row-name {
          font-family: var(--font-serif);
          font-size: clamp(1.5rem, 1.85vw, 1.85rem);
          font-weight: 400;
          transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .editorial-index-row:hover .editorial-row-name {
          transform: translateX(8px);
        }
        .lookbook-grid {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: clamp(1.5rem, 3vw, 3rem);
          margin-top: 2.5rem;
        }
        .lookbook-card-wide {
          grid-column: span 7;
        }
        .lookbook-card-tall {
          grid-column: span 5;
        }
        .lookbook-plate-inner {
          width: 100%;
          transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .lookbook-plate:hover .lookbook-plate-inner {
          transform: scale(1.03);
        }
        @media (pointer: coarse) {
          .archive-floating-preview {
            display: none !important;
          }
        }
        @media (max-width: 1024px) {
          .editorial-index-row {
            grid-template-columns: 70px 1fr 1.1fr auto;
          }
          .editorial-row-material {
            display: none;
          }
          .lookbook-card-wide,
          .lookbook-card-tall {
            grid-column: span 12;
          }
        }
        @media (max-width: 720px) {
          .editorial-index-row {
            grid-template-columns: 1fr auto;
            grid-template-areas:
              'code action'
              'name name'
              'dims dims';
            gap: 0.45rem 0.75rem;
            padding: 1.15rem 0.25rem !important;
          }
          .editorial-row-code {
            grid-area: code;
          }
          .editorial-row-action {
            grid-area: action;
          }
          .editorial-row-name {
            grid-area: name;
            font-size: 1.4rem !important;
          }
          .editorial-row-dims {
            grid-area: dims;
            display: block !important;
            font-size: 0.68rem !important;
          }
        }
      `}</style>
    </section>
  );
}

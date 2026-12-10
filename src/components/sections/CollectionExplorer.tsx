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
        y: 28,
        opacity: 0,
        duration: 0.75,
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
      duration: 0.28,
      ease: 'power3.out',
    });
    quickYRef.current = gsap.quickTo(previewCardRef.current, 'y', {
      duration: 0.28,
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
      id="collection-explorer"
      ref={sectionRef}
      style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: 'clamp(4rem, 7vw, 6.5rem) clamp(1.25rem, 3.5vw, 3rem)',
        borderBottom: '1px solid var(--hairline)',
        position: 'relative',
      }}
    >
      {/* Section Header & Segmented View Toggle */}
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
        <div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent-brass)',
              marginBottom: '0.75rem',
            }}
          >
            THE PERMANENT ARCHIVE — 01 TO{' '}
            {String(pieces.length).padStart(2, '0')}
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
            <span className="masked-line-wrap">
              <span className="masked-line explorer-masked-line">
                Curated Architectural Forms
              </span>
            </span>
          </h2>
        </div>

        {/* Segmented View Toggle */}
        <div
          role="tablist"
          aria-label="Collection view mode"
          style={{
            display: 'inline-flex',
            border: '1px solid var(--hairline)',
            backgroundColor: 'var(--bg-surface)',
            padding: '4px',
            gap: '4px',
          }}
        >
          {(
            [
              { id: 'index', label: '01 / Editorial Index' },
              { id: 'lookbook', label: '02 / Asymmetric Lookbook' },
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
                  padding: '9px 16px',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  backgroundColor: active
                    ? 'var(--accent-brass)'
                    : 'transparent',
                  color: active ? 'var(--cta-ink)' : 'var(--ink-muted)',
                  transition: 'background-color 250ms ease-in-out, color 250ms ease-in-out',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE A: EDITORIAL INDEX */}
      {mode === 'index' && (
        <div
          onPointerMove={handleRowPointerMove}
          onPointerLeave={() => setHoveredPiece(null)}
          style={{ display: 'flex', flexDirection: 'column' }}
        >
          {pieces.map((piece, idx) => {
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
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <span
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
                    color: 'var(--ink-muted)',
                  }}
                >
                  {piece.dimensions}
                </span>

                <span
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
                  <span>Configure in 3D</span>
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
                className={`${isWide ? 'lookbook-card-wide' : 'lookbook-card-tall'} lookbook-card-reveal`}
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
                  {/* Top Hairline Metadata Bar */}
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
                    <span>{piece.dimensions}</span>
                  </div>

                  {/* Architectural Elevation Plate */}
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
                        fontSize: '0.65rem',
                        letterSpacing: '0.1em',
                        padding: '4px 9px',
                        border: '1px solid var(--hairline)',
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
                      <span>Open in 3D Atelier</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Floating Cursor-Tracked Architectural Preview Card (Mode A) */}
      <div
        ref={previewCardRef}
        aria-hidden="true"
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
          grid-template-columns: 44px 80px 1.6fr 1.3fr 1.1fr 145px;
          align-items: center;
          gap: 1rem;
          transition: background-color 220ms ease;
        }
        .editorial-index-row:hover {
          background-color: var(--bg-surface) !important;
        }
        .editorial-row-name {
          font-family: var(--font-serif);
          font-size: clamp(1.35rem, 1.9vw, 1.75rem);
          font-weight: 400;
          transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .editorial-index-row:hover .editorial-row-name {
          transform: translateX(6px);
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
          transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .lookbook-plate:hover .lookbook-plate-inner {
          transform: scale(1.03);
        }
        @media (max-width: 1024px) {
          .editorial-index-row {
            grid-template-columns: 36px 70px 1fr auto;
          }
          .editorial-row-material,
          .editorial-row-dims {
            display: none;
          }
          .lookbook-card-wide,
          .lookbook-card-tall {
            grid-column: span 12;
          }
        }
      `}</style>
    </section>
  );
}

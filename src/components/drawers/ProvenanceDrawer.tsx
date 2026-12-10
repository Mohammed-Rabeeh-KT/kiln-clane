import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import {
  type NormalizedArchivePiece,
  TIMBER_FINISH_REGISTRY,
  CANE_WEAVE_REGISTRY,
  type TimberFinishName,
  type CaneWeaveName,
} from '../../data/catalogAdapter.ts';

interface ProvenanceDrawerProps {
  open: boolean;
  item: NormalizedArchivePiece;
  activeTimber: string;
  activeCane: string;
  onClose: () => void;
  onOpenCommission: () => void;
}

export function ProvenanceDrawer({
  open,
  item,
  activeTimber,
  activeCane,
  onClose,
  onOpenCommission,
}: ProvenanceDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const timer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', onKeyDown);
      };
    }
    previousFocusRef.current?.focus();
    previousFocusRef.current = null;
  }, [open, onClose]);

  const timberMeta =
    TIMBER_FINISH_REGISTRY[activeTimber as TimberFinishName] ??
    item.defaultTimberMeta;
  const caneMeta =
    CANE_WEAVE_REGISTRY[activeCane as CaneWeaveName] ?? item.defaultCaneMeta;

  return (
    <div
      aria-hidden={!open}
      {...(!open ? ({ inert: '' } as Record<string, string>) : {})}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        pointerEvents: open ? 'auto' : 'none',
        visibility: open ? 'visible' : 'hidden',
        transition: open
          ? 'visibility 0s linear 0s'
          : 'visibility 0s linear 360ms',
      }}
    >
      {/* Dimmed Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'var(--backdrop-tint)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          opacity: open ? 1 : 0,
          transition: 'opacity 320ms ease',
        }}
      />

      {/* Slide-Over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Material & Provenance Dossier"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'min(540px, 100vw)',
          backgroundColor: 'var(--bg-canvas)',
          borderLeft: '1px solid var(--hairline-strong)',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '1.5rem 1.75rem',
            borderBottom: '1px solid var(--hairline)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: 'var(--bg-surface)',
            position: 'sticky',
            top: 0,
            zIndex: 2,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--accent-brass)',
              }}
            >
              MATERIAL &amp; PROVENANCE DOSSIER • {item.code}
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.65rem',
                fontWeight: 400,
                margin: '0.25rem 0 0',
                color: 'var(--ink-primary)',
              }}
            >
              {item.name}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close provenance dossier"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '999px',
              border: '1px solid var(--hairline)',
              backgroundColor: 'transparent',
              color: 'var(--ink-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body Sections */}
        <div
          style={{
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem',
          }}
        >
          {/* 01. Timber Seasoning & Origin */}
          <section className="dossier-block">
            <div className="dossier-eyebrow">
              01. TIMBER SEASONING &amp; ORIGIN
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.5rem',
              }}
            >
              <span
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  backgroundColor: timberMeta.swatchHex,
                  border: '1px solid var(--hairline-strong)',
                }}
              />
              <strong style={{ fontSize: '0.95rem', color: 'var(--ink-primary)' }}>
                {timberMeta.name} ({timberMeta.moistureContent})
              </strong>
            </div>
            <p className="dossier-copy">
              {timberMeta.originNote}. Quarter-sawn timber slabs undergo 45 days
              of solar-assisted kiln seasoning until reaching{' '}
              {timberMeta.moistureContent} equilibrium—preventing seasonal warp
              across humid coastal and dry interior climates—before being
              hand-rubbed with pure tung oil and raw beeswax.
            </p>
          </section>

          {/* 02. Hand-Tensioned Octagonal Cane */}
          <section className="dossier-block">
            <div className="dossier-eyebrow">
              02. HAND-TENSIONED OCTAGONAL CANE
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.5rem',
              }}
            >
              <span
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  backgroundColor: caneMeta.swatchHex,
                  border: '1px solid var(--hairline-strong)',
                }}
              />
              <strong style={{ fontSize: '0.95rem', color: 'var(--ink-primary)' }}>
                {caneMeta.name}
              </strong>
            </div>
            <p className="dossier-copy">
              {caneMeta.patternLabel}. Master weavers soak selected Western
              Ghats rattan strands, tension an 8-way octagonal lattice by hand,
              and lock the perimeter directly into routed spline grooves for
              breathable structural elasticity.
            </p>
          </section>

          {/* 03. Structural Joinery Anatomy */}
          <section className="dossier-block">
            <div className="dossier-eyebrow">
              03. STRUCTURAL JOINERY ANATOMY
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--accent-brass)',
                marginBottom: '0.5rem',
              }}
            >
              {item.joinery}
            </div>
            <p className="dossier-copy">
              Zero ferrous screws or concealed knock-down hardware. Mechanical
              interlocks ({item.joinery}) paired with solid unlacquered brass
              pins allow natural seasonal timber micro-movement without
              loosening over decades.
            </p>
          </section>

          {/* 04. Longevity & Care Ritual */}
          <section className="dossier-block">
            <div className="dossier-eyebrow">04. LONGEVITY &amp; CARE RITUAL</div>
            <p className="dossier-copy">{item.careNotes}</p>
            <p className="dossier-copy" style={{ marginTop: '0.5rem' }}>
              Unlacquered brass hardware will oxidize gracefully into a warm
              antique bronze patina; raw unbleached linen cushions may be
              spot-cleaned with pH-neutral castile soap.
            </p>
          </section>
        </div>

        {/* Footer CTA */}
        <div
          style={{
            marginTop: 'auto',
            padding: '1.5rem 1.75rem',
            borderTop: '1px solid var(--hairline)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCommission();
            }}
            style={{
              width: '100%',
              padding: '14px 20px',
              border: '1px solid var(--accent-brass)',
              backgroundColor: 'var(--accent-terracotta)',
              color: '#FBEADB',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Proceed to Bespoke Commission →
          </button>
        </div>
      </aside>

      <style>{`
        .dossier-block {
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--hairline);
        }
        .dossier-block:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .dossier-eyebrow {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          color: var(--accent-brass);
          margin-bottom: 0.65rem;
        }
        .dossier-copy {
          margin: 0;
          font-size: 0.88rem;
          color: var(--ink-muted);
          line-height: 1.68;
        }
      `}</style>
    </div>
  );
}

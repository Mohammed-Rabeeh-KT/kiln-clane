import { useMemo, useState } from 'react';
import {
  CATALOG_CATEGORIES,
  filterPiecesByCategory,
  type NormalizedArchivePiece,
  type PieceCategory,
} from '../data/catalogAdapter.ts';
import { CollectionExplorer } from '../components/sections/CollectionExplorer.tsx';
import { ProductAtelier } from '../components/sections/ProductAtelier.tsx';
import { type CameraPreset } from '../components/three/ThreeViewport.tsx';

interface ArchivePageProps {
  pieces: readonly NormalizedArchivePiece[];
  selectedPiece: NormalizedArchivePiece;
  activeTimber: string;
  activeCane: string;
  cameraPreset: CameraPreset;
  onSelectPiece: (code: string) => void;
  onSelectTimber: (timber: string) => void;
  onSelectCane: (cane: string) => void;
  onSelectCameraPreset: (preset: CameraPreset) => void;
  onStepPiece: (direction: 'prev' | 'next') => void;
  onOpenProvenance: () => void;
  onOpenCommission: () => void;
}

export function ArchivePage({
  pieces,
  selectedPiece,
  activeTimber,
  activeCane,
  cameraPreset,
  onSelectPiece,
  onSelectTimber,
  onSelectCane,
  onSelectCameraPreset,
  onStepPiece,
  onOpenProvenance,
  onOpenCommission,
}: ArchivePageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | PieceCategory>(
    'All'
  );

  const filteredPieces = useMemo(() => {
    if (activeCategory === 'All') return pieces;
    return filterPiecesByCategory(activeCategory);
  }, [activeCategory, pieces]);

  return (
    <>
      {/* Archive Masthead & Dynamic Category Filter Bar */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(3rem, 5vw, 4.5rem)',
          paddingBottom: '2rem',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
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
                marginBottom: '0.65rem',
              }}
            >
              03 / THE PERMANENT ARCHIVE &amp; 3D ATELIER
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-h1)',
                fontWeight: 300,
                lineHeight: 1.02,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              Full Catalog &amp; Configurator
            </h1>
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter archive by category"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.45rem',
            }}
          >
            {CATALOG_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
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
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition:
                      'background-color 220ms ease, color 220ms ease, border-color 220ms ease',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <CollectionExplorer
        pieces={filteredPieces}
        activeCode={selectedPiece.code}
        onSelectPiece={onSelectPiece}
      />

      <ProductAtelier
        item={selectedPiece}
        activeTimber={activeTimber}
        activeCane={activeCane}
        cameraPreset={cameraPreset}
        onSelectTimber={onSelectTimber}
        onSelectCane={onSelectCane}
        onSelectCameraPreset={onSelectCameraPreset}
        onStepPiece={onStepPiece}
        onOpenProvenance={onOpenProvenance}
        onOpenCommission={onOpenCommission}
      />
    </>
  );
}

import { useCallback, useState } from 'react';
import {
  NORMALIZED_CATALOG,
  getPieceByCode,
} from './data/catalogAdapter.ts';
import { ThemeProvider } from './context/ThemeContext.tsx';
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from './providers/SmoothScrollProvider.tsx';
import { Preloader } from './components/layout/Preloader.tsx';
import { Navbar } from './components/layout/Navbar.tsx';
import { HeroSection } from './components/sections/HeroSection.tsx';
import { MaterialTickerSection } from './components/sections/MaterialTickerSection.tsx';
import { CollectionExplorer } from './components/sections/CollectionExplorer.tsx';
import { ProductAtelier } from './components/sections/ProductAtelier.tsx';
import { WorkshopStorySection } from './components/sections/WorkshopStorySection.tsx';
import { BespokeCommissionSection } from './components/sections/BespokeCommissionSection.tsx';
import { StudioContactSection } from './components/sections/StudioContactSection.tsx';
import { AtelierFooter } from './components/sections/AtelierFooter.tsx';
import { ProvenanceDrawer } from './components/drawers/ProvenanceDrawer.tsx';
import { CommissionModal } from './components/drawers/CommissionModal.tsx';
import { AtelierCursor } from './components/ui/AtelierCursor.tsx';
import { type CameraPreset } from './components/three/ThreeViewport.tsx';

function AtelierShell() {
  const { scrollTo } = useSmoothScroll();

  const [selectedCode, setSelectedCode] = useState<string>(
    NORMALIZED_CATALOG[0].code
  );
  const selectedPiece =
    getPieceByCode(selectedCode) ?? NORMALIZED_CATALOG[0];

  const [activeTimber, setActiveTimber] = useState<string>(
    selectedPiece.defaultTimber
  );
  const [activeCane, setActiveCane] = useState<string>(
    selectedPiece.defaultCane
  );
  const [cameraPreset, setCameraPreset] =
    useState<CameraPreset>('perspective');
  const [provenanceOpen, setProvenanceOpen] = useState(false);
  const [commissionOpen, setCommissionOpen] = useState(false);

  const selectPieceAndScroll = useCallback(
    (code: string) => {
      const next = getPieceByCode(code) ?? NORMALIZED_CATALOG[0];
      setSelectedCode(next.code);
      setActiveTimber(next.defaultTimber);
      setActiveCane(next.defaultCane);
      setCameraPreset('perspective');
      scrollTo('#atelier', -76, 1.2);
    },
    [scrollTo]
  );

  const selectPieceInPlace = useCallback((code: string) => {
    const next = getPieceByCode(code) ?? NORMALIZED_CATALOG[0];
    setSelectedCode(next.code);
    setActiveTimber(next.defaultTimber);
    setActiveCane(next.defaultCane);
    setCameraPreset('perspective');
  }, []);

  const stepPiece = useCallback(
    (direction: 'prev' | 'next') => {
      const idx = NORMALIZED_CATALOG.findIndex((p) => p.code === selectedCode);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx =
        direction === 'next'
          ? (safeIdx + 1) % NORMALIZED_CATALOG.length
          : (safeIdx - 1 + NORMALIZED_CATALOG.length) %
            NORMALIZED_CATALOG.length;
      selectPieceInPlace(NORMALIZED_CATALOG[nextIdx].code);
    },
    [selectedCode, selectPieceInPlace]
  );

  return (
    <>
      <div className="editorial-grain-overlay" aria-hidden="true" />
      <AtelierCursor />
      <Preloader />
      <Navbar />

      <main>
        <HeroSection
          flagshipPiece={NORMALIZED_CATALOG[0]}
          totalCount={NORMALIZED_CATALOG.length}
          onInspectFlagship={selectPieceAndScroll}
        />

        <MaterialTickerSection />

        <CollectionExplorer
          pieces={NORMALIZED_CATALOG}
          activeCode={selectedPiece.code}
          onSelectPiece={selectPieceAndScroll}
        />

        <ProductAtelier
          item={selectedPiece}
          activeTimber={activeTimber}
          activeCane={activeCane}
          cameraPreset={cameraPreset}
          onSelectTimber={setActiveTimber}
          onSelectCane={setActiveCane}
          onSelectCameraPreset={setCameraPreset}
          onStepPiece={stepPiece}
          onOpenProvenance={() => setProvenanceOpen(true)}
          onOpenCommission={() => scrollTo('#contact', -76, 1.15)}
        />

        <WorkshopStorySection />

        <section
          id="testimonials"
          className="atelier-container"
          aria-label="Architectural Clients & Endorsements"
          style={{
            paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)',
            paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-brass)',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            CLIENT &amp; ARCHITECT PERSPECTIVES
          </div>
          <blockquote
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.65rem, 2.8vw, 2.5rem)',
              fontWeight: 300,
              lineHeight: 1.22,
              color: 'var(--ink-primary)',
              maxWidth: '38ch',
            }}
          >
            &ldquo;The 46mm Nilambur teak slabs and wedged brass joinery hold
            their line across coastal monsoons without a millimeter of
            compromise.&rdquo;
          </blockquote>
          <div
            style={{
              marginTop: '1.15rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              color: 'var(--ink-muted)',
              textTransform: 'uppercase',
            }}
          >
            STUDIO MALABAR ARCHITECTURE — FORT KOCHI RESIDENCE
          </div>
        </section>

        <BespokeCommissionSection
          onOpenCommission={() => setCommissionOpen(true)}
        />

        <StudioContactSection
          selectedPiece={selectedPiece}
          activeTimber={activeTimber}
          activeCane={activeCane}
          onOpenCommission={() => setCommissionOpen(true)}
        />
      </main>

      <AtelierFooter
        pieces={NORMALIZED_CATALOG}
        onSelectPiece={selectPieceAndScroll}
      />

      <ProvenanceDrawer
        open={provenanceOpen}
        item={selectedPiece}
        activeTimber={activeTimber}
        activeCane={activeCane}
        onClose={() => setProvenanceOpen(false)}
        onOpenCommission={() => setCommissionOpen(true)}
      />

      <CommissionModal
        open={commissionOpen}
        item={selectedPiece}
        activeTimber={activeTimber}
        activeCane={activeCane}
        onSelectPiece={selectPieceInPlace}
        onClose={() => setCommissionOpen(false)}
      />
    </>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <AtelierShell />
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}

export default App;

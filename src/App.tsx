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
import { TestimonialsSection } from './components/sections/TestimonialsSection.tsx';
import { BespokeSampleSection } from './components/sections/BespokeSampleSection.tsx';
import {
  ContactSection,
  type InquiryMode,
} from './components/sections/ContactSection.tsx';
import { AtelierFooter } from './components/sections/AtelierFooter.tsx';
import { ProvenanceDrawer } from './components/drawers/ProvenanceDrawer.tsx';
import { CommissionModal } from './components/drawers/CommissionModal.tsx';
import { AtelierCursor } from './components/ui/AtelierCursor.tsx';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp.tsx';
import { type CameraPreset } from './components/three/ThreeViewport.tsx';

function AtelierShell() {
  const { scrollToSection } = useSmoothScroll();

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
  const [requestedSwatches, setRequestedSwatches] = useState<string[]>([]);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('Bespoke Piece');

  const selectPieceAndScroll = useCallback(
    (code: string) => {
      const next = getPieceByCode(code) ?? NORMALIZED_CATALOG[0];
      setSelectedCode(next.code);
      setActiveTimber(next.defaultTimber);
      setActiveCane(next.defaultCane);
      setCameraPreset('perspective');
      scrollToSection('#atelier', -76, 1.15);
    },
    [scrollToSection]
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

  const handleRequestSwatches = useCallback(
    (swatches: string[]) => {
      setRequestedSwatches(swatches);
      setInquiryMode('Sample Box');
      scrollToSection('#contact', -76, 1.15);
    },
    [scrollToSection]
  );

  const handleCommissionFromAtelier = useCallback(() => {
    setInquiryMode('Bespoke Piece');
    scrollToSection('#contact', -76, 1.15);
  }, [scrollToSection]);

  return (
    <>
      <div className="editorial-grain-overlay" aria-hidden="true" />
      <AtelierCursor />
      <Preloader />
      <Navbar />

      <main>
        <HeroSection
          flagshipPiece={NORMALIZED_CATALOG[0]}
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
          onOpenCommission={handleCommissionFromAtelier}
        />

        <WorkshopStorySection />

        <TestimonialsSection onSelectPiece={selectPieceAndScroll} />

        <BespokeSampleSection onRequestSwatches={handleRequestSwatches} />

        <ContactSection
          selectedPiece={selectedPiece}
          activeTimber={activeTimber}
          activeCane={activeCane}
          requestedSwatches={requestedSwatches}
          inquiryMode={inquiryMode}
          onChangeInquiryMode={setInquiryMode}
          onSelectPiece={selectPieceInPlace}
        />
      </main>

      <AtelierFooter
        pieces={NORMALIZED_CATALOG}
        onSelectPiece={selectPieceAndScroll}
      />

      <FloatingWhatsApp selectedPiece={selectedPiece} />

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

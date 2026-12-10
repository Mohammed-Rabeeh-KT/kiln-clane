import { useCallback, useState } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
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
import { PageTransition } from './components/layout/PageTransition.tsx';
import { AtelierFooter } from './components/sections/AtelierFooter.tsx';
import { ProvenanceDrawer } from './components/drawers/ProvenanceDrawer.tsx';
import { CommissionModal } from './components/drawers/CommissionModal.tsx';
import { AtelierCursor } from './components/ui/AtelierCursor.tsx';
import { type CameraPreset } from './components/three/ThreeViewport.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { StoryPage } from './pages/StoryPage.tsx';
import { ArchivePage } from './pages/ArchivePage.tsx';
import { BespokePage } from './pages/BespokePage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';

function AtelierShell() {
  const { scrollTo } = useSmoothScroll();
  const navigate = useNavigate();
  const { pathname } = useLocation();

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

      if (pathname !== '/' && pathname !== '/archive') {
        navigate('/archive');
        window.setTimeout(() => scrollTo('#atelier-stage'), 420);
      } else {
        scrollTo('#atelier-stage');
      }
    },
    [navigate, pathname, scrollTo]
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
      <Navbar onOpenCommission={() => setCommissionOpen(true)} />

      <main>
        <PageTransition>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  pieces={NORMALIZED_CATALOG}
                  selectedPiece={selectedPiece}
                  activeTimber={activeTimber}
                  activeCane={activeCane}
                  cameraPreset={cameraPreset}
                  onInspectFlagship={selectPieceAndScroll}
                  onSelectPiece={selectPieceAndScroll}
                  onSelectTimber={setActiveTimber}
                  onSelectCane={setActiveCane}
                  onSelectCameraPreset={setCameraPreset}
                  onStepPiece={stepPiece}
                  onOpenProvenance={() => setProvenanceOpen(true)}
                  onOpenCommission={() => setCommissionOpen(true)}
                />
              }
            />
            <Route path="/story" element={<StoryPage />} />
            <Route
              path="/archive"
              element={
                <ArchivePage
                  pieces={NORMALIZED_CATALOG}
                  selectedPiece={selectedPiece}
                  activeTimber={activeTimber}
                  activeCane={activeCane}
                  cameraPreset={cameraPreset}
                  onSelectPiece={selectPieceAndScroll}
                  onSelectTimber={setActiveTimber}
                  onSelectCane={setActiveCane}
                  onSelectCameraPreset={setCameraPreset}
                  onStepPiece={stepPiece}
                  onOpenProvenance={() => setProvenanceOpen(true)}
                  onOpenCommission={() => setCommissionOpen(true)}
                />
              }
            />
            <Route
              path="/bespoke"
              element={
                <BespokePage
                  onOpenCommission={() => setCommissionOpen(true)}
                />
              }
            />
            <Route
              path="/contact"
              element={
                <ContactPage
                  onOpenCommission={() => setCommissionOpen(true)}
                />
              }
            />
            <Route
              path="*"
              element={
                <HomePage
                  pieces={NORMALIZED_CATALOG}
                  selectedPiece={selectedPiece}
                  activeTimber={activeTimber}
                  activeCane={activeCane}
                  cameraPreset={cameraPreset}
                  onInspectFlagship={selectPieceAndScroll}
                  onSelectPiece={selectPieceAndScroll}
                  onSelectTimber={setActiveTimber}
                  onSelectCane={setActiveCane}
                  onSelectCameraPreset={setCameraPreset}
                  onStepPiece={stepPiece}
                  onOpenProvenance={() => setProvenanceOpen(true)}
                  onOpenCommission={() => setCommissionOpen(true)}
                />
              }
            />
          </Routes>
        </PageTransition>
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
      <BrowserRouter>
        <SmoothScrollProvider>
          <AtelierShell />
        </SmoothScrollProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

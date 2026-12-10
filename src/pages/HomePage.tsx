import { type NormalizedArchivePiece } from '../data/catalogAdapter.ts';
import { HeroSection } from '../components/sections/HeroSection.tsx';
import { MaterialTickerSection } from '../components/sections/MaterialTickerSection.tsx';
import { PhilosophySpreadSection } from '../components/sections/PhilosophySpreadSection.tsx';
import { CollectionExplorer } from '../components/sections/CollectionExplorer.tsx';
import { ProductAtelier } from '../components/sections/ProductAtelier.tsx';
import { JoineryBlueprintSection } from '../components/sections/JoineryBlueprintSection.tsx';
import { ProcessStripSection } from '../components/sections/ProcessStripSection.tsx';
import { type CameraPreset } from '../components/three/ThreeViewport.tsx';

interface HomePageProps {
  pieces: readonly NormalizedArchivePiece[];
  selectedPiece: NormalizedArchivePiece;
  activeTimber: string;
  activeCane: string;
  cameraPreset: CameraPreset;
  onInspectFlagship: (code: string) => void;
  onSelectPiece: (code: string) => void;
  onSelectTimber: (timber: string) => void;
  onSelectCane: (cane: string) => void;
  onSelectCameraPreset: (preset: CameraPreset) => void;
  onStepPiece: (direction: 'prev' | 'next') => void;
  onOpenProvenance: () => void;
  onOpenCommission: () => void;
}

export function HomePage({
  pieces,
  selectedPiece,
  activeTimber,
  activeCane,
  cameraPreset,
  onInspectFlagship,
  onSelectPiece,
  onSelectTimber,
  onSelectCane,
  onSelectCameraPreset,
  onStepPiece,
  onOpenProvenance,
  onOpenCommission,
}: HomePageProps) {
  return (
    <>
      <HeroSection
        flagshipPiece={pieces[0]}
        totalCount={pieces.length}
        onInspectFlagship={onInspectFlagship}
      />

      <MaterialTickerSection />

      <PhilosophySpreadSection />

      <CollectionExplorer
        pieces={pieces}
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

      <JoineryBlueprintSection />

      <ProcessStripSection />
    </>
  );
}

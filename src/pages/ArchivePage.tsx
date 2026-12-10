import { type NormalizedArchivePiece } from '../data/catalogAdapter.ts';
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
  return (
    <>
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
    </>
  );
}

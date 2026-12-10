import * as THREE from 'three';
import {
  CANE_WEAVE_REGISTRY,
  TIMBER_FINISH_REGISTRY,
  type CaneWeaveName,
  type TimberFinishName,
} from '../data/catalogAdapter.ts';
import {
  createBrushedBrassRoughnessTexture,
  createLinenTextures,
  createOctagonalCaneTextures,
  createWoodTextures,
} from './proceduralTextures.ts';

export interface AtelierMaterialSet {
  timber: THREE.MeshPhysicalMaterial;
  cane: THREE.MeshPhysicalMaterial;
  brass: THREE.MeshStandardMaterial;
  linen: THREE.MeshPhysicalMaterial;
  dispose: () => void;
}

const TIMBER_SEEDS: Record<TimberFinishName, number> = {
  'Kiln-Smoked Teak': 1021,
  'Malabar Rosewood': 2049,
  'Sun-Bleached Jackwood': 3077,
};

export function createAtelierMaterialSet(
  timberName: string,
  caneName: string
): AtelierMaterialSet {
  const timberKey: TimberFinishName =
    timberName in TIMBER_FINISH_REGISTRY
      ? (timberName as TimberFinishName)
      : 'Kiln-Smoked Teak';
  const caneKey: CaneWeaveName =
    caneName in CANE_WEAVE_REGISTRY
      ? (caneName as CaneWeaveName)
      : 'Natural Octagonal Rattan';

  const timberMeta = TIMBER_FINISH_REGISTRY[timberKey];
  const caneMeta = CANE_WEAVE_REGISTRY[caneKey];

  const woodTex = createWoodTextures(
    timberMeta.baseHex,
    timberMeta.grainHex,
    TIMBER_SEEDS[timberKey]
  );
  const caneTex = createOctagonalCaneTextures(caneMeta.isCarbon);
  const linenTex = createLinenTextures();
  const brassRoughTex = createBrushedBrassRoughnessTexture();

  const timber = new THREE.MeshPhysicalMaterial({
    map: woodTex.albedoMap,
    roughnessMap: woodTex.roughnessMap,
    bumpMap: woodTex.roughnessMap,
    bumpScale: 0.004,
    roughness: timberMeta.roughness,
    metalness: timberMeta.metalness,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
  });

  const cane = new THREE.MeshPhysicalMaterial({
    map: caneTex.albedoMap,
    bumpMap: caneTex.bumpMap,
    bumpScale: 0.012,
    roughness: caneMeta.roughness,
    metalness: caneMeta.metalness,
    sheen: 0.25,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color(caneMeta.swatchHex),
  });

  const brass = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#C5964B'),
    metalness: 0.92,
    roughness: 0.24,
    roughnessMap: brassRoughTex,
  });

  const linen = new THREE.MeshPhysicalMaterial({
    map: linenTex.albedoMap,
    bumpMap: linenTex.bumpMap,
    bumpScale: 0.006,
    roughness: 0.92,
    metalness: 0.0,
    sheen: 0.85,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color('#F5EFE4'),
  });

  const dispose = () => {
    woodTex.albedoMap.dispose();
    woodTex.roughnessMap.dispose();
    caneTex.albedoMap.dispose();
    caneTex.bumpMap.dispose();
    linenTex.albedoMap.dispose();
    linenTex.bumpMap.dispose();
    brassRoughTex.dispose();

    timber.dispose();
    cane.dispose();
    brass.dispose();
    linen.dispose();
  };

  return { timber, cane, brass, linen, dispose };
}

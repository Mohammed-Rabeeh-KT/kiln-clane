import * as THREE from 'three';

/**
 * Deterministic PRNG (Mulberry32) so procedural textures never flicker
 * or vary across renders.
 */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface WoodTexturePair {
  albedoMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

export function createWoodTextures(
  baseHex: string,
  grainHex: string,
  seed: number
): WoodTexturePair {
  const size = 512;
  const rng = createSeededRandom(seed);

  // Albedo canvas (SRGBColorSpace)
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d');

  // Roughness / micro-grain canvas (NoColorSpace)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  if (aCtx && rCtx) {
    aCtx.fillStyle = baseHex;
    aCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = '#909090';
    rCtx.fillRect(0, 0, size, size);

    // Subtle cathedral & longitudinal timber grain
    for (let i = 0; i < 180; i++) {
      const yBase = (i / 180) * size;
      const alpha = 0.08 + rng() * 0.16;
      const lineWidth = 0.8 + rng() * 2.2;
      const freq = 0.012 + rng() * 0.01;
      const phase = rng() * Math.PI * 2;

      aCtx.beginPath();
      aCtx.strokeStyle = grainHex;
      aCtx.globalAlpha = alpha;
      aCtx.lineWidth = lineWidth;

      rCtx.beginPath();
      rCtx.strokeStyle = i % 3 === 0 ? '#686868' : '#B4B4B4';
      rCtx.globalAlpha = 0.28;
      rCtx.lineWidth = lineWidth;

      for (let x = 0; x <= size; x += 16) {
        const wave =
          Math.sin(x * freq + phase) * 3.8 +
          Math.cos(x * freq * 0.5 + i * 0.18) * 1.4;
        if (x === 0) {
          aCtx.moveTo(x, yBase + wave);
          rCtx.moveTo(x, yBase + wave);
        } else {
          aCtx.lineTo(x, yBase + wave);
          rCtx.lineTo(x, yBase + wave);
        }
      }
      aCtx.stroke();
      rCtx.stroke();
    }
    aCtx.globalAlpha = 1;
    rCtx.globalAlpha = 1;
  }

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.wrapS = THREE.RepeatWrapping;
  albedoMap.wrapT = THREE.RepeatWrapping;
  albedoMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = 4;

  return { albedoMap, roughnessMap };
}

export interface CaneTexturePair {
  albedoMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

export function createOctagonalCaneTextures(isCarbon: boolean): CaneTexturePair {
  const size = 256;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const strandPrimary = isCarbon ? '#4A4037' : '#D4AF72';
  const strandShadow = isCarbon ? '#241E19' : '#85602C';
  const strandHighlight = isCarbon ? '#665A4F' : '#EBCE9A';
  const voidColor = isCarbon ? '#14100D' : '#3C2814';

  if (aCtx && bCtx) {
    // Deep recessed background for octagonal apertures
    aCtx.fillStyle = voidColor;
    aCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = '#181818';
    bCtx.fillRect(0, 0, size, size);

    const step = 32;

    // Orthogonal warp & weft rattan strands
    for (let i = 0; i <= size; i += step) {
      // Vertical strand
      aCtx.fillStyle = strandShadow;
      aCtx.fillRect(i - 4, 0, 8, size);
      aCtx.fillStyle = strandPrimary;
      aCtx.fillRect(i - 2.5, 0, 5, size);

      bCtx.fillStyle = '#B8B8B8';
      bCtx.fillRect(i - 3, 0, 6, size);

      // Horizontal strand
      aCtx.fillStyle = strandShadow;
      aCtx.fillRect(0, i - 4, size, 8);
      aCtx.fillStyle = strandPrimary;
      aCtx.fillRect(0, i - 2.5, size, 5);

      bCtx.fillStyle = '#C8C8C8';
      bCtx.fillRect(0, i - 3, size, 6);
    }

    // Diagonal octagonal cane cross-strands
    aCtx.lineCap = 'butt';
    bCtx.lineCap = 'butt';
    for (let i = -size; i <= size * 2; i += step) {
      aCtx.strokeStyle = strandHighlight;
      aCtx.lineWidth = 3.2;
      aCtx.beginPath();
      aCtx.moveTo(i, 0);
      aCtx.lineTo(i + size, size);
      aCtx.stroke();

      aCtx.beginPath();
      aCtx.moveTo(i + size, 0);
      aCtx.lineTo(i, size);
      aCtx.stroke();

      bCtx.strokeStyle = '#EDEDED';
      bCtx.lineWidth = 3.2;
      bCtx.beginPath();
      bCtx.moveTo(i, 0);
      bCtx.lineTo(i + size, size);
      bCtx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(i + size, 0);
      bCtx.lineTo(i, size);
      bCtx.stroke();
    }
  }

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.wrapS = THREE.RepeatWrapping;
  albedoMap.wrapT = THREE.RepeatWrapping;
  albedoMap.repeat.set(4, 4);
  albedoMap.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 4);
  bumpMap.anisotropy = 4;

  return { albedoMap, bumpMap };
}

export interface LinenTexturePair {
  albedoMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

export function createLinenTextures(): LinenTexturePair {
  const size = 256;
  const rng = createSeededRandom(4096);

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (aCtx && bCtx) {
    aCtx.fillStyle = '#EAE2D3';
    aCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    for (let i = 0; i < size; i += 4) {
      const shade = 0.04 + rng() * 0.05;
      aCtx.fillStyle = `rgba(60, 45, 32, ${shade})`;
      aCtx.fillRect(i, 0, 1.5, size);
      aCtx.fillRect(0, i, size, 1.5);

      bCtx.fillStyle = i % 8 === 0 ? '#A8A8A8' : '#646464';
      bCtx.fillRect(i, 0, 1.5, size);
      bCtx.fillRect(0, i, size, 1.5);
    }
  }

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.wrapS = THREE.RepeatWrapping;
  albedoMap.wrapT = THREE.RepeatWrapping;
  albedoMap.repeat.set(3, 3);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 3);

  return { albedoMap, bumpMap };
}

export function createBrushedBrassRoughnessTexture(): THREE.CanvasTexture {
  const size = 256;
  const rng = createSeededRandom(7919);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#525252';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 2) {
      const v = Math.floor(60 + rng() * 48);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, size, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

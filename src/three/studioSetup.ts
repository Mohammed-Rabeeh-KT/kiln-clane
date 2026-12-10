import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface StudioRig {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  shadowPlane: THREE.Mesh;
  studioDisc: THREE.Mesh;
  envRenderTarget: THREE.WebGLRenderTarget;
  dispose: () => void;
}

function createStudioDiscTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 256);
    grad.addColorStop(0, 'rgba(230, 155, 95, 0.14)');
    grad.addColorStop(0.5, 'rgba(175, 101, 53, 0.05)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createStudioRig(width: number, height: number): StudioRig {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(Math.max(1, width), Math.max(1, height));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Studio Image-Based Lighting via RoomEnvironment
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envRenderTarget.texture;
  scene.environmentIntensity = 0.72;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(
    36,
    Math.max(1, width) / Math.max(1, height),
    0.05,
    60
  );
  camera.position.set(2.3, 1.35, 2.5);

  // Warm Soft Shadow-Casting Key Light
  const keyLight = new THREE.DirectionalLight(0xfff3e4, 2.2);
  keyLight.position.set(3.2, 4.8, 3.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 2048;
  keyLight.shadow.mapSize.height = 2048;
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 14;
  keyLight.shadow.camera.left = -2.2;
  keyLight.shadow.camera.right = 2.2;
  keyLight.shadow.camera.top = 2.2;
  keyLight.shadow.camera.bottom = -2.2;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.015;
  scene.add(keyLight);

  // Cool Rear Rim Light to Sculpt Wood Bevels & Cane Edges
  const rimLight = new THREE.DirectionalLight(0xcfe0f5, 0.85);
  rimLight.position.set(-3.4, 2.6, -3.2);
  scene.add(rimLight);

  // Grounded ShadowMaterial Floor Plane at y = 0
  const shadowGeo = new THREE.PlaneGeometry(14, 14);
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.28 });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  // Subtle Studio Radial Gradient Disc Beneath Piece
  const discTex = createStudioDiscTexture();
  const discGeo = new THREE.PlaneGeometry(4.2, 4.2);
  const discMat = new THREE.MeshBasicMaterial({
    map: discTex,
    transparent: true,
    depthWrite: false,
  });
  const studioDisc = new THREE.Mesh(discGeo, discMat);
  studioDisc.rotation.x = -Math.PI / 2;
  studioDisc.position.y = -0.001;
  scene.add(studioDisc);

  const dispose = () => {
    shadowGeo.dispose();
    shadowMat.dispose();
    discGeo.dispose();
    discMat.dispose();
    discTex.dispose();
    envRenderTarget.dispose();
    renderer.dispose();
  };

  return {
    renderer,
    scene,
    camera,
    keyLight,
    rimLight,
    shadowPlane,
    studioDisc,
    envRenderTarget,
    dispose,
  };
}

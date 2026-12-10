import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';
import { type NormalizedArchivePiece } from '../../data/catalogAdapter.ts';
import { createStudioRig, type StudioRig } from '../../three/studioSetup.ts';
import {
  createAtelierMaterialSet,
  type AtelierMaterialSet,
} from '../../three/materialFactory.ts';
import {
  buildFurnitureAssembly,
  type BuiltFurnitureAssembly,
} from '../../three/furnitureBuilders.ts';

export type CameraPreset = 'perspective' | 'elevation' | 'detail' | 'reset';

export interface ThreeViewportProps {
  item: NormalizedArchivePiece;
  activeTimber: string;
  activeCane: string;
  cameraPreset: CameraPreset;
  onStatsReady?: (dims: { radius: number }) => void;
}

export function ThreeViewport({
  item,
  activeTimber,
  activeCane,
  cameraPreset,
  onStatsReady,
}: ThreeViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<StudioRig | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const assemblyRef = useRef<BuiltFurnitureAssembly | null>(null);
  const materialsRef = useRef<AtelierMaterialSet | null>(null);
  const metricsRef = useRef<{ radius: number; centerY: number }>({
    radius: 1.0,
    centerY: 0.4,
  });

  // 1. Initialize WebGLRenderer, IBL, Lighting, OrbitControls & ResizeObserver once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    const rig = createStudioRig(width, height);
    rigRef.current = rig;

    container.appendChild(rig.renderer.domElement);
    rig.renderer.domElement.style.display = 'block';
    rig.renderer.domElement.style.width = '100%';
    rig.renderer.domElement.style.height = '100%';
    rig.renderer.domElement.style.outline = 'none';

    const controls = new OrbitControls(rig.camera, rig.renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minPolarAngle = 0.12 * Math.PI;
    controls.maxPolarAngle = 0.485 * Math.PI;
    controlsRef.current = controls;

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      controls.update();
      rig.renderer.render(rig.scene, rig.camera);
    };
    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        rig.camera.aspect = w / h;
        rig.camera.updateProjectionMatrix();
        rig.renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();

      if (assemblyRef.current) {
        rig.scene.remove(assemblyRef.current.group);
        assemblyRef.current.dispose();
        assemblyRef.current = null;
      }
      if (materialsRef.current) {
        materialsRef.current.dispose();
        materialsRef.current = null;
      }

      rig.dispose();
      if (rig.renderer.domElement.parentNode === container) {
        container.removeChild(rig.renderer.domElement);
      }
      rigRef.current = null;
      controlsRef.current = null;
    };
  }, []);

  // 2. Rebuild procedural joinery assembly & PBR materials whenever piece or finishes change
  useEffect(() => {
    const rig = rigRef.current;
    const controls = controlsRef.current;
    if (!rig || !controls) return;

    // Dispose previous assembly & material set strictly
    if (assemblyRef.current) {
      rig.scene.remove(assemblyRef.current.group);
      assemblyRef.current.dispose();
      assemblyRef.current = null;
    }
    if (materialsRef.current) {
      materialsRef.current.dispose();
      materialsRef.current = null;
    }

    const mats = createAtelierMaterialSet(activeTimber, activeCane);
    materialsRef.current = mats;

    const assembly = buildFurnitureAssembly(item.code, mats);
    assemblyRef.current = assembly;
    rig.scene.add(assembly.group);

    metricsRef.current = {
      radius: assembly.boundingRadius,
      centerY: assembly.centerY,
    };

    // Derive zoom bounds from bounding sphere radius
    controls.minDistance = assembly.boundingRadius * 1.15;
    controls.maxDistance = assembly.boundingRadius * 4.4;
    controls.target.set(0, assembly.centerY, 0);
    controls.update();

    onStatsReady?.({ radius: assembly.boundingRadius });
  }, [item.code, activeTimber, activeCane, onStatsReady]);

  // 3. Smooth GSAP Camera Preset Transitions
  useEffect(() => {
    const rig = rigRef.current;
    const controls = controlsRef.current;
    if (!rig || !controls) return;

    const { radius, centerY } = metricsRef.current;
    const dist = Math.max(1.8, radius * 2.55);

    let nextPos = new THREE.Vector3(dist * 0.72, centerY + dist * 0.42, dist * 0.76);
    let nextTarget = new THREE.Vector3(0, centerY, 0);

    if (cameraPreset === 'elevation') {
      nextPos = new THREE.Vector3(0, centerY + 0.08, dist * 1.08);
      nextTarget = new THREE.Vector3(0, centerY, 0);
    } else if (cameraPreset === 'detail') {
      nextPos = new THREE.Vector3(dist * 0.42, centerY + dist * 0.16, dist * 0.48);
      nextTarget = new THREE.Vector3(0, centerY + 0.08, 0);
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      rig.camera.position.copy(nextPos);
      controls.target.copy(nextTarget);
      controls.update();
      return;
    }

    gsap.killTweensOf(rig.camera.position);
    gsap.killTweensOf(controls.target);

    gsap.to(rig.camera.position, {
      x: nextPos.x,
      y: nextPos.y,
      z: nextPos.z,
      duration: 0.75,
      ease: 'power3.out',
      onUpdate: () => controls.update(),
    });
    gsap.to(controls.target, {
      x: nextTarget.x,
      y: nextTarget.y,
      z: nextTarget.z,
      duration: 0.75,
      ease: 'power3.out',
      onUpdate: () => controls.update(),
    });
  }, [cameraPreset, item.code]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        cursor: 'grab',
        touchAction: 'none',
      }}
      aria-label={`Interactive 3D viewport for ${item.name}`}
    />
  );
}

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { type AtelierMaterialSet } from './materialFactory.ts';

export interface BuiltFurnitureAssembly {
  group: THREE.Group;
  boundingRadius: number;
  centerY: number;
  dispose: () => void;
}

function makeBeveledExtrude(
  shape: THREE.Shape,
  depth: number,
  bevelSize = 0.008,
  bevelThickness = 0.008
): THREE.ExtrudeGeometry {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize,
    bevelThickness,
    curveSegments: 32,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function makeTurnedBrassFerrule(
  radiusTop = 0.022,
  radiusBottom = 0.015,
  height = 0.075
): THREE.LatheGeometry {
  const points = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(radiusBottom, 0),
    new THREE.Vector2(radiusBottom * 1.05, height * 0.18),
    new THREE.Vector2(radiusTop * 0.92, height * 0.68),
    new THREE.Vector2(radiusTop, height * 0.92),
    new THREE.Vector2(radiusTop * 0.85, height),
  ];
  return new THREE.LatheGeometry(points, 56);
}

/**
 * KC-01: Vembanad Cantilever Lounge Chair
 * Continuous cantilevered sled frame (TubeGeometry + CatmullRomCurve3),
 * 108° raked side stiles (ExtrudeGeometry), RoundedBoxGeometry linen seat cushion,
 * framed octagonal rattan backrest, and turned brass cross-pins.
 */
function buildKC01(
  addMesh: (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos?: [number, number, number],
    rot?: [number, number, number]
  ) => void,
  mats: AtelierMaterialSet
) {
  const halfW = 0.34;

  // Continuous cantilevered sled side frames + armrests
  [-halfW, halfW].forEach((x) => {
    const sledCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, 0.032, -0.36),
      new THREE.Vector3(x, 0.032, 0.34),
      new THREE.Vector3(x, 0.38, 0.38),
      new THREE.Vector3(x, 0.62, 0.32),
      new THREE.Vector3(x, 0.60, -0.30),
    ]);
    addMesh(
      new THREE.TubeGeometry(sledCurve, 64, 0.024, 16, false),
      mats.timber
    );

    // 108° raked rear stile (ExtrudeGeometry)
    const stileShape = new THREE.Shape();
    stileShape.moveTo(-0.025, 0);
    stileShape.lineTo(0.025, 0);
    stileShape.lineTo(0.02, 0.82);
    stileShape.lineTo(-0.02, 0.82);
    stileShape.closePath();
    addMesh(
      makeBeveledExtrude(stileShape, 0.042, 0.006, 0.006),
      mats.timber,
      [x, 0.04, -0.30],
      [-0.31, Math.PI / 2, 0]
    );

    // Sculpted armrest plank
    addMesh(
      new RoundedBoxGeometry(0.072, 0.034, 0.68, 4, 0.008),
      mats.timber,
      [x, 0.615, 0.02],
      [-0.04, 0, 0]
    );

    // Brass mortise pins at structural intersections
    addMesh(
      new THREE.CylinderGeometry(0.011, 0.011, 0.078, 24),
      mats.brass,
      [x, 0.42, 0.35],
      [0, 0, Math.PI / 2]
    );
    addMesh(
      new THREE.CylinderGeometry(0.011, 0.011, 0.078, 24),
      mats.brass,
      [x, 0.58, -0.28],
      [0, 0, Math.PI / 2]
    );
  });

  // Cross-stretchers & turned brass tie-rod
  addMesh(
    new RoundedBoxGeometry(0.68, 0.045, 0.055, 4, 0.006),
    mats.timber,
    [0, 0.36, 0.33]
  );
  addMesh(
    new RoundedBoxGeometry(0.68, 0.045, 0.055, 4, 0.006),
    mats.timber,
    [0, 0.33, -0.26]
  );
  addMesh(
    new THREE.CylinderGeometry(0.009, 0.009, 0.72, 24),
    mats.brass,
    [0, 0.16, -0.18],
    [0, 0, Math.PI / 2]
  );

  // Seat deck & raw unbleached linen cushion
  addMesh(
    new RoundedBoxGeometry(0.64, 0.04, 0.62, 4, 0.008),
    mats.timber,
    [0, 0.38, 0.03],
    [-0.08, 0, 0]
  );
  addMesh(
    new RoundedBoxGeometry(0.62, 0.11, 0.58, 6, 0.026),
    mats.linen,
    [0, 0.455, 0.04],
    [-0.08, 0, 0]
  );

  // Framed octagonal rattan cane backrest (108° pitch)
  addMesh(
    new RoundedBoxGeometry(0.65, 0.52, 0.036, 4, 0.007),
    mats.timber,
    [0, 0.68, -0.34],
    [-0.31, 0, 0]
  );
  addMesh(
    new RoundedBoxGeometry(0.56, 0.42, 0.016, 2, 0.003),
    mats.cane,
    [0, 0.68, -0.335],
    [-0.31, 0, 0]
  );
}

/**
 * KC-02: Solis Woven Cane Daybed
 * Low 380mm architectural perimeter frame, double-woven rattan cane deck,
 * sloped cane bolster rail (TubeGeometry), cylindrical linen bolster,
 * and LatheGeometry turned brass feet.
 */
function buildKC02(
  addMesh: (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos?: [number, number, number],
    rot?: [number, number, number]
  ) => void,
  mats: AtelierMaterialSet
) {
  // Perimeter frame rails (scaled 2040 x 920 mm -> 2.04 x 0.92 m)
  addMesh(
    new RoundedBoxGeometry(2.04, 0.08, 0.085, 4, 0.01),
    mats.timber,
    [0, 0.34, 0.415]
  );
  addMesh(
    new RoundedBoxGeometry(2.04, 0.08, 0.085, 4, 0.01),
    mats.timber,
    [0, 0.34, -0.415]
  );
  [-0.98, 0.98].forEach((x) => {
    addMesh(
      new RoundedBoxGeometry(0.085, 0.08, 0.92, 4, 0.01),
      mats.timber,
      [x, 0.34, 0]
    );
  });

  // Double-woven rattan deck
  addMesh(
    new RoundedBoxGeometry(1.88, 0.026, 0.76, 3, 0.004),
    mats.cane,
    [0, 0.352, 0]
  );

  // Sloped cane bolster headboard rail
  const railCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.84, 0.38, -0.40),
    new THREE.Vector3(1.02, 0.60, -0.40),
    new THREE.Vector3(1.02, 0.60, 0.40),
    new THREE.Vector3(0.84, 0.38, 0.40),
  ]);
  addMesh(new THREE.TubeGeometry(railCurve, 64, 0.022, 16, false), mats.timber);
  addMesh(
    new RoundedBoxGeometry(0.022, 0.24, 0.74, 3, 0.004),
    mats.cane,
    [0.94, 0.50, 0],
    [0, 0, -0.58]
  );

  // Cylindrical linen bolster cushion
  addMesh(
    new THREE.CylinderGeometry(0.095, 0.095, 0.78, 32),
    mats.linen,
    [0.72, 0.45, 0],
    [Math.PI / 2, 0, 0]
  );

  // 4 tapered timber legs + LatheGeometry turned brass feet
  const legPositions: [number, number][] = [
    [-0.92, -0.37],
    [0.92, -0.37],
    [-0.92, 0.37],
    [0.92, 0.37],
  ];
  legPositions.forEach(([x, z]) => {
    addMesh(
      new THREE.CylinderGeometry(0.028, 0.022, 0.25, 24),
      mats.timber,
      [x, 0.195, z]
    );
    addMesh(makeTurnedBrassFerrule(0.022, 0.015, 0.075), mats.brass, [x, 0, z]);
  });
}

/**
 * KC-03: Monolith Kiln Dining Table
 * Twin book-matched 46mm chamfered slabs, flush brass butterfly bowties,
 * and architectural trestle plinth legs with mortised cross-stretcher.
 */
function buildKC03(
  addMesh: (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos?: [number, number, number],
    rot?: [number, number, number]
  ) => void,
  mats: AtelierMaterialSet
) {
  // Twin book-matched 46mm chamfered slabs (2.4m x 1.05m total)
  const slabShape = new THREE.Shape();
  slabShape.moveTo(-1.18, -0.25);
  slabShape.lineTo(1.18, -0.25);
  slabShape.lineTo(1.18, 0.25);
  slabShape.lineTo(-1.18, 0.25);
  slabShape.closePath();

  [-0.262, 0.262].forEach((z) => {
    addMesh(
      makeBeveledExtrude(slabShape, 0.042, 0.012, 0.012),
      mats.timber,
      [0, 0.732, z],
      [Math.PI / 2, 0, 0]
    );
  });

  // Inlaid flush brushed-brass butterfly bowties across central seam
  const bowtieShape = new THREE.Shape();
  bowtieShape.moveTo(-0.045, -0.028);
  bowtieShape.lineTo(0, -0.009);
  bowtieShape.lineTo(0.045, -0.028);
  bowtieShape.lineTo(0.045, 0.028);
  bowtieShape.lineTo(0, 0.009);
  bowtieShape.lineTo(-0.045, 0.028);
  bowtieShape.closePath();

  [-0.75, 0, 0.75].forEach((x) => {
    addMesh(
      makeBeveledExtrude(bowtieShape, 0.008, 0.001, 0.001),
      mats.brass,
      [x, 0.761, 0],
      [Math.PI / 2, 0, Math.PI / 2]
    );
  });

  // Architectural trestle plinth legs + mortised cross-stretcher
  [-0.78, 0.78].forEach((x) => {
    addMesh(
      new RoundedBoxGeometry(0.11, 0.70, 0.68, 4, 0.014),
      mats.timber,
      [x, 0.36, 0]
    );
    // Brass dowel accents on trestle face
    addMesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.125, 24),
      mats.brass,
      [x, 0.22, 0],
      [0, 0, Math.PI / 2]
    );
  });

  addMesh(
    new RoundedBoxGeometry(1.78, 0.075, 0.095, 4, 0.01),
    mats.timber,
    [0, 0.22, 0]
  );
}

/**
 * KC-04: Atelier Cane & Brass Credenza
 * Mitered carcass, recessed plinth with turned brass ferrules (LatheGeometry),
 * framed doors with octagonal cane panels, and milled solid brass bar pulls.
 */
function buildKC04(
  addMesh: (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos?: [number, number, number],
    rot?: [number, number, number]
  ) => void,
  mats: AtelierMaterialSet
) {
  // Carcass top, bottom, sides, and back
  addMesh(
    new RoundedBoxGeometry(1.85, 0.036, 0.46, 4, 0.008),
    mats.timber,
    [0, 0.79, 0]
  );
  addMesh(
    new RoundedBoxGeometry(1.85, 0.036, 0.46, 4, 0.008),
    mats.timber,
    [0, 0.23, 0]
  );
  [-0.907, 0.907].forEach((x) => {
    addMesh(
      new RoundedBoxGeometry(0.036, 0.56, 0.46, 4, 0.008),
      mats.timber,
      [x, 0.51, 0]
    );
  });
  addMesh(
    new RoundedBoxGeometry(1.80, 0.54, 0.024, 2, 0.004),
    mats.timber,
    [0, 0.51, -0.215]
  );

  // 4 framed doors with octagonal cane panels + milled brass bar pulls
  const doorCenters = [-0.66, -0.22, 0.22, 0.66];
  doorCenters.forEach((x, idx) => {
    // Door frame
    addMesh(
      new RoundedBoxGeometry(0.415, 0.50, 0.022, 3, 0.005),
      mats.timber,
      [x, 0.51, 0.215]
    );
    // Recessed cane panel
    addMesh(
      new RoundedBoxGeometry(0.34, 0.42, 0.012, 2, 0.002),
      mats.cane,
      [x, 0.51, 0.224]
    );
    // Milled solid brass bar pull
    const pullOffset = idx % 2 === 0 ? 0.16 : -0.16;
    addMesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.14, 24),
      mats.brass,
      [x + pullOffset, 0.51, 0.244]
    );
  });

  // Recessed plinth + 4 LatheGeometry turned brass feet
  addMesh(
    new RoundedBoxGeometry(1.68, 0.05, 0.36, 3, 0.006),
    mats.timber,
    [0, 0.185, 0]
  );
  [
    [-0.78, -0.15],
    [0.78, -0.15],
    [-0.78, 0.15],
    [0.78, 0.15],
  ].forEach(([x, z]) => {
    addMesh(
      new THREE.CylinderGeometry(0.022, 0.018, 0.10, 24),
      mats.timber,
      [x, 0.115, z]
    );
    addMesh(makeTurnedBrassFerrule(0.019, 0.013, 0.068), mats.brass, [x, 0, z]);
  });
}

/**
 * KC-05: Kochi Veranda Planter Chair
 * Wide sweeping 165mm plank armrests, exposed brass dowels, cane backrest,
 * and deep handloom linen cushions.
 */
function buildKC05(
  addMesh: (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos?: [number, number, number],
    rot?: [number, number, number]
  ) => void,
  mats: AtelierMaterialSet
) {
  [-0.35, 0.35].forEach((x) => {
    // Front & rear posts
    addMesh(
      new RoundedBoxGeometry(0.055, 0.62, 0.055, 4, 0.008),
      mats.timber,
      [x, 0.31, 0.34]
    );
    addMesh(
      new RoundedBoxGeometry(0.055, 0.84, 0.055, 4, 0.008),
      mats.timber,
      [x, 0.42, -0.34],
      [-0.14, 0, 0]
    );
    // Sweeping 165mm plank armrest
    addMesh(
      new RoundedBoxGeometry(0.155, 0.032, 0.86, 4, 0.01),
      mats.timber,
      [x, 0.62, 0.04],
      [-0.03, 0, 0]
    );
    // Exposed brass dowels
    addMesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.068, 24),
      mats.brass,
      [x, 0.638, 0.34]
    );
    addMesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.068, 24),
      mats.brass,
      [x, 0.618, -0.30]
    );
  });

  // Side rails & seat platform
  addMesh(
    new RoundedBoxGeometry(0.68, 0.045, 0.68, 4, 0.008),
    mats.timber,
    [0, 0.36, 0.0]
  );
  addMesh(
    new RoundedBoxGeometry(0.64, 0.14, 0.64, 6, 0.028),
    mats.linen,
    [0, 0.45, 0.02],
    [-0.05, 0, 0]
  );

  // Woven cane backrest + linen lumbar cushion
  addMesh(
    new RoundedBoxGeometry(0.66, 0.48, 0.035, 4, 0.006),
    mats.timber,
    [0, 0.66, -0.33],
    [-0.18, 0, 0]
  );
  addMesh(
    new RoundedBoxGeometry(0.58, 0.40, 0.016, 2, 0.003),
    mats.cane,
    [0, 0.66, -0.324],
    [-0.18, 0, 0]
  );
}

/**
 * KC-06: Plinth Low Courtyard Table
 * Monolithic chamfered top above a suspended woven rattan magazine shelf
 * and recessed shadow-gap plinth base.
 */
function buildKC06(
  addMesh: (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos?: [number, number, number],
    rot?: [number, number, number]
  ) => void,
  mats: AtelierMaterialSet
) {
  const topShape = new THREE.Shape();
  topShape.moveTo(-0.675, -0.39);
  topShape.lineTo(0.675, -0.39);
  topShape.lineTo(0.675, 0.39);
  topShape.lineTo(-0.675, 0.39);
  topShape.closePath();

  // Chamfered monolithic top (1350 x 780 x 340 mm)
  addMesh(
    makeBeveledExtrude(topShape, 0.042, 0.012, 0.012),
    mats.timber,
    [0, 0.312, 0],
    [Math.PI / 2, 0, 0]
  );

  // Suspended woven rattan magazine shelf
  addMesh(
    new RoundedBoxGeometry(1.12, 0.028, 0.60, 4, 0.006),
    mats.timber,
    [0, 0.175, 0]
  );
  addMesh(
    new RoundedBoxGeometry(1.02, 0.014, 0.52, 2, 0.003),
    mats.cane,
    [0, 0.186, 0]
  );

  // Vertical shadow-gap piers & recessed plinth base
  [-0.48, 0.48].forEach((x) => {
    addMesh(
      new RoundedBoxGeometry(0.065, 0.24, 0.52, 4, 0.008),
      mats.timber,
      [x, 0.18, 0]
    );
    addMesh(
      new THREE.CylinderGeometry(0.011, 0.011, 0.075, 24),
      mats.brass,
      [x, 0.24, 0.25],
      [Math.PI / 2, 0, 0]
    );
  });

  addMesh(
    new RoundedBoxGeometry(1.08, 0.06, 0.56, 4, 0.008),
    mats.timber,
    [0, 0.03, 0]
  );
}

export function buildFurnitureAssembly(
  code: string,
  mats: AtelierMaterialSet
): BuiltFurnitureAssembly {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];

  const addMesh = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos?: [number, number, number],
    rot?: [number, number, number]
  ) => {
    geometries.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    if (pos) mesh.position.set(pos[0], pos[1], pos[2]);
    if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };

  switch (code) {
    case 'KC-01':
      buildKC01(addMesh, mats);
      break;
    case 'KC-02':
      buildKC02(addMesh, mats);
      break;
    case 'KC-03':
      buildKC03(addMesh, mats);
      break;
    case 'KC-04':
      buildKC04(addMesh, mats);
      break;
    case 'KC-05':
      buildKC05(addMesh, mats);
      break;
    case 'KC-06':
      buildKC06(addMesh, mats);
      break;
    default:
      buildKC01(addMesh, mats);
      break;
  }

  // Ground assembly flush at y = 0 and center on x = 0, z = 0
  group.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(group);
  const center = new THREE.Vector3();
  box.getCenter(center);

  group.position.x -= center.x;
  group.position.z -= center.z;
  group.position.y -= box.min.y;

  group.updateMatrixWorld(true);
  const groundedBox = new THREE.Box3().setFromObject(group);
  const sphere = new THREE.Sphere();
  groundedBox.getBoundingSphere(sphere);

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
  };

  return {
    group,
    boundingRadius: Math.max(0.5, sphere.radius),
    centerY: sphere.center.y,
    dispose,
  };
}

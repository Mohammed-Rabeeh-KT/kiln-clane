/**
 * NON-DESTRUCTIVE CATALOG ADAPTER
 *
 * Imports raw catalog definitions untouched from ./rawCatalog.ts and exports
 * normalized, strongly typed product records enriched with safe fallback
 * material, swatch, geometry archetype, and care metadata for UI & 3D stages.
 *
 * Rules:
 * - Never deletes or mutates any field on RawArchivePiece.
 * - Zero pricing, zero cart, zero checkout fields.
 */

import {
  ARCHIVE_PIECES,
  RAW_ATELIER_INFO,
  STUDIO_WHATSAPP_NUMBER,
  type RawArchivePiece,
} from './rawCatalog.ts';

export type PieceCategory = 'Seating' | 'Daybeds' | 'Tables' | 'Storage';

export type TimberFinishName =
  | 'Kiln-Smoked Teak'
  | 'Malabar Rosewood'
  | 'Sun-Bleached Jackwood';

export type CaneWeaveName =
  | 'Natural Octagonal Rattan'
  | 'Smoked Carbon Cane';

export type GeometryArchetype =
  | 'cantilever-chair'
  | 'planter-chair'
  | 'daybed'
  | 'dining-table'
  | 'credenza'
  | 'low-table';

export interface TimberFinishMeta {
  readonly name: TimberFinishName;
  readonly baseHex: string;
  readonly grainHex: string;
  readonly swatchHex: string;
  readonly roughness: number;
  readonly metalness: number;
  readonly moistureContent: string;
  readonly originNote: string;
}

export interface CaneWeaveMeta {
  readonly name: CaneWeaveName;
  readonly swatchHex: string;
  readonly baseHex: string;
  readonly isCarbon: boolean;
  readonly roughness: number;
  readonly metalness: number;
  readonly patternLabel: string;
}

export interface ParsedDimensionsMm {
  readonly width: number;
  readonly depth: number;
  readonly height: number;
  readonly formatted: string;
}

export interface GeometryMeta {
  readonly archetype: GeometryArchetype;
  readonly has3DConfiguratorMesh: boolean;
  readonly svgFallbackGroup: 'seating' | 'daybed' | 'table' | 'storage';
  readonly defaultCameraDistance: number;
}

export interface LookbookHotspotMeta {
  readonly inSituFeatured: boolean;
  readonly topPercent: number | null;
  readonly leftPercent: number | null;
}

export interface NormalizedArchivePiece extends RawArchivePiece {
  readonly raw: RawArchivePiece;
  readonly slug: string;
  readonly shortLabel: string;
  readonly normalizedCategory: PieceCategory;
  readonly parsedDimensionsMm: ParsedDimensionsMm;
  readonly defaultTimberMeta: TimberFinishMeta;
  readonly defaultCaneMeta: CaneWeaveMeta;
  readonly availableTimbers: readonly TimberFinishMeta[];
  readonly availableCanes: readonly CaneWeaveMeta[];
  readonly geometry: GeometryMeta;
  readonly lookbook: LookbookHotspotMeta;
  readonly seasoningSpec: string;
  readonly leadTime: string;
  readonly careNotes: string;
}

export const TIMBER_FINISH_REGISTRY: Readonly<Record<TimberFinishName, TimberFinishMeta>> = {
  'Kiln-Smoked Teak': {
    name: 'Kiln-Smoked Teak',
    baseHex: '#7A4B26',
    grainHex: '#3E220D',
    swatchHex: '#7A4B26',
    roughness: 0.42,
    metalness: 0.05,
    moistureContent: '8.2% MC',
    originNote: '45-day solar kiln seasoned Nilambur teak',
  },
  'Malabar Rosewood': {
    name: 'Malabar Rosewood',
    baseHex: '#361B14',
    grainHex: '#170804',
    swatchHex: '#361B14',
    roughness: 0.34,
    metalness: 0.05,
    moistureContent: '7.9% MC',
    originNote: 'Kiln-stabilized Malabar rosewood heartwood',
  },
  'Sun-Bleached Jackwood': {
    name: 'Sun-Bleached Jackwood',
    baseHex: '#B9873E',
    grainHex: '#734E18',
    swatchHex: '#B9873E',
    roughness: 0.46,
    metalness: 0.04,
    moistureContent: '8.4% MC',
    originNote: 'Solar-cured coastal Kerala jackwood',
  },
};

export const CANE_WEAVE_REGISTRY: Readonly<Record<CaneWeaveName, CaneWeaveMeta>> = {
  'Natural Octagonal Rattan': {
    name: 'Natural Octagonal Rattan',
    swatchHex: '#CFA96E',
    baseHex: '#CFA96E',
    isCarbon: false,
    roughness: 0.65,
    metalness: 0.02,
    patternLabel: 'Hand-loomed Western Ghats octagonal mesh',
  },
  'Smoked Carbon Cane': {
    name: 'Smoked Carbon Cane',
    swatchHex: '#433931',
    baseHex: '#362F29',
    isCarbon: true,
    roughness: 0.68,
    metalness: 0.03,
    patternLabel: 'Kiln-smoked charcoal octagonal rattan',
  },
};

const ALL_TIMBER_FINISHES: readonly TimberFinishMeta[] = Object.values(TIMBER_FINISH_REGISTRY);
const ALL_CANE_WEAVES: readonly CaneWeaveMeta[] = Object.values(CANE_WEAVE_REGISTRY);

const GEOMETRY_BY_CODE: Readonly<Record<string, GeometryMeta>> = {
  'KC-01': {
    archetype: 'cantilever-chair',
    has3DConfiguratorMesh: true,
    svgFallbackGroup: 'seating',
    defaultCameraDistance: 3.1,
  },
  'KC-02': {
    archetype: 'daybed',
    has3DConfiguratorMesh: true,
    svgFallbackGroup: 'daybed',
    defaultCameraDistance: 3.6,
  },
  'KC-03': {
    archetype: 'dining-table',
    has3DConfiguratorMesh: true,
    svgFallbackGroup: 'table',
    defaultCameraDistance: 3.8,
  },
  'KC-04': {
    archetype: 'credenza',
    has3DConfiguratorMesh: true,
    svgFallbackGroup: 'storage',
    defaultCameraDistance: 3.5,
  },
  'KC-05': {
    archetype: 'planter-chair',
    has3DConfiguratorMesh: false,
    svgFallbackGroup: 'seating',
    defaultCameraDistance: 3.1,
  },
  'KC-06': {
    archetype: 'low-table',
    has3DConfiguratorMesh: false,
    svgFallbackGroup: 'table',
    defaultCameraDistance: 3.2,
  },
};

const LOOKBOOK_BY_CODE: Readonly<Record<string, LookbookHotspotMeta>> = {
  'KC-01': { inSituFeatured: true, topPercent: 56, leftPercent: 24 },
  'KC-03': { inSituFeatured: true, topPercent: 66, leftPercent: 49 },
  'KC-04': { inSituFeatured: true, topPercent: 53, leftPercent: 77 },
};

const SHORT_LABELS_BY_CODE: Readonly<Record<string, string>> = {
  'KC-01': 'Vembanad Chair',
  'KC-02': 'Solis Daybed',
  'KC-03': 'Monolith Table',
  'KC-04': 'Atelier Credenza',
  'KC-05': 'Kochi Planter Chair',
  'KC-06': 'Plinth Low Table',
};

const DEFAULT_CARE_NOTES =
  'Dust with a dry cotton cloth. Re-burnish open-grain timber annually with pure tung oil & raw beeswax; mist natural rattan lightly in dry seasons to maintain tension.';

function parseDimensionsMm(rawDimensions: string): ParsedDimensionsMm {
  const match = rawDimensions.match(/(\d+)\s*[×x]\s*(\d+)\s*[×x]\s*(\d+)/i);
  if (!match) {
    return { width: 0, depth: 0, height: 0, formatted: rawDimensions };
  }
  return {
    width: Number(match[1]),
    depth: Number(match[2]),
    height: Number(match[3]),
    formatted: rawDimensions,
  };
}

function toSlug(code: string, name: string): string {
  return `${code}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function resolveCategory(rawCategory: string): PieceCategory {
  if (
    rawCategory === 'Seating' ||
    rawCategory === 'Daybeds' ||
    rawCategory === 'Tables' ||
    rawCategory === 'Storage'
  ) {
    return rawCategory;
  }
  return 'Seating';
}

function resolveTimber(timberName: string): TimberFinishMeta {
  if (timberName in TIMBER_FINISH_REGISTRY) {
    return TIMBER_FINISH_REGISTRY[timberName as TimberFinishName];
  }
  return TIMBER_FINISH_REGISTRY['Kiln-Smoked Teak'];
}

function resolveCane(caneName: string): CaneWeaveMeta {
  if (caneName in CANE_WEAVE_REGISTRY) {
    return CANE_WEAVE_REGISTRY[caneName as CaneWeaveName];
  }
  return CANE_WEAVE_REGISTRY['Natural Octagonal Rattan'];
}

function resolveGeometry(code: string, category: PieceCategory): GeometryMeta {
  if (code in GEOMETRY_BY_CODE) {
    return GEOMETRY_BY_CODE[code];
  }
  const fallbackByCategory: Record<PieceCategory, GeometryMeta> = {
    Seating: {
      archetype: 'cantilever-chair',
      has3DConfiguratorMesh: false,
      svgFallbackGroup: 'seating',
      defaultCameraDistance: 3.1,
    },
    Daybeds: {
      archetype: 'daybed',
      has3DConfiguratorMesh: false,
      svgFallbackGroup: 'daybed',
      defaultCameraDistance: 3.6,
    },
    Tables: {
      archetype: 'dining-table',
      has3DConfiguratorMesh: false,
      svgFallbackGroup: 'table',
      defaultCameraDistance: 3.8,
    },
    Storage: {
      archetype: 'credenza',
      has3DConfiguratorMesh: false,
      svgFallbackGroup: 'storage',
      defaultCameraDistance: 3.5,
    },
  };
  return fallbackByCategory[category];
}

export function normalizeArchivePiece(raw: RawArchivePiece): NormalizedArchivePiece {
  const normalizedCategory = resolveCategory(raw.category);

  return {
    ...raw,
    raw,
    slug: toSlug(raw.code, raw.name),
    shortLabel: SHORT_LABELS_BY_CODE[raw.code] ?? raw.name,
    normalizedCategory,
    parsedDimensionsMm: parseDimensionsMm(raw.dimensions),
    defaultTimberMeta: resolveTimber(raw.defaultTimber),
    defaultCaneMeta: resolveCane(raw.defaultCane),
    availableTimbers: ALL_TIMBER_FINISHES,
    availableCanes: ALL_CANE_WEAVES,
    geometry: resolveGeometry(raw.code, normalizedCategory),
    lookbook: LOOKBOOK_BY_CODE[raw.code] ?? {
      inSituFeatured: false,
      topPercent: null,
      leftPercent: null,
    },
    seasoningSpec: `${RAW_ATELIER_INFO.kilnSeasoningDays}-Day Solar Kiln (${RAW_ATELIER_INFO.targetMoistureContent})`,
    leadTime: RAW_ATELIER_INFO.commissionLeadTime,
    careNotes: DEFAULT_CARE_NOTES,
  };
}

export const NORMALIZED_CATALOG: readonly NormalizedArchivePiece[] =
  ARCHIVE_PIECES.map(normalizeArchivePiece);

export const CATALOG_CATEGORIES: readonly ('All' | PieceCategory)[] = [
  'All',
  'Seating',
  'Tables',
  'Daybeds',
  'Storage',
];

export function getPieceByCode(code: string): NormalizedArchivePiece | undefined {
  return NORMALIZED_CATALOG.find((piece) => piece.code === code);
}

export function filterPiecesByCategory(
  category: 'All' | PieceCategory
): readonly NormalizedArchivePiece[] {
  if (category === 'All') {
    return NORMALIZED_CATALOG;
  }
  return NORMALIZED_CATALOG.filter((piece) => piece.normalizedCategory === category);
}

export function buildCommissionWhatsAppUrl(
  piece: Pick<RawArchivePiece, 'code' | 'name' | 'dimensions'>,
  timber: string,
  cane: string
): string {
  const text = `Hello KILN & CANE Atelier, I would like to enquire about commissioning:\n• Piece: ${piece.name} (${piece.code})\n• Timber Finish: ${timber}\n• Cane Weave: ${cane}\n• Dimensions: ${piece.dimensions}\nPlease share availability, finish swatches, and bespoke lead time.`;
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export { ARCHIVE_PIECES, RAW_ATELIER_INFO, STUDIO_WHATSAPP_NUMBER };

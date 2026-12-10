export interface BrandColorSwatch {
  readonly name: string;
  readonly token: string;
  readonly hex: string;
  readonly role: 'canvas' | 'surface' | 'ink' | 'muted' | 'accent' | 'highlight';
}

export const BRAND_IDENTITY = {
  name: 'KILN & CLANE',
  subtitle: 'ARCHITECTURAL TIMBER & WOVEN',
  atelierTagline: 'CRAFTED JOINERY ATELIER',
  established: 'EST. 2024 • ATELIER',
  draftingCallouts: {
    moduleSpec: '46mm',
    joineryAngle: '90° JOINERY',
  },
  palette: {
    obsidian: [
      { name: 'Obsidian Canvas', token: '--bg-canvas', hex: '#100402', role: 'canvas' },
      { name: 'Smoked Umber', token: '--accent-umber', hex: '#5F2310', role: 'surface' },
      { name: 'Warm Parchment', token: '--ink-primary', hex: '#FBEADB', role: 'ink' },
      { name: 'Muted Stone', token: '--ink-muted', hex: '#8A7982', role: 'muted' },
      { name: 'Terracotta / Amber', token: '--accent-terracotta', hex: '#AF6535', role: 'accent' },
      { name: 'Brushed Brass', token: '--accent-brass', hex: '#E69B5F', role: 'highlight' },
    ] satisfies readonly BrandColorSwatch[],
    alabaster: [
      { name: 'Architectural Alabaster', token: '--bg-canvas', hex: '#FFFAF5', role: 'canvas' },
      { name: 'Warm Gallery Stone', token: '--bg-surface', hex: '#F5F5F5', role: 'surface' },
      { name: 'Carbon Ink', token: '--ink-primary', hex: '#111112', role: 'ink' },
      { name: 'Warm Slate', token: '--ink-muted', hex: '#5C5855', role: 'muted' },
      { name: 'Terracotta / Amber', token: '--accent-terracotta', hex: '#AF6535', role: 'accent' },
      { name: 'Smoked Umber', token: '--accent-brass', hex: '#5F2310', role: 'highlight' },
    ] satisfies readonly BrandColorSwatch[],
  },
  signatureMaterials: [
    'KILN-SMOKED TEAK',
    'NATURAL OCTAGONAL CANE',
    'RAW LINEN',
    'UNLACQUERED BRASS',
  ] as const,
  typography: {
    displaySerif: "'Cormorant Garamond', Georgia, serif",
    geometricSans: "'Plus Jakarta Sans', system-ui, sans-serif",
    tabularMono: "'JetBrains Mono', monospace",
  },
  assets: {
    monogramPng: '/brand/kc-monogram-2k.png',
    monogramTransparentPng: '/brand/kc-monogram-transparent.png',
    lockupDraftingPng: '/brand/kc-lockup-drafting.png',
    lockupTransparentPng: '/brand/kc-lockup-transparent.png',
    sealBadgePng: '/brand/kc-seal-badge.png',
    sealBadgeTransparentPng: '/brand/kc-seal-badge-transparent.png',
    plaqueWordmarkPng: '/brand/kc-plaque-wordmark.png',
    plaqueWordmarkTransparentPng: '/brand/kc-plaque-wordmark-transparent.png',
    appIconPng: '/brand/kc-app-icon.png',
    timberEngravedPlaquePng: '/brand/kc-timber-engraved-plaque.png',
    fullBrandBoardPng: '/brand/kc-brand-board-full.png',
    svg: {
      monogram: '/brand/svg/kc-monogram.svg',
      lockupHorizontal: '/brand/svg/kc-lockup-horizontal.svg',
      sealBadge: '/brand/svg/kc-seal-badge.svg',
      wordmarkMonument: '/brand/svg/kc-wordmark-monument.svg',
      favicon: '/brand/svg/kc-favicon.svg',
    },
  },
} as const;

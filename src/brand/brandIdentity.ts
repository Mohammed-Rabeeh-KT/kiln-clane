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
    displaySerif: "'Newsreader', Georgia, serif",
    geometricSans: "'DM Sans', system-ui, sans-serif",
    tabularMono: "'IBM Plex Mono', monospace",
  },
  assets: {
    monogramTransparentPng: '/brand/kc-monogram-transparent.png',
    sealBadgeTransparentPng: '/brand/kc-seal-badge-transparent.png',
    appIconPng: '/brand/kc-app-icon.png',
    svg: {
      favicon: '/brand/svg/kc-favicon.svg',
    },
  },
} as const;

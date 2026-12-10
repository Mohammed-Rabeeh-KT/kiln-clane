/**
 * RAW CATALOG DATA — UNTOUCHED MIRROR OF SOURCE DEFINITIONS
 * Source: kiln_cane_architectural_timber_woven_cane_atelier.html
 *
 * Non-destructive preservation layer:
 * - Zero mutations, zero deletions, zero pricing fields.
 * - Preserves 100% of original IDs (KC-01 through KC-06), names, dimensions,
 *   timber/cane defaults, seasoning specs (45-day solar kiln, 8.2% MC),
 *   and showroom/WhatsApp concierge details.
 */

export interface RawArchivePiece {
  readonly code: string;
  readonly name: string;
  readonly category: string;
  readonly dimensions: string;
  readonly seatSpec: string;
  readonly joinery: string;
  readonly defaultTimber: string;
  readonly defaultCane: string;
  readonly description: string;
}

export const STUDIO_WHATSAPP_NUMBER = '919847012345' as const;

export const ARCHIVE_PIECES: readonly RawArchivePiece[] = [
  {
    code: 'KC-01',
    name: 'Vembanad Cantilever Lounge Chair',
    category: 'Seating',
    dimensions: '740 × 860 × 890 mm',
    seatSpec: 'Seat Pitch: 108° Ergonomic Cantilever',
    joinery: 'Wedged Mortise-Tenon + Brass Pins',
    defaultTimber: 'Kiln-Smoked Teak',
    defaultCane: 'Natural Octagonal Rattan',
    description:
      'Cantilevered solid teak sled frame paired with hand-tensioned octagonal rattan cane backrest and a raw unbleached linen seat cushion.',
  },
  {
    code: 'KC-02',
    name: 'Solis Woven Cane Daybed',
    category: 'Daybeds',
    dimensions: '2040 × 920 × 620 mm',
    seatSpec: 'Deck Height: 380 mm Low Architectural Profile',
    joinery: 'Through-Tenon Frame + Turned Brass Feet',
    defaultTimber: 'Sun-Bleached Jackwood',
    defaultCane: 'Natural Octagonal Rattan',
    description:
      'Low-slung courtyard daybed featuring a breathable double-woven rattan deck, sloped cane bolster rail, and hand-turned brass ferrules.',
  },
  {
    code: 'KC-03',
    name: 'Monolith Kiln Dining Table',
    category: 'Tables',
    dimensions: '2400 × 1050 × 755 mm',
    seatSpec: 'Slab Thickness: 46 mm Chamfered Edge',
    joinery: 'Twin-Slab Brass Butterfly Bowties',
    defaultTimber: 'Kiln-Smoked Teak',
    defaultCane: 'Natural Octagonal Rattan',
    description:
      'Architectural dining centerpiece crafted from book-matched 46mm kiln-seasoned teak planks stabilized with flush unlacquered brass butterfly keys.',
  },
  {
    code: 'KC-04',
    name: 'Atelier Cane & Brass Credenza',
    category: 'Storage',
    dimensions: '1850 × 460 × 810 mm',
    seatSpec: 'Ventilated Interior Timber Shelving',
    joinery: 'Mitered Carcass + Solid Brass Pulls',
    defaultTimber: 'Malabar Rosewood',
    defaultCane: 'Smoked Carbon Cane',
    description:
      'Minimalist sideboard uniting dark Malabar rosewood cabinetry with acoustic-friendly woven rattan shutters and hand-milled brass pulls.',
  },
  {
    code: 'KC-05',
    name: 'Kochi Veranda Planter Chair',
    category: 'Seating',
    dimensions: '790 × 880 × 860 mm',
    seatSpec: 'Armrest Width: 165 mm Sweeping Plank',
    joinery: 'Exposed Brass Dowels + Cane Back',
    defaultTimber: 'Kiln-Smoked Teak',
    defaultCane: 'Natural Octagonal Rattan',
    description:
      'Contemporary evolution of the coastal planter armchair with wide sculptural armrests and deep handloom linen cushions.',
  },
  {
    code: 'KC-06',
    name: 'Plinth Low Courtyard Table',
    category: 'Tables',
    dimensions: '1350 × 780 × 340 mm',
    seatSpec: 'Recessed Shadow-Gap Plinth Base',
    joinery: 'Hidden Dovetail Apron + Cane Shelf',
    defaultTimber: 'Malabar Rosewood',
    defaultCane: 'Natural Octagonal Rattan',
    description:
      'Grounded architectural coffee table featuring a monolithic chamfered top above a suspended woven rattan magazine shelf.',
  },
] as const;

export const RAW_ATELIER_INFO = {
  brand: 'KILN & CANE',
  whatsappNumber: STUDIO_WHATSAPP_NUMBER,
  email: 'concierge@kilnandcane.in',
  domain: 'kilnandcane.in',
  kilnSeasoningDays: 45,
  targetMoistureContent: '8.2% MC',
  commissionLeadTime: '6–8 Weeks',
  hours: 'Tue – Sun: 10:30 – 19:30 IST',
  showrooms: [
    {
      name: 'Fort Kochi Gallery',
      address: '1/412 Princess Street, Fort Kochi, Kerala 682001',
    },
    {
      name: 'Calicut Kiln Atelier',
      address: 'Beypore Timber Wharf Road, Kozhikode, Kerala 673015',
    },
  ],
} as const;

import type { Fab } from '../types';

// Supplier sets by technology tier
export const EUV_LEADING = [
  'asml', 'amat', 'lrcx', 'tel', 'klac', 'asm', 'kokusai',
  'screen', 'ebara', 'lasertec', 'advantest', 'disco',
  'shinetsu', 'sumco', 'globalwafers', 'hoya', 'tok', 'entegris',
  'linde', 'airliquide', 'airproducts', 'resonac', 'jxmetals',
  'merck', 'fujimi', 'bruker', 'nova', 'onto', 'axcelis', 'mitsui',
];

export const N3_N5 = [
  ...EUV_LEADING,
  'ulvac', 'qnity', 'agc', 'photronics',
];

export const N7_N10 = [
  'asml', 'amat', 'lrcx', 'tel', 'klac', 'screen', 'ebara',
  'kokusai', 'advantest', 'disco', 'axcelis',
  'shinetsu', 'sumco', 'globalwafers', 'hoya', 'tok', 'entegris',
  'linde', 'airliquide', 'airproducts', 'resonac', 'jxmetals',
  'qnity', 'agc', 'fujimi', 'bruker', 'ulvac', 'photronics',
];

export const MATURE_16NM_PLUS = [
  'amat', 'lrcx', 'tel', 'klac', 'screen', 'ebara',
  'kokusai', 'advantest', 'canon', 'axcelis',
  'shinetsu', 'sumco', 'globalwafers', 'tok', 'entegris',
  'linde', 'airliquide', 'airproducts', 'resonac', 'jxmetals',
  'qnity', 'agc', 'fujimi', 'hoya', 'photronics',
];

export const COWOS_PACKAGING = [
  'canon', 'amat', 'lrcx', 'disco', 'sussmicrotec', 'tazmo',
  'scientech', 'shibaura', 'asmpt', 'allringtech', 'onto',
  'camtek', 'chromaate', 'kulickesoffa', 'besi',
  'unimicron', 'ibiden', 'eternal', 'entegris', 'ulvac',
  'grandprocess', 'mpi',
];

export const N2_A16 = [
  ...N3_N5,
  'sussmicrotec', 'tazmo', 'pentapro',
];

export const FABS: Fab[] = [
  {
    id: 'hsinchu-hq',
    name: 'Hsinchu Science Park',
    subtitle: 'HQ & R&D Center',
    location: 'Hsinchu, Taiwan',
    lat: 24.78,
    lng: 120.99,
    nodes: '5nm – 65nm (Mixed)',
    phase: 'active',
    capacity: '~200K wspm',
    description:
      "TSMC's founding site and nerve center. Houses the most diverse range of process nodes and the world's largest semiconductor R&D complex.",
    supplierIds: [...new Set([...N3_N5, ...MATURE_16NM_PLUS])],
  },
  {
    id: 'fab18-tainan',
    name: 'Fab 18',
    subtitle: 'Most Advanced Fab Complex',
    location: 'Tainan, Taiwan',
    lat: 23.11,
    lng: 120.27,
    nodes: '3nm & 5nm',
    phase: 'active',
    capacity: '~150K wspm',
    description:
      "The crown jewel. Fab 18 produces the world's most advanced chips — Apple's M-series, NVIDIA's AI GPUs, and AMD's latest CPUs all start here.",
    supplierIds: N3_N5,
  },
  {
    id: 'fab15-taichung',
    name: 'Fab 15',
    subtitle: 'High-Volume Production',
    location: 'Taichung, Taiwan',
    lat: 24.14,
    lng: 120.68,
    nodes: '7nm & 16nm',
    phase: 'active',
    capacity: '~120K wspm',
    description:
      'Workhorse fab producing high-volume 7nm and 16nm chips for smartphones, networking, and automotive.',
    supplierIds: N7_N10,
  },
  {
    id: 'kaohsiung',
    name: 'Kaohsiung Fab',
    subtitle: 'Southern Taiwan Expansion',
    location: 'Kaohsiung, Taiwan',
    lat: 22.72,
    lng: 120.31,
    nodes: '7nm & 28nm → 2nm planned',
    phase: 'expanding',
    description:
      "Major expansion underway. Initially 28nm/7nm, now earmarked for 2nm production — a signal of TSMC's commitment to keeping cutting-edge in Taiwan.",
    supplierIds: [...new Set([...N7_N10, ...N2_A16])],
  },
  {
    id: 'fab14-tainan',
    name: 'Fab 14',
    subtitle: 'Advanced Technology Fab',
    location: 'Tainan, Taiwan',
    lat: 23.0,
    lng: 120.22,
    nodes: '10nm & 7nm',
    phase: 'active',
    capacity: '~100K wspm',
    description:
      'Key production site for 7nm and 10nm nodes. Supplies chips for major mobile and HPC applications.',
    supplierIds: N7_N10,
  },
  {
    id: 'fab12-hsinchu',
    name: 'Fab 12',
    subtitle: '300mm Gigafab',
    location: 'Hsinchu, Taiwan',
    lat: 24.80,
    lng: 121.01,
    nodes: '28nm & 40nm',
    phase: 'active',
    capacity: '~90K wspm',
    description:
      "One of the world's largest 300mm fabs. The 28nm node remains hugely profitable — backbone of IoT, automotive, and industrial chips.",
    supplierIds: MATURE_16NM_PLUS,
  },
  {
    id: 'baoshan-packaging',
    name: 'Baoshan Advanced Packaging',
    subtitle: 'CoWoS & InFO Hub',
    location: 'Baoshan, Taiwan',
    lat: 24.73,
    lng: 120.98,
    nodes: 'Advanced Packaging',
    phase: 'expanding',
    description:
      "TSMC's advanced packaging center — CoWoS and InFO technologies critical for AI chips. Capacity here is the single biggest bottleneck in the AI supply chain right now.",
    supplierIds: COWOS_PACKAGING,
  },
  {
    id: 'fab21-phoenix',
    name: 'Fab 21',
    subtitle: 'First U.S. Leading-Edge Fab',
    location: 'Phoenix, Arizona',
    lat: 33.42,
    lng: -112.0,
    nodes: '4nm → 3nm → 2nm (three phases)',
    phase: 'construction',
    capacity: 'Phase 1 ~20K wspm',
    investment: '$65B+',
    description:
      "TSMC's landmark U.S. expansion. Three phases planned. Phase 1 (4nm) targeting 2025 production. The most expensive fab complex ever built outside Taiwan.",
    supplierIds: [...new Set([...N3_N5, ...N2_A16])],
  },
  {
    id: 'jasm-kumamoto',
    name: 'JASM',
    subtitle: 'Japan Joint Venture',
    location: 'Kumamoto, Japan',
    lat: 32.79,
    lng: 130.74,
    nodes: '12nm/16nm → 6nm (Fab 2)',
    phase: 'expanding',
    capacity: '~55K wspm (Phase 1)',
    investment: '$20B+',
    partners: ['Sony', 'Denso', 'Toyota'],
    description:
      "Joint venture. Fab 1 already producing. Fab 2 (6nm) under construction — Japan's return to advanced chipmaking.",
    supplierIds: MATURE_16NM_PLUS,
  },
  {
    id: 'fab16-nanjing',
    name: 'Fab 16',
    subtitle: 'China Operations',
    location: 'Nanjing, China',
    lat: 32.06,
    lng: 118.8,
    nodes: '16nm & 28nm',
    phase: 'active',
    capacity: '~30K wspm',
    description:
      "TSMC's China presence. Limited to mature nodes due to U.S. export controls. Expansion was capped.",
    warning: 'Expansion restricted by U.S. export controls',
    supplierIds: MATURE_16NM_PLUS,
  },
  {
    id: 'esmc-dresden',
    name: 'ESMC',
    subtitle: 'European Expansion',
    location: 'Dresden, Germany',
    lat: 51.05,
    lng: 13.74,
    nodes: '28nm & 12nm (planned)',
    phase: 'planned',
    capacity: 'Planned ~40K wspm',
    investment: '€10B+',
    partners: ['Bosch', 'Infineon', 'NXP'],
    description:
      "European Semiconductor Manufacturing Company — targeting automotive and industrial chips for Europe's chip sovereignty push.",
    supplierIds: MATURE_16NM_PLUS,
  },
];

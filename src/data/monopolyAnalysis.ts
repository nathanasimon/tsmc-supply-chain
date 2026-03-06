import type { MonopolyEntry, RiskLevel, CategoryBottleneck, SupplierCategory } from '../types';
import { SUPPLIERS } from './suppliers';
import { EUV_LEADING, N3_N5, N7_N10, MATURE_16NM_PLUS, COWOS_PACKAGING, N2_A16 } from './fabs';

// ── Known monopolies / dominant positions ─────────────

export const KNOWN_MONOPOLIES: MonopolyEntry[] = [
  {
    supplierId: 'asml',
    marketSharePct: 100,
    segment: 'EUV lithography',
    description: 'Sole global supplier of EUV lithography scanners. No alternative exists.',
    affectedNodes: ['2nm', '3nm', '5nm'],
    riskLevel: 'critical',
  },
  {
    supplierId: 'lasertec',
    marketSharePct: 95,
    segment: 'EUV mask inspection',
    description: 'Near-sole supplier of actinic EUV mask/blank inspection systems.',
    affectedNodes: ['2nm', '3nm', '5nm'],
    riskLevel: 'critical',
  },
  {
    supplierId: 'hoya',
    marketSharePct: 75,
    segment: 'EUV mask blanks',
    description: 'Dominant supplier of EUV photomask blanks. AGC is the only alternative.',
    affectedNodes: ['2nm', '3nm', '5nm'],
    riskLevel: 'high',
  },
  {
    supplierId: 'kokusai',
    marketSharePct: 70,
    segment: 'Batch ALD',
    description: 'Dominant in batch ALD furnaces for advanced logic and memory.',
    affectedNodes: ['2nm', '3nm', '5nm', '7nm'],
    riskLevel: 'high',
  },
  {
    supplierId: 'allringtech',
    marketSharePct: 100,
    segment: 'WoS underfill dispensers',
    description: 'Sole supplier of wafer-on-substrate underfill dispensing equipment for TSMC CoWoS.',
    affectedNodes: ['Packaging'],
    riskLevel: 'critical',
  },
  {
    supplierId: 'besi',
    marketSharePct: 60,
    segment: 'Hybrid bonding equipment',
    description: 'Market leader in hybrid bonding. Critical for TSMC SoIC 3D stacking.',
    affectedNodes: ['Packaging'],
    riskLevel: 'high',
  },
  {
    supplierId: 'axcelis',
    marketSharePct: 75,
    segment: 'SiC ion implant',
    description: 'Dominant in SiC ion implantation with Purion platform.',
    affectedNodes: ['16nm+'],
    riskLevel: 'high',
  },
  {
    supplierId: 'mitsui',
    marketSharePct: 90,
    segment: 'EUV pellicles',
    description: 'Dominant commercial EUV pellicle producer since 2021.',
    affectedNodes: ['2nm', '3nm', '5nm'],
    riskLevel: 'critical',
  },
  {
    supplierId: 'gudeng',
    marketSharePct: 85,
    segment: 'EUV reticle pods',
    description: 'Near-sole supplier of EUV reticle storage pods for TSMC.',
    affectedNodes: ['2nm', '3nm', '5nm'],
    riskLevel: 'high',
  },
  {
    supplierId: 'jxmetals',
    marketSharePct: 60,
    segment: 'Sputtering targets',
    description: '~60% global market share in ultra-high-purity sputtering targets for PVD.',
    affectedNodes: ['2nm', '3nm', '5nm', '7nm'],
    riskLevel: 'medium',
  },
  {
    supplierId: 'klac',
    marketSharePct: 55,
    segment: 'Process control',
    description: '~55% market share in optical/e-beam inspection and metrology.',
    affectedNodes: ['2nm', '3nm', '5nm', '7nm', '16nm+'],
    riskLevel: 'medium',
  },
];

// ── Precomputed lookup structures ─────────────────────

export const MONOPOLY_SUPPLIER_IDS: Set<string> = new Set(
  KNOWN_MONOPOLIES.map((m) => m.supplierId),
);

const monopolyBySupplier = new Map<string, MonopolyEntry[]>();
for (const entry of KNOWN_MONOPOLIES) {
  const existing = monopolyBySupplier.get(entry.supplierId) ?? [];
  existing.push(entry);
  monopolyBySupplier.set(entry.supplierId, existing);
}

export function getMonopolyInfo(supplierId: string): MonopolyEntry[] {
  return monopolyBySupplier.get(supplierId) ?? [];
}

export function getSupplierRiskLevel(supplierId: string): RiskLevel | null {
  const entries = getMonopolyInfo(supplierId);
  if (entries.length === 0) return null;
  if (entries.some((e) => e.riskLevel === 'critical')) return 'critical';
  if (entries.some((e) => e.riskLevel === 'high')) return 'high';
  return 'medium';
}

// ── Dynamic bottleneck detection ──────────────────────

interface TierDef {
  label: string;
  supplierIds: string[];
}

const TIER_SETS: TierDef[] = [
  { label: '2nm / A16', supplierIds: N2_A16 },
  { label: '3nm / 5nm', supplierIds: N3_N5 },
  { label: 'EUV Leading', supplierIds: EUV_LEADING },
  { label: '7nm / 10nm', supplierIds: N7_N10 },
  { label: '16nm+', supplierIds: MATURE_16NM_PLUS },
  { label: 'CoWoS Packaging', supplierIds: COWOS_PACKAGING },
];

export function computeBottlenecks(): CategoryBottleneck[] {
  const bottlenecks: CategoryBottleneck[] = [];

  for (const tier of TIER_SETS) {
    const tierSuppliers = SUPPLIERS.filter((s) => tier.supplierIds.includes(s.id));
    const categoryGroups = new Map<SupplierCategory, string[]>();

    for (const s of tierSuppliers) {
      const existing = categoryGroups.get(s.category) ?? [];
      existing.push(s.id);
      categoryGroups.set(s.category, existing);
    }

    for (const [cat, ids] of categoryGroups) {
      if (ids.length <= 2) {
        bottlenecks.push({
          category: cat,
          tier: tier.label,
          supplierCount: ids.length,
          supplierIds: ids,
        });
      }
    }
  }

  return bottlenecks;
}

const cachedBottlenecks = computeBottlenecks();

export function getBottleneckInfo(supplierId: string): CategoryBottleneck[] {
  return cachedBottlenecks.filter((b) => b.supplierIds.includes(supplierId));
}

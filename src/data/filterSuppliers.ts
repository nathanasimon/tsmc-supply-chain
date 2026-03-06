import type { Supplier, SupplierCategory, FilterState } from '../types';

import { MONOPOLY_SUPPLIER_IDS } from './monopolyAnalysis';
import { N2_A16, N3_N5, N7_N10, MATURE_16NM_PLUS, COWOS_PACKAGING } from './fabs';

function parseMarketCapBn(mcap: string | undefined): number | null {
  if (!mcap) return null;
  if (mcap === 'Pre-IPO') return null;
  const cleaned = mcap.replace(/[~$,]/g, '');
  const match = cleaned.match(/([\d.]+)\s*(B|M|T)/i);
  if (!match) return null;
  const val = parseFloat(match[1]);
  const unit = match[2].toUpperCase();
  if (unit === 'T') return val * 1000;
  if (unit === 'B') return val;
  if (unit === 'M') return val / 1000;
  return null;
}

const NODE_SUPPLIER_SETS: Record<string, string[]> = {
  '2nm': N2_A16,
  '3nm': N3_N5,
  '5nm': N3_N5,
  '7nm': N7_N10,
  '16nm+': MATURE_16NM_PLUS,
  packaging: COWOS_PACKAGING,
};

export function filterSuppliers(
  suppliers: Supplier[],
  filters: FilterState,
  enabledCategories: Set<SupplierCategory>,
): Supplier[] {
  return suppliers.filter((s) => {
    // Category filter (from legend toggles)
    if (!enabledCategories.has(s.category)) return false;

    // Node filter
    if (filters.node !== 'any') {
      const nodeSet = NODE_SUPPLIER_SETS[filters.node];
      if (nodeSet && !nodeSet.includes(s.id)) return false;
    }

    // Market Cap range filter
    if (filters.marketCapRange !== 'any') {
      const mcapBn = parseMarketCapBn(s.marketCap);
      if (mcapBn === null) return false;
      switch (filters.marketCapRange) {
        case '<1B':
          if (mcapBn >= 1) return false;
          break;
        case '1-10B':
          if (mcapBn < 1 || mcapBn >= 10) return false;
          break;
        case '10-50B':
          if (mcapBn < 10 || mcapBn >= 50) return false;
          break;
        case '50B+':
          if (mcapBn < 50) return false;
          break;
      }
    }

    // Tier filter
    if (filters.tier !== null && s.tier !== filters.tier) return false;

    // Emerging only
    if (filters.emergingOnly && !s.emerging) return false;

    // Monopolies only
    if (filters.monopoliesOnly && !MONOPOLY_SUPPLIER_IDS.has(s.id)) return false;

    return true;
  });
}

export const DEFAULT_FILTERS: FilterState = {
  node: 'any',
  marketCapRange: 'any',
  tier: null,
  emergingOnly: false,
  monopoliesOnly: false,
};

export function isFilterActive(filters: FilterState): boolean {
  return (
    filters.node !== 'any' ||
    filters.marketCapRange !== 'any' ||
    filters.tier !== null ||
    filters.emergingOnly ||
    filters.monopoliesOnly
  );
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.node !== 'any') count++;
  if (filters.marketCapRange !== 'any') count++;
  if (filters.tier !== null) count++;
  if (filters.emergingOnly) count++;
  if (filters.monopoliesOnly) count++;
  return count;
}

import { FABS } from './fabs';
import { SUPPLIERS } from './suppliers';

const NODE_RANK: { pattern: RegExp; label: string; nm: string }[] = [
  { pattern: /2nm|A16|N2/i, label: 'N2 / A16', nm: '2nm' },
  { pattern: /3nm|N3/i, label: 'N3', nm: '3nm' },
  { pattern: /4nm|N4/i, label: 'N4', nm: '4nm' },
  { pattern: /5nm|N5/i, label: 'N5', nm: '5nm' },
  { pattern: /7nm|N7/i, label: 'N7', nm: '7nm' },
  { pattern: /10nm|N10/i, label: 'N10', nm: '10nm' },
  { pattern: /12nm|16nm|N12|N16/i, label: 'N16/N12', nm: '16nm' },
  { pattern: /28nm|N28/i, label: 'N28', nm: '28nm' },
  { pattern: /40nm|65nm/i, label: 'Mature', nm: '40nm+' },
  { pattern: /packaging|CoWoS|InFO/i, label: 'Adv. Packaging', nm: 'CoWoS' },
];

export interface SupplierNodeInfo {
  mostAdvancedNode: string;
  mostAdvancedLabel: string;
  qualifiedFabs: { fabId: string; fabName: string; nodes: string; phase: string }[];
  processTypes: string[];
}

function getSupplierNodeInfo(supplierId: string): SupplierNodeInfo {
  const qualifiedFabs = FABS
    .filter((fab) => fab.supplierIds.includes(supplierId))
    .map((fab) => ({
      fabId: fab.id,
      fabName: fab.name,
      nodes: fab.nodes,
      phase: fab.phase,
    }));

  let bestRankIndex = NODE_RANK.length;
  const processTypes = new Set<string>();

  for (const fab of qualifiedFabs) {
    for (let i = 0; i < NODE_RANK.length; i++) {
      if (NODE_RANK[i].pattern.test(fab.nodes)) {
        if (i < bestRankIndex) bestRankIndex = i;
        processTypes.add(NODE_RANK[i].label);
      }
    }
  }

  return {
    mostAdvancedNode: bestRankIndex < NODE_RANK.length ? NODE_RANK[bestRankIndex].nm : 'N/A',
    mostAdvancedLabel: bestRankIndex < NODE_RANK.length ? NODE_RANK[bestRankIndex].label : 'N/A',
    qualifiedFabs,
    processTypes: Array.from(processTypes),
  };
}

// Pre-compute for all suppliers
export const SUPPLIER_NODE_MAP: Map<string, SupplierNodeInfo> = new Map(
  SUPPLIERS.map((s) => [s.id, getSupplierNodeInfo(s.id)]),
);

export type FabPhase = 'active' | 'expanding' | 'construction' | 'planned';

export interface Fab {
  id: string;
  name: string;
  subtitle: string;
  location: string;
  lat: number;
  lng: number;
  nodes: string;
  phase: FabPhase;
  capacity?: string;
  investment?: string;
  partners?: string[];
  description: string;
  warning?: string;
  /** IDs of qualified suppliers at this fab */
  supplierIds: string[];
}

export interface Customer {
  name: string;
  lat: number;
  lng: number;
  revenuePercent: number;
  color: string;
}

export type SupplierCategory =
  | 'lithography'
  | 'etch-deposition'
  | 'process-control'
  | 'materials'
  | 'gases'
  | 'packaging'
  | 'test'
  | 'substrates';

export interface Supplier {
  id: string;
  name: string;
  ticker?: string;
  lat: number;
  lng: number;
  hq: string;
  category: SupplierCategory;
  tsmcCostPercent?: number;
  marketCap?: string;
  description: string;
  tier: 1 | 2 | 3 | 4;
  emerging?: boolean;
}

export type PlantStatus = 'active' | 'construction' | 'planned';

export interface PlantLocation {
  city: string;
  country: string;
  lat: number;
  lng: number;
  status: PlantStatus;
  type: 'manufacturing' | 'rnd' | 'both';
  notes?: string;
}

export type ViewName = 'taiwan' | 'global' | 'eastAsia' | 'americas' | 'europe';

export interface CameraState {
  centerLng: number;
  centerLat: number;
  zoom: number;
}

// ── Financial & Monopoly Analysis Types ─────────────

export interface SupplierFinancials {
  revenueBn: number;
  semiRevenueBn: number;
  grossMargin: number;
  operatingMargin: number;
  revenueGrowthYoY: number;
  peRatio?: number;
  segmentMarketShare?: number;
  segmentShareLabel?: string;
  fiscalYear: string;
}

export type RiskLevel = 'critical' | 'high' | 'medium';

export interface MonopolyEntry {
  supplierId: string;
  marketSharePct: number;
  segment: string;
  description: string;
  affectedNodes: string[];
  riskLevel: RiskLevel;
}

export interface CategoryBottleneck {
  category: SupplierCategory;
  tier: string;
  supplierCount: number;
  supplierIds: string[];
}

export interface FilterState {
  node: string;
  marketCapRange: string;
  tier: number | null;
  emergingOnly: boolean;
  monopoliesOnly: boolean;
}

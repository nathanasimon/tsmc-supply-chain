import { useState, useMemo, useCallback } from 'react';
import type { Supplier, SupplierCategory, FilterState } from '../types';
import { SUPPLIERS, CATEGORY_COLORS, CATEGORY_LABELS } from '../data/suppliers';
import { SUPPLIER_NODE_MAP } from '../data/nodeQualifications';
import type { SupplierNodeInfo } from '../data/nodeQualifications';
import { filterSuppliers, DEFAULT_FILTERS } from '../data/filterSuppliers';
import { getSupplierRiskLevel } from '../data/monopolyAnalysis';
import FilterBar from './FilterBar';
import SupplierDetail from './SupplierDetail';

interface SupplierPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  onSelectSupplier: (supplier: Supplier) => void;
  onFlyTo: (lng: number, lat: number, zoom?: number) => void;
  onShowPlants: (supplier: Supplier) => void;
  selectedSupplierId: string | null;
  enabledCategories: Set<SupplierCategory>;
}

type SortMode = 'category' | 'tier' | 'node' | 'name';

const TIER_LABELS: Record<number, string> = {
  1: 'Tier 1: Mega-cap',
  2: 'Tier 2: Mid-cap',
  3: 'Tier 3: Small-cap',
  4: 'Tier 4: Taiwan Local',
};

const NODE_GROUP_ORDER = ['2nm', '3nm', '5nm', '7nm', '16nm', '28nm+', 'Packaging', 'Other'];

const RISK_INDICATORS: Record<string, { text: string; color: string }> = {
  critical: { text: '!!', color: '#ef4444' },
  high: { text: '!', color: '#f97316' },
  medium: { text: '!', color: '#eab308' },
};

function formatMarketCap(mcap: string | undefined): string {
  if (!mcap) return '';
  return mcap;
}

function nodeGroupKey(nodeInfo: SupplierNodeInfo | undefined): string {
  if (!nodeInfo || nodeInfo.mostAdvancedNode === 'N/A') return 'Other';
  const node = nodeInfo.mostAdvancedNode;
  if (node === '2nm') return '2nm';
  if (node === '3nm' || node === '4nm') return '3nm';
  if (node === '5nm') return '5nm';
  if (node === '7nm') return '7nm';
  if (node === '16nm' || node === '10nm') return '16nm';
  if (node === '28nm' || node === '40nm+') return '28nm+';
  if (node === 'CoWoS') return 'Packaging';
  return 'Other';
}

interface GroupedSuppliers {
  key: string;
  label: string;
  color?: string;
  suppliers: Supplier[];
}

export default function SupplierPanel({
  isOpen,
  onToggle,
  onSelectSupplier,
  onFlyTo,
  onShowPlants,
  selectedSupplierId,
  enabledCategories,
}: SupplierPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('category');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Apply advanced filters + category filters
  const advancedFiltered = useMemo(
    () => filterSuppliers(SUPPLIERS, filters, enabledCategories),
    [filters, enabledCategories],
  );

  // Then apply text search
  const filteredSuppliers = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return advancedFiltered;
    return advancedFiltered.filter((s) => {
      const matchesName = s.name.toLowerCase().includes(query);
      const matchesTicker = s.ticker?.toLowerCase().includes(query);
      const matchesHq = s.hq.toLowerCase().includes(query);
      const matchesCategory = CATEGORY_LABELS[s.category].toLowerCase().includes(query);
      return matchesName || matchesTicker || matchesHq || matchesCategory;
    });
  }, [searchQuery, advancedFiltered]);

  // Group and sort suppliers based on sort mode
  const groupedSuppliers = useMemo((): GroupedSuppliers[] => {
    const sorted = [...filteredSuppliers];

    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      return [{ key: 'all', label: `All Suppliers (${sorted.length})`, suppliers: sorted }];
    }

    if (sortBy === 'category') {
      const categoryOrder: SupplierCategory[] = [
        'lithography',
        'etch-deposition',
        'process-control',
        'materials',
        'gases',
        'packaging',
        'test',
        'substrates',
      ];
      const groups: GroupedSuppliers[] = [];
      for (const cat of categoryOrder) {
        const catSuppliers = sorted
          .filter((s) => s.category === cat)
          .sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name));
        if (catSuppliers.length > 0) {
          groups.push({
            key: cat,
            label: `${CATEGORY_LABELS[cat]} (${catSuppliers.length})`,
            color: CATEGORY_COLORS[cat],
            suppliers: catSuppliers,
          });
        }
      }
      return groups;
    }

    if (sortBy === 'tier') {
      const groups: GroupedSuppliers[] = [];
      for (const tier of [1, 2, 3, 4]) {
        const tierSuppliers = sorted
          .filter((s) => s.tier === tier)
          .sort((a, b) => a.name.localeCompare(b.name));
        if (tierSuppliers.length > 0) {
          groups.push({
            key: `tier-${tier}`,
            label: `${TIER_LABELS[tier]} (${tierSuppliers.length})`,
            suppliers: tierSuppliers,
          });
        }
      }
      return groups;
    }

    // sortBy === 'node'
    const nodeGroups = new Map<string, Supplier[]>();
    for (const s of sorted) {
      const info = SUPPLIER_NODE_MAP.get(s.id);
      const gKey = nodeGroupKey(info);
      if (!nodeGroups.has(gKey)) nodeGroups.set(gKey, []);
      nodeGroups.get(gKey)!.push(s);
    }
    const groups: GroupedSuppliers[] = [];
    for (const gKey of NODE_GROUP_ORDER) {
      const groupSuppliers = nodeGroups.get(gKey);
      if (groupSuppliers && groupSuppliers.length > 0) {
        groupSuppliers.sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name));
        groups.push({
          key: `node-${gKey}`,
          label: `${gKey} (${groupSuppliers.length})`,
          suppliers: groupSuppliers,
        });
      }
    }
    return groups;
  }, [filteredSuppliers, sortBy]);

  const handleRowClick = useCallback(
    (supplier: Supplier) => {
      setExpandedId((prev) => (prev === supplier.id ? null : supplier.id));
      onSelectSupplier(supplier);
      onFlyTo(supplier.lng, supplier.lat, 6);
    },
    [onSelectSupplier, onFlyTo],
  );

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
    },
    [],
  );

  const handleSortChange = useCallback((mode: SortMode) => {
    setSortBy(mode);
  }, []);

  const handleShowPlants = useCallback(
    (e: React.MouseEvent, supplier: Supplier) => {
      e.stopPropagation();
      onShowPlants(supplier);
    },
    [onShowPlants],
  );

  return (
    <>
      <button
        className={`supplier-panel-toggle${isOpen ? ' open' : ''}`}
        onClick={onToggle}
      >
        Suppliers
      </button>

      <div className={`supplier-panel${isOpen ? ' open' : ''}`}>
        <div className="panel-header">
          <div className="panel-search">
            <input
              type="text"
              placeholder="Search suppliers..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <div className="panel-sort">
            {(
              [
                { mode: 'category' as SortMode, label: 'Category' },
                { mode: 'tier' as SortMode, label: 'Tier' },
                { mode: 'node' as SortMode, label: 'Node' },
                { mode: 'name' as SortMode, label: 'A-Z' },
              ] as const
            ).map(({ mode, label }) => (
              <button
                key={mode}
                className={`sort-pill${sortBy === mode ? ' active' : ''}`}
                onClick={() => handleSortChange(mode)}
              >
                {label}
              </button>
            ))}
          </div>
          <FilterBar
            filters={filters}
            onChange={setFilters}
            totalCount={SUPPLIERS.length}
            filteredCount={filteredSuppliers.length}
          />
        </div>

        <div className="panel-list">
          {groupedSuppliers.map((group) => (
            <div key={group.key}>
              {sortBy !== 'name' && (
                <div
                  className="panel-group-header"
                  style={group.color ? { borderLeftColor: group.color } : undefined}
                >
                  <span style={group.color ? { color: group.color } : undefined}>
                    {group.label}
                  </span>
                </div>
              )}

              {group.suppliers.map((supplier) => {
                const nodeInfo = SUPPLIER_NODE_MAP.get(supplier.id);
                const catColor = CATEGORY_COLORS[supplier.category];
                const isSelected = selectedSupplierId === supplier.id;
                const isExpanded = expandedId === supplier.id;
                const riskLevel = getSupplierRiskLevel(supplier.id);
                const riskIndicator = riskLevel ? RISK_INDICATORS[riskLevel] : null;

                return (
                  <div key={supplier.id}>
                    <div
                      className={
                        'panel-supplier-row' +
                        (isSelected ? ' selected' : '') +
                        (supplier.emerging ? ' emerging' : '')
                      }
                      onClick={() => handleRowClick(supplier)}
                    >
                      <span
                        className="supplier-row-dot"
                        style={{ backgroundColor: catColor }}
                      />
                      <span
                        className={
                          'supplier-row-name' + (supplier.tier === 1 ? ' tier1' : '')
                        }
                      >
                        {supplier.name}
                      </span>
                      {riskIndicator && (
                        <span
                          className="risk-indicator"
                          style={{ color: riskIndicator.color }}
                          title={`${riskLevel} supply chain risk`}
                        >
                          {riskIndicator.text}
                        </span>
                      )}
                      <span className="supplier-row-ticker">
                        {supplier.ticker ?? '-'}
                      </span>
                      {nodeInfo && nodeInfo.mostAdvancedNode !== 'N/A' && (
                        <span className="node-badge">{nodeInfo.mostAdvancedLabel}</span>
                      )}
                      <span className="supplier-row-mcap">
                        {formatMarketCap(supplier.marketCap)}
                      </span>
                    </div>

                    {isExpanded && (
                      <SupplierDetail
                        supplier={supplier}
                        onShowPlants={handleShowPlants}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {filteredSuppliers.length === 0 && (
            <div className="panel-detail-desc">No suppliers match the current filters.</div>
          )}
        </div>
      </div>
    </>
  );
}

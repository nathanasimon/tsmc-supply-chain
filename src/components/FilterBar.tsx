import { useState, useCallback } from 'react';
import type { FilterState } from '../types';
import { DEFAULT_FILTERS, countActiveFilters } from '../data/filterSuppliers';

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  totalCount: number;
  filteredCount: number;
}

const NODE_OPTIONS = [
  { value: 'any', label: 'Any' },
  { value: '2nm', label: '2nm' },
  { value: '3nm', label: '3nm' },
  { value: '5nm', label: '5nm' },
  { value: '7nm', label: '7nm' },
  { value: '16nm+', label: '16nm+' },
  { value: 'packaging', label: 'Packaging' },
];

const MCAP_OPTIONS = [
  { value: 'any', label: 'Any' },
  { value: '<1B', label: '<$1B' },
  { value: '1-10B', label: '$1-10B' },
  { value: '10-50B', label: '$10-50B' },
  { value: '50B+', label: '$50B+' },
];

const TIER_OPTIONS = [1, 2, 3, 4] as const;

export default function FilterBar({ filters, onChange, totalCount, filteredCount }: FilterBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const activeCount = countActiveFilters(filters);

  const handleClear = useCallback(() => {
    onChange(DEFAULT_FILTERS);
  }, [onChange]);

  const update = useCallback(
    (partial: Partial<FilterState>) => {
      onChange({ ...filters, ...partial });
    },
    [filters, onChange],
  );

  return (
    <div className="filter-bar">
      <div className="filter-bar-toggle-row">
        <button
          className={`filter-bar-toggle${activeCount > 0 ? ' has-filters' : ''}`}
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          Filters{activeCount > 0 ? ` (${activeCount})` : ''}
          <span className="filter-chevron">{isExpanded ? '▴' : '▾'}</span>
        </button>
        <span className="filter-bar-count">
          {filteredCount} of {totalCount} suppliers
        </span>
        {activeCount > 0 && (
          <button className="filter-bar-clear" onClick={handleClear}>
            Clear
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="filter-bar-controls">
          {/* Node filter */}
          <div className="filter-row">
            <span className="filter-label">Node</span>
            <select
              className="filter-select"
              value={filters.node}
              onChange={(e) => update({ node: e.target.value })}
            >
              {NODE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Market Cap pills */}
          <div className="filter-row">
            <span className="filter-label">Market Cap</span>
            <div className="filter-pills">
              {MCAP_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  className={`filter-pill${filters.marketCapRange === opt.value ? ' active' : ''}`}
                  onClick={() => update({ marketCapRange: opt.value })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tier pills */}
          <div className="filter-row">
            <span className="filter-label">Tier</span>
            <div className="filter-pills">
              <button
                className={`filter-pill${filters.tier === null ? ' active' : ''}`}
                onClick={() => update({ tier: null })}
              >
                Any
              </button>
              {TIER_OPTIONS.map((t) => (
                <button
                  key={t}
                  className={`filter-pill${filters.tier === t ? ' active' : ''}`}
                  onClick={() => update({ tier: filters.tier === t ? null : t })}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="filter-row">
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={filters.emergingOnly}
                onChange={(e) => update({ emergingOnly: e.target.checked })}
              />
              Emerging Only
            </label>
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={filters.monopoliesOnly}
                onChange={(e) => update({ monopoliesOnly: e.target.checked })}
              />
              Monopolies Only
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

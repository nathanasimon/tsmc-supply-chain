import type { SupplierCategory } from '../types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../data/suppliers';

const PHASE_ITEMS = [
  { color: '#06b6d4', label: 'Active Fab' },
  { color: '#10b981', label: 'Expanding' },
  { color: '#f59e0b', label: 'Construction' },
  { color: '#475569', label: 'Planned' },
];

const PLANT_ITEMS = [
  { color: '#10b981', label: 'Active Plant' },
  { color: '#f59e0b', label: 'Under Construction' },
  { color: '#475569', label: 'Planned Plant' },
];

const CUSTOMER_ITEMS = [
  { color: '#06b6d4', label: 'Customer HQ' },
];

const CATEGORY_ORDER: SupplierCategory[] = [
  'lithography',
  'etch-deposition',
  'process-control',
  'materials',
  'gases',
  'packaging',
  'test',
  'substrates',
];

interface Props {
  enabledCategories: Set<SupplierCategory>;
  onToggleCategory: (cat: SupplierCategory) => void;
}

export default function Legend({ enabledCategories, onToggleCategory }: Props) {
  return (
    <div className="overlay-legend">
      <div className="legend-section">
        <span className="legend-heading">Fabs</span>
        <div className="legend-items">
          {PHASE_ITEMS.map((item) => (
            <div key={item.label} className="legend-item">
              <span
                className="legend-dot diamond"
                style={{ background: item.color }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="legend-divider" />
      <div className="legend-section">
        <span className="legend-heading">Suppliers</span>
        <div className="legend-items">
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              className={`legend-item clickable ${enabledCategories.has(cat) ? '' : 'disabled'}`}
              onClick={() => onToggleCategory(cat)}
            >
              <span
                className="legend-dot circle"
                style={{
                  background: enabledCategories.has(cat)
                    ? CATEGORY_COLORS[cat]
                    : '#334155',
                }}
              />
              <span>{CATEGORY_LABELS[cat]}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="legend-divider" />
      <div className="legend-section">
        <span className="legend-heading">Plants</span>
        <div className="legend-items">
          {PLANT_ITEMS.map((item) => (
            <div key={item.label} className="legend-item">
              <span
                className="legend-dot square"
                style={{ background: item.color }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="legend-divider" />
      <div className="legend-section">
        <span className="legend-heading">Customers</span>
        <div className="legend-items">
          {CUSTOMER_ITEMS.map((item) => (
            <div key={item.label} className="legend-item">
              <span
                className="legend-dot circle"
                style={{ background: item.color }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { Fab, FabPhase } from '../types';
import { SUPPLIERS, CATEGORY_COLORS, CATEGORY_LABELS } from '../data/suppliers';

const PHASE_COLORS: Record<FabPhase, string> = {
  active: '#06b6d4',
  expanding: '#10b981',
  construction: '#f59e0b',
  planned: '#475569',
};

const PHASE_LABELS: Record<string, string> = {
  active: 'Active',
  expanding: 'Expanding',
  construction: 'Under Construction',
  planned: 'Planned',
};

interface Props {
  fab: Fab | null;
  onClose: () => void;
}

export default function FabDetailCard({ fab, onClose }: Props) {
  if (!fab) return null;

  const color = PHASE_COLORS[fab.phase];
  const qualifiedSuppliers = SUPPLIERS.filter((s) =>
    fab.supplierIds.includes(s.id),
  );

  // Group by category
  const byCategory = new Map<string, typeof qualifiedSuppliers>();
  for (const s of qualifiedSuppliers) {
    const list = byCategory.get(s.category) ?? [];
    list.push(s);
    byCategory.set(s.category, list);
  }

  return (
    <div className="detail-card-wrapper" onClick={onClose}>
      <div className="detail-card detail-card-wide" onClick={(e) => e.stopPropagation()}>
        <div className="detail-header">
          <div>
            <h2 style={{ color }}>
              {fab.name}{' '}
              <span className="detail-location">· {fab.location}</span>
            </h2>
            <p className="detail-subtitle">{fab.subtitle}</p>
          </div>
          <button className="detail-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <p className="detail-desc">{fab.description}</p>

        <div className="detail-stats">
          <div className="detail-stat">
            <span className="stat-label">Process Node</span>
            <span className="stat-value">{fab.nodes}</span>
          </div>
          <div className="detail-stat">
            <span className="stat-label">Status</span>
            <span
              className="stat-badge"
              style={{ background: `${color}22`, color }}
            >
              {PHASE_LABELS[fab.phase]}
            </span>
          </div>
          {fab.capacity && (
            <div className="detail-stat">
              <span className="stat-label">Capacity</span>
              <span className="stat-value">{fab.capacity}</span>
            </div>
          )}
          <div className="detail-stat">
            <span className="stat-label">Qualified Suppliers</span>
            <span className="stat-value">{qualifiedSuppliers.length}</span>
          </div>
        </div>

        {fab.investment && (
          <div className="detail-extra">
            <span className="stat-label">Investment</span>
            <span className="stat-value">{fab.investment}</span>
          </div>
        )}

        {fab.partners && fab.partners.length > 0 && (
          <div className="detail-extra">
            <span className="stat-label">Partners</span>
            <span className="stat-value">{fab.partners.join(' · ')}</span>
          </div>
        )}

        {fab.warning && <div className="detail-warning">{fab.warning}</div>}

        {/* Qualified suppliers grouped by category */}
        <div className="supplier-grid">
          {Array.from(byCategory.entries()).map(([cat, suppliers]) => (
            <div key={cat} className="supplier-group">
              <span
                className="supplier-group-label"
                style={{ color: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] }}
              >
                {CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS]}
              </span>
              <div className="supplier-chips">
                {suppliers.map((s) => (
                  <span
                    key={s.id}
                    className={`supplier-chip ${s.emerging ? 'emerging' : ''}`}
                    style={{
                      borderColor: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] + '33',
                    }}
                  >
                    {s.name}
                    {s.tsmcCostPercent ? (
                      <span className="chip-pct">{s.tsmcCostPercent}%</span>
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

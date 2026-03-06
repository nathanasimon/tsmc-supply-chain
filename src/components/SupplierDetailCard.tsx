import type { Supplier } from '../types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../data/suppliers';
import { SUPPLIER_FINANCIALS } from '../data/financials';
import { getSupplierRiskLevel } from '../data/monopolyAnalysis';

const RISK_BADGE: Record<string, { text: string; color: string }> = {
  critical: { text: 'CRITICAL', color: '#ef4444' },
  high: { text: 'HIGH RISK', color: '#f97316' },
  medium: { text: 'MEDIUM RISK', color: '#eab308' },
};

function formatBn(val: number): string {
  if (val >= 1) return `$${val.toFixed(1)}B`;
  return `$${(val * 1000).toFixed(0)}M`;
}

interface Props {
  supplier: Supplier | null;
  onClose: () => void;
}

export default function SupplierDetailCard({ supplier, onClose }: Props) {
  if (!supplier) return null;

  const color = CATEGORY_COLORS[supplier.category];
  const financials = SUPPLIER_FINANCIALS[supplier.id];
  const riskLevel = getSupplierRiskLevel(supplier.id);
  const riskBadge = riskLevel ? RISK_BADGE[riskLevel] : null;

  return (
    <div className="detail-card-wrapper" onClick={onClose}>
      <div className="detail-card" onClick={(e) => e.stopPropagation()}>
        <div className="detail-header">
          <div>
            <h2 style={{ color }}>
              {supplier.name}
              {supplier.ticker && (
                <span className="detail-ticker"> {supplier.ticker}</span>
              )}
              {riskBadge && (
                <span
                  className="detail-risk-badge"
                  style={{
                    backgroundColor: `${riskBadge.color}22`,
                    color: riskBadge.color,
                  }}
                >
                  {riskBadge.text}
                </span>
              )}
            </h2>
            <p className="detail-subtitle">{supplier.hq}</p>
          </div>
          <button className="detail-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <p className="detail-desc">{supplier.description}</p>

        <div className="detail-stats">
          <div className="detail-stat">
            <span className="stat-label">Category</span>
            <span className="stat-badge" style={{ background: `${color}22`, color }}>
              {CATEGORY_LABELS[supplier.category]}
            </span>
          </div>
          {supplier.tsmcCostPercent != null && supplier.tsmcCostPercent > 0 && (
            <div className="detail-stat">
              <span className="stat-label">TSMC Cost Share</span>
              <span className="stat-value">{supplier.tsmcCostPercent}%</span>
            </div>
          )}
          {supplier.marketCap && (
            <div className="detail-stat">
              <span className="stat-label">Market Cap</span>
              <span className="stat-value">{supplier.marketCap}</span>
            </div>
          )}
        </div>

        {/* Financial highlights */}
        {financials && (
          <div className="detail-financials-row">
            <div className="detail-stat">
              <span className="stat-label">Revenue</span>
              <span className="stat-value">{formatBn(financials.revenueBn)}</span>
            </div>
            <div className="detail-stat">
              <span className="stat-label">Semi Revenue</span>
              <span className="stat-value">{formatBn(financials.semiRevenueBn)}</span>
            </div>
            <div className="detail-stat">
              <span className="stat-label">Gross Margin</span>
              <span className="stat-value">{financials.grossMargin.toFixed(1)}%</span>
            </div>
          </div>
        )}

        {supplier.emerging && (
          <div className="detail-emerging">Emerging / High-Growth Supplier</div>
        )}
      </div>
    </div>
  );
}

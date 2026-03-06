import type { Supplier } from '../types';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../data/suppliers';
import { SUPPLIER_NODE_MAP } from '../data/nodeQualifications';
import { SUPPLIER_PLANTS } from '../data/supplierPlants';
import { SUPPLIER_FINANCIALS } from '../data/financials';
import { getMonopolyInfo } from '../data/monopolyAnalysis';

interface SupplierDetailProps {
  supplier: Supplier;
  onShowPlants: (e: React.MouseEvent, supplier: Supplier) => void;
}

const PHASE_DOT_COLORS: Record<string, string> = {
  active: '#06b6d4',
  expanding: '#10b981',
  construction: '#f59e0b',
  planned: '#475569',
};

const PLANT_STATUS_COLORS: Record<string, string> = {
  active: '#10b981',
  construction: '#f59e0b',
  planned: '#475569',
};

const PLANT_TYPE_LABELS: Record<string, string> = {
  manufacturing: '(Mfg)',
  rnd: '(R&D)',
  both: '(Mfg + R&D)',
};

const RISK_COLORS: Record<string, string> = {
  critical: '#ef4444',
  high: '#f97316',
  medium: '#eab308',
};

function formatBn(val: number): string {
  if (val >= 1) return `$${val.toFixed(1)}B`;
  return `$${(val * 1000).toFixed(0)}M`;
}

function formatPct(val: number): string {
  return `${val.toFixed(1)}%`;
}

export default function SupplierDetail({ supplier, onShowPlants }: SupplierDetailProps) {
  const catColor = CATEGORY_COLORS[supplier.category];
  const nodeInfo = SUPPLIER_NODE_MAP.get(supplier.id);
  const plants = SUPPLIER_PLANTS[supplier.id];
  const hasPlants = plants && plants.length > 0;
  const financials = SUPPLIER_FINANCIALS[supplier.id];
  const monopolyEntries = getMonopolyInfo(supplier.id);


  return (
    <div className="panel-supplier-detail">
      <div className="panel-detail-desc">{supplier.description}</div>

      <div className="panel-detail-stats">
        <span
          className="panel-detail-stat"
          style={{ backgroundColor: `${catColor}22`, color: catColor }}
        >
          {CATEGORY_LABELS[supplier.category]}
        </span>
        {supplier.tsmcCostPercent != null && supplier.tsmcCostPercent > 0 && (
          <span className="panel-detail-stat">TSMC Cost: {supplier.tsmcCostPercent}%</span>
        )}
        {supplier.marketCap && (
          <span className="panel-detail-stat">{supplier.marketCap}</span>
        )}
        <span className="panel-detail-stat">Tier {supplier.tier}</span>
      </div>

      {/* Financials grid */}
      {financials && (
        <div className="panel-financials-section">
          <span className="panel-section-heading">Financials ({financials.fiscalYear})</span>
          <div className="panel-financials-grid">
            <div className="fin-cell">
              <span className="fin-label">Revenue</span>
              <span className="fin-value">{formatBn(financials.revenueBn)}</span>
            </div>
            <div className="fin-cell">
              <span className="fin-label">Semi Revenue</span>
              <span className="fin-value">{formatBn(financials.semiRevenueBn)}</span>
            </div>
            <div className="fin-cell">
              <span className="fin-label">Gross Margin</span>
              <span className="fin-value">{formatPct(financials.grossMargin)}</span>
            </div>
            <div className="fin-cell">
              <span className="fin-label">Op. Margin</span>
              <span className="fin-value">{formatPct(financials.operatingMargin)}</span>
            </div>
            <div className="fin-cell">
              <span className="fin-label">Rev Growth</span>
              <span
                className="fin-value"
                style={{ color: financials.revenueGrowthYoY >= 0 ? '#10b981' : '#ef4444' }}
              >
                {financials.revenueGrowthYoY >= 0 ? '+' : ''}
                {formatPct(financials.revenueGrowthYoY)}
              </span>
            </div>
            <div className="fin-cell">
              <span className="fin-label">P/E</span>
              <span className="fin-value">
                {financials.peRatio != null ? `${financials.peRatio}x` : 'N/A'}
              </span>
            </div>
            {financials.segmentMarketShare != null && (
              <div className="fin-cell fin-cell-wide">
                <span className="fin-label">Market Share</span>
                <span className="fin-value">
                  {financials.segmentMarketShare}% — {financials.segmentShareLabel}
                </span>
              </div>
            )}
          </div>
          {financials.revenueBn > financials.semiRevenueBn * 1.5 && (
            <div className="fin-note">
              Semi revenue is {Math.round((financials.semiRevenueBn / financials.revenueBn) * 100)}%
              of total (diversified conglomerate)
            </div>
          )}
        </div>
      )}

      {/* Monopoly / Risk section */}
      {monopolyEntries.length > 0 && (
        <div className="panel-monopoly-section">
          <span className="panel-section-heading">Supply Chain Risk</span>
          {monopolyEntries.map((entry, idx) => (
            <div
              key={idx}
              className="monopoly-entry"
              style={{ borderLeftColor: RISK_COLORS[entry.riskLevel] }}
            >
              <div className="monopoly-entry-header">
                <span
                  className="risk-badge"
                  style={{
                    backgroundColor: `${RISK_COLORS[entry.riskLevel]}22`,
                    color: RISK_COLORS[entry.riskLevel],
                  }}
                >
                  {entry.riskLevel.toUpperCase()}
                </span>
                <span className="monopoly-share">{entry.marketSharePct}% share</span>
              </div>
              <div className="monopoly-segment">{entry.segment}</div>
              <div className="monopoly-desc">{entry.description}</div>
              <div className="monopoly-nodes">
                {entry.affectedNodes.map((n) => (
                  <span key={n} className="monopoly-node-chip">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Node qualifications */}
      {nodeInfo && nodeInfo.mostAdvancedNode !== 'N/A' && (
        <div className="panel-node-section">
          <span className="panel-node-badge">Most Advanced: {nodeInfo.mostAdvancedLabel}</span>
          {nodeInfo.qualifiedFabs.length > 0 && (
            <div className="panel-fab-list">
              <span>Qualified at:</span>
              {nodeInfo.qualifiedFabs.map((fab) => (
                <div key={fab.fabId} className="panel-fab-item">
                  <span
                    className="fab-phase-dot"
                    style={{ backgroundColor: PHASE_DOT_COLORS[fab.phase] ?? '#475569' }}
                  />
                  <span>
                    {fab.fabName} - {fab.nodes}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Plant locations */}
      {hasPlants && (
        <div className="panel-plants-section">
          <span>Facilities</span>
          {plants.map((plant, idx) => (
            <div key={idx} className="panel-plant-item">
              <span
                className="plant-status-dot"
                style={{ backgroundColor: PLANT_STATUS_COLORS[plant.status] ?? '#475569' }}
              />
              <span>
                {plant.city}, {plant.country} {PLANT_TYPE_LABELS[plant.type] ?? ''}
              </span>
              {plant.notes && <span className="plant-notes">{plant.notes}</span>}
            </div>
          ))}
          <button className="panel-action-btn" onClick={(e) => onShowPlants(e, supplier)}>
            Show on Map
          </button>
        </div>
      )}
    </div>
  );
}

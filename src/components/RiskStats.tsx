import { useMemo } from 'react';
import { SUPPLIERS } from '../data/suppliers';
import { FABS } from '../data/fabs';
import { KNOWN_MONOPOLIES } from '../data/monopolyAnalysis';
import { SUPPLIER_PLANTS } from '../data/supplierPlants';

interface CountryBreakdown {
  country: string;
  count: number;
  pct: number;
}

export default function RiskStats() {
  const stats = useMemo(() => {
    const total = SUPPLIERS.length;

    // HQ country distribution
    const hqCountryMap = new Map<string, number>();
    for (const s of SUPPLIERS) {
      // Extract country from hq string (e.g. "Veldhoven, Netherlands" → "Netherlands")
      const parts = s.hq.split(',');
      const country = parts[parts.length - 1].trim();
      hqCountryMap.set(country, (hqCountryMap.get(country) ?? 0) + 1);
    }
    const hqCountries: CountryBreakdown[] = Array.from(hqCountryMap.entries())
      .map(([country, count]) => ({ country, count, pct: Math.round((count / total) * 100) }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Taiwan presence: how many suppliers have at least one plant/facility in Taiwan
    let taiwanPresence = 0;
    for (const s of SUPPLIERS) {
      const plants = SUPPLIER_PLANTS[s.id];
      const inTaiwan = s.hq.includes('Taiwan') || plants?.some((p) => p.country === 'Taiwan');
      if (inTaiwan) taiwanPresence++;
    }
    const taiwanPct = Math.round((taiwanPresence / total) * 100);

    // Single-source / critical dependencies
    const criticalCount = KNOWN_MONOPOLIES.filter((m) => m.riskLevel === 'critical').length;
    const highCount = KNOWN_MONOPOLIES.filter((m) => m.riskLevel === 'high').length;

    // Total plants worldwide
    let totalPlants = 0;
    let plantCountries = new Set<string>();
    for (const plants of Object.values(SUPPLIER_PLANTS)) {
      totalPlants += plants.length;
      for (const p of plants) plantCountries.add(p.country);
    }

    // Fab geographic breakdown
    const fabTaiwan = FABS.filter((f) => f.location.includes('Taiwan')).length;
    const fabOverseas = FABS.length - fabTaiwan;

    return {
      total,
      hqCountries,
      taiwanPresence,
      taiwanPct,
      criticalCount,
      highCount,
      totalPlants,
      plantCountryCount: plantCountries.size,
      fabTaiwan,
      fabOverseas,
    };
  }, []);

  return (
    <div className="risk-stats">
      <div className="risk-stats-header">Supply Chain Risk</div>

      <div className="risk-stats-grid">
        <div className="risk-stat-cell risk-stat-critical">
          <span className="risk-stat-value">{stats.criticalCount}</span>
          <span className="risk-stat-label">Single-source</span>
        </div>
        <div className="risk-stat-cell risk-stat-high">
          <span className="risk-stat-value">{stats.highCount}</span>
          <span className="risk-stat-label">High-risk</span>
        </div>
        <div className="risk-stat-cell">
          <span className="risk-stat-value">{stats.taiwanPct}%</span>
          <span className="risk-stat-label">Taiwan presence</span>
        </div>
        <div className="risk-stat-cell">
          <span className="risk-stat-value">{stats.fabTaiwan}/{FABS.length}</span>
          <span className="risk-stat-label">Fabs in Taiwan</span>
        </div>
      </div>

      <div className="risk-stats-divider" />

      <div className="risk-stats-section-label">Supplier HQ Concentration</div>
      <div className="risk-concentration-bars">
        {stats.hqCountries.map(({ country, count, pct }) => (
          <div key={country} className="risk-bar-row">
            <span className="risk-bar-country">{country}</span>
            <div className="risk-bar-track">
              <div className="risk-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="risk-bar-value">{count} ({pct}%)</span>
          </div>
        ))}
      </div>

      <div className="risk-stats-footer">
        {stats.total} suppliers · {stats.totalPlants} plants · {stats.plantCountryCount} countries
      </div>
    </div>
  );
}

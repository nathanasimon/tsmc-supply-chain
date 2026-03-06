import { useState, useRef, useEffect, useCallback, useMemo, forwardRef, useImperativeHandle } from 'react';
import MapGL, {
  Source,
  Layer,
  NavigationControl,
  Popup,
  type MapRef,
  type MapLayerMouseEvent,
} from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { Fab, Supplier, ViewName, SupplierCategory, PlantLocation } from '../types';
import { FABS } from '../data/fabs';
import { CUSTOMERS, TAIWAN_CENTER } from '../data/customers';
import { SUPPLIERS, CATEGORY_COLORS, CATEGORY_LABELS } from '../data/suppliers';

const PHASE_COLORS: Record<string, string> = {
  active: '#06b6d4',
  expanding: '#10b981',
  construction: '#f59e0b',
  planned: '#475569',
};

const MAP_STYLE =
  'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

const PHASE_PRIORITY: Record<string, number> = {
  active: 1,
  expanding: 2,
  construction: 3,
  planned: 4,
};

function createDiamondImage(
  color: string,
  size: number,
  selected: boolean,
): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.32; // diamond half-size

  // Glow rings
  const glowRadius = selected ? r * 2.2 : r * 1.6;
  const glowAlpha = selected ? 0.5 : 0.3;
  const grad = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, glowRadius);
  grad.addColorStop(0, color);
  grad.addColorStop(0.5, hexToRgba(color, glowAlpha));
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Diamond shape
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r, cy);
  ctx.closePath();

  ctx.fillStyle = color;
  ctx.fill();

  if (selected) {
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  return ctx.getImageData(0, 0, size, size);
}

function hexToRgba(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function createSquareIcon(color: string, size: number): ImageData {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;
  const half = size * 0.24;
  const cornerR = 2;

  // Outer glow
  const grad = ctx.createRadialGradient(cx, cy, half * 0.5, cx, cy, half * 2.2);
  grad.addColorStop(0, hexToRgba(color, 0.4));
  grad.addColorStop(0.5, hexToRgba(color, 0.1));
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Rounded square
  const x = cx - half;
  const y = cy - half;
  const w = half * 2;
  ctx.beginPath();
  ctx.moveTo(x + cornerR, y);
  ctx.lineTo(x + w - cornerR, y);
  ctx.arcTo(x + w, y, x + w, y + cornerR, cornerR);
  ctx.lineTo(x + w, y + w - cornerR);
  ctx.arcTo(x + w, y + w, x + w - cornerR, y + w, cornerR);
  ctx.lineTo(x + cornerR, y + w);
  ctx.arcTo(x, y + w, x, y + w - cornerR, cornerR);
  ctx.lineTo(x, y + cornerR);
  ctx.arcTo(x, y, x + cornerR, y, cornerR);
  ctx.closePath();

  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  return ctx.getImageData(0, 0, size, size);
}

const PLANT_STATUS_COLORS: Record<string, string> = {
  active: '#10b981',
  construction: '#f59e0b',
  planned: '#475569',
};

const VIEW_CONFIGS: Record<ViewName, { center: [number, number]; zoom: number }> = {
  taiwan: { center: [120.7, 23.6], zoom: 7.5 },
  global: { center: [40, 20], zoom: 1.5 },
  eastAsia: { center: [122, 30], zoom: 3.8 },
  americas: { center: [-98, 38], zoom: 3.2 },
  europe: { center: [10, 50], zoom: 3.5 },
};

/** Straight line between two points, split at the antimeridian if needed. */
function straightLineGeometry(
  start: [number, number],
  end: [number, number],
): { type: 'LineString'; coordinates: [number, number][] }
 | { type: 'MultiLineString'; coordinates: [number, number][][] } {
  // Choose shortest longitude path
  let endLng = end[0];
  const dLng = end[0] - start[0];
  if (dLng > 180) endLng -= 360;
  else if (dLng < -180) endLng += 360;

  // If the shortest path doesn't cross the antimeridian, simple line
  const minLng = Math.min(start[0], endLng);
  const maxLng = Math.max(start[0], endLng);
  if (minLng >= -180 && maxLng <= 180) {
    return { type: 'LineString', coordinates: [start, [endLng, end[1]]] };
  }

  // Crosses antimeridian — interpolate lat at lng=±180 and split
  const t = (180 - start[0]) / (endLng - start[0]);
  const crossLat = start[1] + (end[1] - start[1]) * t;

  if (endLng > 180) {
    // Going east past 180
    return {
      type: 'MultiLineString',
      coordinates: [
        [start, [180, crossLat]],
        [[-180, crossLat], [endLng - 360, end[1]]],
      ],
    };
  }
  // Going west past -180
  const tW = (-180 - start[0]) / (endLng - start[0]);
  const crossLatW = start[1] + (end[1] - start[1]) * tW;
  return {
    type: 'MultiLineString',
    coordinates: [
      [start, [-180, crossLatW]],
      [[180, crossLatW], [endLng + 360, end[1]]],
    ],
  };
}

export interface MapViewHandle {
  flyTo: (lng: number, lat: number, zoom?: number) => void;
}

interface Props {
  activeView: ViewName;
  onFabClick: (fab: Fab) => void;
  onSupplierClick: (supplier: Supplier) => void;
  onEmptyClick: () => void;
  enabledCategories: Set<SupplierCategory>;
  selectedFab: Fab | null;
  selectedSupplier: Supplier | null;
  panelSupplier: Supplier | null;
  plantLocations?: PlantLocation[];
}

const MapView = forwardRef<MapViewHandle, Props>(function MapView({
  activeView,
  onFabClick,
  onSupplierClick,
  onEmptyClick,
  enabledCategories,
  selectedFab,
  selectedSupplier,
  panelSupplier,
  plantLocations,
}, ref) {
  const mapRef = useRef<MapRef>(null);
  const [hoveredSupplierId, setHoveredSupplierId] = useState<string | null>(null);
  const [hoverPopup, setHoverPopup] = useState<{
    lng: number; lat: number; kind: 'supplier' | 'fab' | 'plant';
    // supplier fields
    name?: string; hq?: string; category?: string; categoryColor?: string;
    tier?: number; marketCap?: string; tsmcPct?: number;
    // fab fields
    nodes?: string; phase?: string; capacity?: string; supplierCount?: number;
    // plant fields
    label?: string; notes?: string; status?: string;
  } | null>(null);

  useImperativeHandle(ref, () => ({
    flyTo: (lng: number, lat: number, zoom = 6) => {
      mapRef.current?.flyTo({
        center: [lng, lat],
        zoom,
        duration: 1400,
        essential: true,
      });
    },
  }));

  useEffect(() => {
    const cfg = VIEW_CONFIGS[activeView];
    mapRef.current?.flyTo({
      center: cfg.center,
      zoom: cfg.zoom,
      duration: 1400,
      essential: true,
    });
  }, [activeView]);

  // When a fab is selected, the set of highlighted supplier IDs
  const highlightedIds = useMemo(() => {
    if (selectedFab) return new Set(selectedFab.supplierIds);
    if (selectedSupplier) return new Set([selectedSupplier.id]);
    if (panelSupplier) return new Set([panelSupplier.id]);
    return null; // null = show all normally
  }, [selectedFab, selectedSupplier, panelSupplier]);

  // ── Supplier GeoJSON with highlight state ─────────
  const supplierGeoJSON = useMemo(() => {
    const features = SUPPLIERS.filter((s) => enabledCategories.has(s.category)).map(
      (s) => {
        const isHighlighted = highlightedIds === null || highlightedIds.has(s.id);
        return {
          type: 'Feature' as const,
          geometry: { type: 'Point' as const, coordinates: [s.lng, s.lat] },
          properties: {
            id: s.id,
            name: s.name,
            ticker: s.ticker ?? '',
            hq: s.hq,
            category: s.category,
            categoryLabel: CATEGORY_LABELS[s.category],
            color: CATEGORY_COLORS[s.category],
            radius: s.tier === 1 ? 9 : s.tier === 2 ? 6 : s.tier === 3 ? 5 : 4,
            tsmcCostPercent: s.tsmcCostPercent ?? 0,
            marketCap: s.marketCap ?? '',
            emerging: s.emerging ? 1 : 0,
            tier: s.tier,
            highlighted: isHighlighted ? 1 : 0,
            hovered: s.id === hoveredSupplierId ? 1 : 0,
            inTaiwan: (s.lat >= 21.5 && s.lat <= 25.5 && s.lng >= 119.5 && s.lng <= 122.5) ? 1 : 0,
          },
        };
      },
    );
    return { type: 'FeatureCollection' as const, features };
  }, [enabledCategories, highlightedIds, hoveredSupplierId]);

  // ── Flow lines: from selected fab's suppliers TO the fab ──
  const supplierFlowGeoJSON = useMemo(() => {
    if (!selectedFab) {
      return { type: 'FeatureCollection' as const, features: [] as never[] };
    }
    const fabSupplierIds = new Set(selectedFab.supplierIds);
    const features = SUPPLIERS.filter(
      (s) => fabSupplierIds.has(s.id) && enabledCategories.has(s.category),
    ).map((s) => ({
      type: 'Feature' as const,
      geometry: straightLineGeometry(
        [s.lng, s.lat],
        [selectedFab.lng, selectedFab.lat],
      ),
      properties: {
        color: CATEGORY_COLORS[s.category],
        width: s.tier === 1 ? 1.8 : 1,
        opacity: s.tier === 1 ? 0.3 : 0.15,
      },
    }));
    return { type: 'FeatureCollection' as const, features };
  }, [selectedFab, enabledCategories]);

  // ── Flow lines: from selected supplier TO all fabs it qualifies for ──
  const supplierToFabFlowGeoJSON = useMemo(() => {
    const supplier = selectedSupplier ?? panelSupplier;
    if (!supplier || selectedFab) {
      return { type: 'FeatureCollection' as const, features: [] as never[] };
    }
    const color = CATEGORY_COLORS[supplier.category];
    const features = FABS.filter((f) => f.supplierIds.includes(supplier.id)).map((fab) => ({
      type: 'Feature' as const,
      geometry: straightLineGeometry(
        [supplier.lng, supplier.lat],
        [fab.lng, fab.lat],
      ),
      properties: {
        fabName: fab.name,
        color,
        width: 1.5,
        opacity: 0.35,
      },
    }));
    return { type: 'FeatureCollection' as const, features };
  }, [selectedSupplier, panelSupplier, selectedFab]);

  // ── Customer flow lines GeoJSON ───────────────────
  const customerFlowGeoJSON = useMemo(() => {
    const features = CUSTOMERS.map((c) => ({
      type: 'Feature' as const,
      geometry: straightLineGeometry(
        [TAIWAN_CENTER.lng, TAIWAN_CENTER.lat],
        [c.lng, c.lat],
      ),
      properties: {
        name: c.name,
        color: c.color,
        revenuePercent: c.revenuePercent,
        width: Math.max(1, c.revenuePercent / 5),
      },
    }));
    return { type: 'FeatureCollection' as const, features };
  }, []);

  // ── Customer endpoints GeoJSON ────────────────────
  const customerPointsGeoJSON = useMemo(() => {
    const features = CUSTOMERS.map((c) => ({
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: [c.lng, c.lat] },
      properties: {
        name: c.name,
        color: c.color,
        label: `${c.name} (${c.revenuePercent}%)`,
      },
    }));
    return { type: 'FeatureCollection' as const, features };
  }, []);

  const handleMapClick = useCallback(
    (e: MapLayerMouseEvent) => {
      // Check fab icons first (higher priority)
      const fabFeatures = e.target.queryRenderedFeatures(e.point, {
        layers: ['fab-icons'],
      });
      if (fabFeatures.length > 0) {
        const id = fabFeatures[0].properties?.id;
        const fab = FABS.find((f) => f.id === id);
        if (fab) {
          onFabClick(fab);
          return;
        }
      }

      const supplierFeatures = e.target.queryRenderedFeatures(e.point, {
        layers: ['supplier-circles'],
      });
      if (supplierFeatures.length > 0) {
        const id = supplierFeatures[0].properties?.id;
        const supplier = SUPPLIERS.find((s) => s.id === id);
        if (supplier) {
          onSupplierClick(supplier);
          return;
        }
      }
      onEmptyClick();
    },
    [onFabClick, onSupplierClick, onEmptyClick],
  );

  const handleMouseEnter = useCallback((e: MapLayerMouseEvent) => {
    const canvas = mapRef.current?.getCanvas();
    if (canvas) canvas.style.cursor = 'pointer';
    const feature = e.features?.[0];
    if (!feature) return;
    const props = feature.properties;
    const layerId = feature.layer?.id;

    if (layerId === 'supplier-circles' && feature.geometry.type === 'Point') {
      setHoveredSupplierId(props?.id ?? null);
      const [lng, lat] = feature.geometry.coordinates as [number, number];
      setHoverPopup({
        lng, lat, kind: 'supplier',
        name: props?.name, hq: props?.hq, category: props?.categoryLabel,
        categoryColor: props?.color,
        tier: props?.tier, marketCap: props?.marketCap, tsmcPct: props?.tsmcCostPercent,
      });
    } else if (layerId === 'fab-icons' && feature.geometry.type === 'Point') {
      const [lng, lat] = feature.geometry.coordinates as [number, number];
      setHoverPopup({
        lng, lat, kind: 'fab',
        name: props?.name, nodes: props?.nodes, phase: props?.phase,
        capacity: props?.capacity, supplierCount: props?.supplierCount,
      });
    } else if (layerId === 'plant-icons' && feature.geometry.type === 'Point') {
      const [lng, lat] = feature.geometry.coordinates as [number, number];
      setHoverPopup({
        lng, lat, kind: 'plant',
        label: props?.label, notes: props?.notes, status: props?.status,
      });
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    const canvas = mapRef.current?.getCanvas();
    if (canvas) canvas.style.cursor = '';
    setHoveredSupplierId(null);
    setHoverPopup(null);
  }, []);

  // ── Plant location markers GeoJSON ───────────────
  const plantGeoJSON = useMemo(() => {
    if (!plantLocations || plantLocations.length === 0) {
      return { type: 'FeatureCollection' as const, features: [] as never[] };
    }
    const features = plantLocations.map((p, i) => ({
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: [p.lng, p.lat] },
      properties: {
        id: `plant-${i}`,
        label: `${p.city}, ${p.country}`,
        notes: p.notes ?? '',
        status: p.status,
        iconImage: `plant-${p.status}`,
        color: p.status === 'active' ? '#10b981' : p.status === 'construction' ? '#f59e0b' : '#475569',
      },
    }));
    return { type: 'FeatureCollection' as const, features };
  }, [plantLocations]);

  // ── Fab GeoJSON (replaces HTML markers) ────────
  const fabGeoJSON = useMemo(() => {
    const features = FABS.map((fab) => ({
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: [fab.lng, fab.lat] },
      properties: {
        id: fab.id,
        name: fab.name,
        nodes: fab.nodes,
        phase: fab.phase,
        capacity: fab.capacity ?? '',
        location: fab.location,
        supplierCount: fab.supplierIds.length,
        label: `${fab.name} · ${fab.supplierIds.length}`,
        iconImage: fab.id === selectedFab?.id
          ? `diamond-${fab.phase}-selected`
          : `diamond-${fab.phase}`,
        priority: PHASE_PRIORITY[fab.phase] ?? 4,
      },
    }));
    return { type: 'FeatureCollection' as const, features };
  }, [selectedFab]);

  // Remove basemap place-name labels so they don't clash with our markers,
  // and register diamond icons for fab markers.
  const handleLoad = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    for (const layer of map.getStyle().layers ?? []) {
      if (layer.type === 'symbol' && layer.id.startsWith('place_')) {
        map.removeLayer(layer.id);
      }
    }
    // Register diamond images for each phase (normal + selected)
    const size = 48;
    for (const [phase, color] of Object.entries(PHASE_COLORS)) {
      map.addImage(`diamond-${phase}`, createDiamondImage(color, size, false), {
        pixelRatio: 2,
      });
      map.addImage(`diamond-${phase}-selected`, createDiamondImage(color, size, true), {
        pixelRatio: 2,
      });
    }
    // Register plant square icons (one per status)
    for (const [status, color] of Object.entries(PLANT_STATUS_COLORS)) {
      map.addImage(`plant-${status}`, createSquareIcon(color, size), {
        pixelRatio: 2,
      });
    }
  }, []);

  return (
    <MapGL
      ref={mapRef}
      onLoad={handleLoad}
      initialViewState={{
        longitude: 120.7,
        latitude: 23.6,
        zoom: 7.5,
      }}
      style={{ width: '100%', height: '100%' }}
      mapStyle={MAP_STYLE}
      onClick={handleMapClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      interactiveLayerIds={['supplier-circles', 'fab-icons', 'plant-icons']}
      attributionControl={false}
    >
      <NavigationControl position="top-right" showCompass={false} />

      {/* ── Supplier flow lines (only when fab selected) ── */}
      <Source id="supplier-flows" type="geojson" data={supplierFlowGeoJSON}>
        <Layer
          id="supplier-flow-lines"
          type="line"
          paint={{
            'line-color': ['get', 'color'],
            'line-width': ['get', 'width'],
            'line-opacity': ['get', 'opacity'],
            'line-dasharray': [6, 3],
          }}
          layout={{ 'line-cap': 'round' }}
        />
      </Source>

      {/* ── Supplier→Fab flow lines (when supplier selected) ── */}
      <Source id="supplier-to-fab-flows" type="geojson" data={supplierToFabFlowGeoJSON}>
        <Layer
          id="supplier-to-fab-flow-lines"
          type="line"
          paint={{
            'line-color': ['get', 'color'],
            'line-width': ['get', 'width'],
            'line-opacity': ['get', 'opacity'],
            'line-dasharray': [4, 3],
          }}
          layout={{ 'line-cap': 'round' }}
        />
      </Source>

      {/* ── Customer flow lines (hidden at Taiwan zoom) ── */}
      <Source id="customer-flows" type="geojson" data={customerFlowGeoJSON}>
        <Layer
          id="customer-flow-lines"
          type="line"
          maxzoom={5}
          paint={{
            'line-color': ['get', 'color'],
            'line-width': ['get', 'width'],
            'line-opacity': 0.35,
          }}
          layout={{ 'line-cap': 'round' }}
        />
      </Source>

      {/* ── Customer endpoints (hidden at Taiwan zoom) ─── */}
      <Source id="customer-points" type="geojson" data={customerPointsGeoJSON}>
        <Layer
          id="customer-dots"
          type="circle"
          maxzoom={5}
          paint={{
            'circle-radius': 5,
            'circle-color': ['get', 'color'],
            'circle-opacity': 0.9,
            'circle-stroke-width': 1,
            'circle-stroke-color': 'rgba(255,255,255,0.3)',
          }}
        />
        <Layer
          id="customer-labels"
          type="symbol"
          maxzoom={5}
          layout={{
            'text-field': ['get', 'label'],
            'text-size': 12,
            'text-variable-anchor': ['top', 'right', 'bottom', 'left'],
            'text-radial-offset': 0.8,
            'text-justify': 'auto',
            'text-font': ['DIN Pro Medium', 'Arial Unicode MS Regular'],
            'text-optional': true,
            'text-allow-overlap': false,
            'text-padding': 4,
          }}
          paint={{
            'text-color': ['get', 'color'],
            'text-halo-color': 'rgba(10,15,30,0.8)',
            'text-halo-width': 1.5,
          }}
        />
      </Source>

      {/* ── Supplier markers ─────────────────────────── */}
      {/* Taiwan suppliers smoothly fade out between zoom 5–6 to avoid clashing with fab markers */}
      <Source id="suppliers" type="geojson" data={supplierGeoJSON}>
        <Layer
          id="supplier-glow"
          type="circle"
          filter={['any',
            ['all', ['==', ['get', 'emerging'], 1], ['==', ['get', 'highlighted'], 1]],
            ['==', ['get', 'hovered'], 1],
          ]}
          paint={{
            'circle-radius': [
              'case',
              ['==', ['get', 'hovered'], 1],
              ['*', ['get', 'radius'], 3],
              ['*', ['get', 'radius'], 2.5],
            ],
            'circle-color': ['get', 'color'],
            'circle-opacity': [
              'case',
              ['==', ['get', 'hovered'], 1],
              0.25,
              ['==', ['get', 'inTaiwan'], 1],
              ['interpolate', ['linear'], ['zoom'], 5, 0.15, 6, 0],
              0.15,
            ],
            'circle-blur': 1,
          }}
        />
        <Layer
          id="supplier-circles"
          type="circle"
          paint={{
            'circle-radius': [
              'case',
              ['==', ['get', 'hovered'], 1],
              ['*', ['get', 'radius'], 1.5],
              ['get', 'radius'],
            ],
            'circle-color': ['get', 'color'],
            'circle-opacity': [
              'case',
              ['all', ['==', ['get', 'inTaiwan'], 1], ['==', ['get', 'highlighted'], 1]],
              ['interpolate', ['linear'], ['zoom'], 5, 0.9, 6, 0],
              ['==', ['get', 'inTaiwan'], 1],
              ['interpolate', ['linear'], ['zoom'], 5, 0.15, 6, 0],
              ['==', ['get', 'highlighted'], 1],
              0.9,
              0.15,
            ],
            'circle-stroke-width': [
              'case',
              ['==', ['get', 'hovered'], 1],
              2,
              ['==', ['get', 'emerging'], 1],
              2,
              0.5,
            ],
            'circle-stroke-color': [
              'case',
              ['==', ['get', 'hovered'], 1],
              'rgba(255,255,255,0.8)',
              ['all', ['==', ['get', 'emerging'], 1], ['==', ['get', 'highlighted'], 1]],
              'rgba(255,255,255,0.6)',
              'rgba(255,255,255,0.1)',
            ],
          }}
        />
        <Layer
          id="supplier-labels"
          type="symbol"
          minzoom={3}
          filter={['all', ['==', ['get', 'highlighted'], 1], ['any', ['==', ['get', 'inTaiwan'], 0], ['<', ['zoom'], 5.5]]]}
          layout={{
            'text-field': ['get', 'name'],
            'text-size': [
              'interpolate',
              ['linear'],
              ['zoom'],
              3,
              10,
              6,
              13,
              10,
              14,
            ],
            'text-variable-anchor': ['top', 'right', 'bottom', 'left'],
            'text-radial-offset': 0.8,
            'text-justify': 'auto',
            'text-font': ['DIN Pro Medium', 'Arial Unicode MS Regular'],
            'text-optional': true,
            'text-allow-overlap': false,
            'text-padding': 6,
          }}
          paint={{
            'text-color': '#94a3b8',
            'text-halo-color': 'rgba(10,15,30,0.9)',
            'text-halo-width': 1.5,
          }}
        />
      </Source>

      {/* ── Plant location markers ──────────────────── */}
      <Source id="plant-locations" type="geojson" data={plantGeoJSON}>
        <Layer
          id="plant-icons"
          type="symbol"
          layout={{
            'icon-image': ['get', 'iconImage'],
            'icon-size': 0.7,
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
          }}
          paint={{
            'icon-opacity': 0.9,
          }}
        />
        <Layer
          id="plant-labels"
          type="symbol"
          layout={{
            'text-field': ['get', 'label'],
            'text-size': 11,
            'text-variable-anchor': ['top', 'right', 'bottom', 'left'],
            'text-radial-offset': 0.8,
            'text-justify': 'auto',
            'text-font': ['DIN Pro Medium', 'Arial Unicode MS Regular'],
            'text-optional': true,
            'text-allow-overlap': false,
            'text-padding': 4,
          }}
          paint={{
            'text-color': '#cbd5e1',
            'text-halo-color': 'rgba(10,15,30,0.9)',
            'text-halo-width': 1.5,
          }}
        />
      </Source>

      {/* ── Fab markers (symbol layer with collision avoidance) ── */}
      <Source id="fabs" type="geojson" data={fabGeoJSON}>
        <Layer
          id="fab-icons"
          type="symbol"
          layout={{
            'icon-image': ['get', 'iconImage'],
            'icon-size': [
              'interpolate',
              ['linear'],
              ['zoom'],
              1, 0.6,
              4, 0.8,
              7, 1.0,
            ],
            'icon-allow-overlap': true,
            'icon-ignore-placement': true,
            'symbol-sort-key': ['get', 'priority'],
          }}
        />
        <Layer
          id="fab-labels"
          type="symbol"
          layout={{
            'text-field': ['get', 'label'],
            'text-size': [
              'interpolate',
              ['linear'],
              ['zoom'],
              3, 10,
              7, 12,
              10, 14,
            ],
            'text-font': ['DIN Pro Medium', 'Arial Unicode MS Regular'],
            'text-variable-anchor': ['top', 'right', 'bottom', 'left'],
            'text-radial-offset': 1.0,
            'text-justify': 'auto',
            'text-allow-overlap': false,
            'text-optional': true,
            'text-padding': 8,
            'symbol-sort-key': ['get', 'priority'],
          }}
          paint={{
            'text-color': '#cbd5e1',
            'text-halo-color': 'rgba(10,15,30,0.9)',
            'text-halo-width': 1.5,
          }}
        />
      </Source>

      {/* ── Hover tooltip popup ── */}
      {hoverPopup && (
        <Popup
          longitude={hoverPopup.lng}
          latitude={hoverPopup.lat}
          closeButton={false}
          closeOnClick={false}
          anchor="bottom"
          offset={14}
          className="hover-popup"
        >
          <div className="hover-popup-content">
            {hoverPopup.kind === 'supplier' && (
              <>
                <div className="hover-popup-title">{hoverPopup.name}</div>
                <div className="hover-popup-sub">{hoverPopup.hq}</div>
                <div className="hover-popup-row">
                  <span className="hover-popup-badge" style={{
                    background: (hoverPopup.categoryColor ?? '#06b6d4') + '22',
                    color: hoverPopup.categoryColor ?? '#06b6d4',
                  }}>
                    {hoverPopup.category}
                  </span>
                  <span className="hover-popup-meta">Tier {hoverPopup.tier}</span>
                  {hoverPopup.marketCap && <span className="hover-popup-meta">{hoverPopup.marketCap}</span>}
                </div>
                {hoverPopup.tsmcPct != null && hoverPopup.tsmcPct > 0 && (
                  <div className="hover-popup-meta">TSMC cost share: {hoverPopup.tsmcPct}%</div>
                )}
              </>
            )}
            {hoverPopup.kind === 'fab' && (
              <>
                <div className="hover-popup-title">{hoverPopup.name}</div>
                <div className="hover-popup-row">
                  <span className="hover-popup-badge" style={{
                    background: PHASE_COLORS[hoverPopup.phase ?? 'active'] + '22',
                    color: PHASE_COLORS[hoverPopup.phase ?? 'active'],
                  }}>
                    {hoverPopup.phase}
                  </span>
                  <span className="hover-popup-meta">{hoverPopup.nodes}</span>
                </div>
                {hoverPopup.capacity && <div className="hover-popup-meta">{hoverPopup.capacity}</div>}
                <div className="hover-popup-meta">{hoverPopup.supplierCount} qualified suppliers</div>
              </>
            )}
            {hoverPopup.kind === 'plant' && (
              <>
                <div className="hover-popup-title">{hoverPopup.label}</div>
                {hoverPopup.notes && <div className="hover-popup-sub">{hoverPopup.notes}</div>}
                <span className="hover-popup-badge" style={{
                  background: hoverPopup.status === 'active' ? 'rgba(16,185,129,0.15)' :
                    hoverPopup.status === 'construction' ? 'rgba(245,158,11,0.15)' : 'rgba(71,85,105,0.15)',
                  color: hoverPopup.status === 'active' ? '#10b981' :
                    hoverPopup.status === 'construction' ? '#f59e0b' : '#94a3b8',
                }}>
                  {hoverPopup.status}
                </span>
              </>
            )}
          </div>
        </Popup>
      )}
    </MapGL>
  );
});

export default MapView;

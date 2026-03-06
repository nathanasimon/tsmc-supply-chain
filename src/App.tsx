import { useState, useCallback, useRef, useEffect } from 'react';
import './App.css';
import type { Fab, Supplier, ViewName, SupplierCategory, PlantLocation } from './types';
import MapView, { type MapViewHandle } from './components/MapView';
import Title from './components/Title';
import ViewControls from './components/ViewControls';
import Legend from './components/Legend';
import FabDetailCard from './components/FabDetailCard';
import SupplierDetailCard from './components/SupplierDetailCard';
import SupplierPanel from './components/SupplierPanel';
import RiskStats from './components/RiskStats';
import { SUPPLIER_PLANTS } from './data/supplierPlants';

const ALL_CATEGORIES: SupplierCategory[] = [
  'lithography',
  'etch-deposition',
  'process-control',
  'materials',
  'gases',
  'packaging',
  'test',
  'substrates',
];

export default function App() {
  const [activeView, setActiveView] = useState<ViewName>('taiwan');
  const [selectedFab, setSelectedFab] = useState<Fab | null>(null);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [enabledCategories, setEnabledCategories] = useState<Set<SupplierCategory>>(
    () => new Set(ALL_CATEGORIES),
  );

  // Panel state
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelSupplier, setPanelSupplier] = useState<Supplier | null>(null);
  const [plantLocations, setPlantLocations] = useState<PlantLocation[] | undefined>(undefined);

  const mapViewRef = useRef<MapViewHandle>(null);

  const handleFabClick = useCallback((fab: Fab) => {
    setSelectedFab(fab);
    setSelectedSupplier(null);
  }, []);

  const handleSupplierClick = useCallback((supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setSelectedFab(null);
    // Sync panel if open
    setPanelSupplier(supplier);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedFab(null);
    setSelectedSupplier(null);
    setPlantLocations(undefined);
  }, []);

  // Escape key dismisses selections
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClose]);

  const toggleCategory = useCallback((cat: SupplierCategory) => {
    setEnabledCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }, []);

  // Panel callbacks
  const handlePanelToggle = useCallback(() => {
    setPanelOpen((prev) => !prev);
  }, []);

  const handlePanelSelectSupplier = useCallback((supplier: Supplier) => {
    setPanelSupplier(supplier);
    setSelectedFab(null);
    setPlantLocations(undefined);
  }, []);

  const handleFlyTo = useCallback((lng: number, lat: number, zoom?: number) => {
    mapViewRef.current?.flyTo(lng, lat, zoom);
  }, []);

  const handleShowPlants = useCallback((supplier: Supplier) => {
    const plants = SUPPLIER_PLANTS[supplier.id];
    if (plants && plants.length > 0) {
      setPlantLocations(plants);
      // Zoom out to show all plants
      mapViewRef.current?.flyTo(supplier.lng, supplier.lat, 3);
    }
  }, []);

  return (
    <div className={panelOpen ? 'app-root panel-open' : 'app-root'}>
      <MapView
        ref={mapViewRef}
        activeView={activeView}
        onFabClick={handleFabClick}
        onSupplierClick={handleSupplierClick}
        onEmptyClick={handleClose}
        enabledCategories={enabledCategories}
        selectedFab={selectedFab}
        selectedSupplier={selectedSupplier}
        panelSupplier={panelSupplier}
        plantLocations={plantLocations}
      />
      <Title />
      <ViewControls active={activeView} onChange={setActiveView} />
      <Legend
        enabledCategories={enabledCategories}
        onToggleCategory={toggleCategory}
      />
      <RiskStats />
      <FabDetailCard
        fab={selectedFab}
        onClose={handleClose}
      />
      <SupplierDetailCard supplier={selectedSupplier} onClose={handleClose} />
      <SupplierPanel
        isOpen={panelOpen}
        onToggle={handlePanelToggle}
        onSelectSupplier={handlePanelSelectSupplier}
        onFlyTo={handleFlyTo}
        onShowPlants={handleShowPlants}
        selectedSupplierId={panelSupplier?.id ?? null}
        enabledCategories={enabledCategories}
      />
    </div>
  );
}

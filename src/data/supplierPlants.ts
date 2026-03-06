import type { PlantLocation } from '../types';

/**
 * Plant / facility locations for all TSMC suppliers.
 * Key = supplier id (matches SUPPLIERS[].id in suppliers.ts).
 * Every supplier has at least its HQ entry.
 */
export const SUPPLIER_PLANTS: Record<string, PlantLocation[]> = {
  /* ================================================================
   * TIER 1 — Mega-cap equipment majors
   * ================================================================ */

  asml: [
    { city: 'Veldhoven', country: 'Netherlands', lat: 51.42, lng: 5.46, status: 'active', type: 'both', notes: 'Global HQ & EUV system integration' },
    { city: 'Wilton, CT', country: 'USA', lat: 41.21, lng: -73.22, status: 'active', type: 'manufacturing', notes: 'DUV scanner factory' },
    { city: 'San Diego, CA', country: 'USA', lat: 32.88, lng: -117.16, status: 'active', type: 'rnd', notes: 'EUV source R&D (Cymer)' },
    { city: 'Berlin', country: 'Germany', lat: 52.46, lng: 13.32, status: 'active', type: 'manufacturing', notes: 'Optics production (Carl Zeiss partnership)' },
    { city: 'Linkou', country: 'Taiwan', lat: 25.08, lng: 121.38, status: 'active', type: 'both', notes: 'Service center & customer training' },
    { city: 'Pyeongtaek', country: 'South Korea', lat: 36.99, lng: 127.09, status: 'construction', type: 'manufacturing', notes: 'New service & assembly facility' },
  ],

  amat: [
    { city: 'Santa Clara, CA', country: 'USA', lat: 37.35, lng: -121.96, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Austin, TX', country: 'USA', lat: 30.39, lng: -97.74, status: 'active', type: 'manufacturing', notes: 'Equipment manufacturing & support' },
    { city: 'Gloucester', country: 'UK', lat: 51.86, lng: -2.24, status: 'active', type: 'manufacturing', notes: 'Ion implant manufacturing' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC support & process lab' },
    { city: 'Singapore', country: 'Singapore', lat: 1.34, lng: 103.72, status: 'active', type: 'manufacturing', notes: 'Equipment remanufacturing hub' },
    { city: 'Kalispell, MT', country: 'USA', lat: 48.2, lng: -114.31, status: 'active', type: 'manufacturing', notes: 'Specialty optics manufacturing' },
  ],

  lrcx: [
    { city: 'Fremont, CA', country: 'USA', lat: 37.55, lng: -121.99, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Tualatin, OR', country: 'USA', lat: 45.38, lng: -122.77, status: 'active', type: 'manufacturing', notes: 'Manufacturing & process R&D' },
    { city: 'Villach', country: 'Austria', lat: 46.61, lng: 13.85, status: 'active', type: 'manufacturing', notes: 'European manufacturing & service' },
    { city: 'Osan', country: 'South Korea', lat: 37.15, lng: 127.08, status: 'active', type: 'both', notes: 'Korea technology center' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC co-optimization center' },
  ],

  klac: [
    { city: 'Milpitas, CA', country: 'USA', lat: 37.43, lng: -121.9, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Ann Arbor, MI', country: 'USA', lat: 42.28, lng: -83.74, status: 'active', type: 'rnd', notes: 'AI/software R&D center' },
    { city: 'Migdal HaEmek', country: 'Israel', lat: 32.67, lng: 35.24, status: 'active', type: 'rnd', notes: 'Inspection system R&D' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC support center' },
  ],

  tel: [
    { city: 'Tokyo', country: 'Japan', lat: 35.69, lng: 139.69, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Yamanashi', country: 'Japan', lat: 35.61, lng: 138.57, status: 'active', type: 'manufacturing', notes: 'Coater/developer manufacturing' },
    { city: 'Miyagi', country: 'Japan', lat: 38.3, lng: 140.87, status: 'active', type: 'manufacturing', notes: 'Etch & deposition equipment factory' },
    { city: 'Kumamoto', country: 'Japan', lat: 32.79, lng: 130.74, status: 'active', type: 'both', notes: 'New fab support center (JASM)' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC process integration office' },
  ],

  /* ================================================================
   * TIER 2 — Mid-cap specialists
   * ================================================================ */

  advantest: [
    { city: 'Tokyo', country: 'Japan', lat: 35.78, lng: 139.85, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Gunma', country: 'Japan', lat: 36.39, lng: 139.06, status: 'active', type: 'manufacturing', notes: 'ATE manufacturing plant' },
    { city: 'Kitakyushu', country: 'Japan', lat: 33.88, lng: 130.88, status: 'active', type: 'manufacturing', notes: 'Test handler factory' },
    { city: 'San Jose, CA', country: 'USA', lat: 37.34, lng: -121.89, status: 'active', type: 'rnd', notes: 'US R&D & sales' },
  ],

  screen: [
    { city: 'Kyoto', country: 'Japan', lat: 35.01, lng: 135.76, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hikone', country: 'Japan', lat: 35.27, lng: 136.25, status: 'active', type: 'manufacturing', notes: 'Cleaning & coater equipment factory' },
    { city: 'Tainan', country: 'Taiwan', lat: 22.99, lng: 120.2, status: 'active', type: 'both', notes: 'Taiwan support & service center' },
  ],

  shinetsu: [
    { city: 'Tokyo', country: 'Japan', lat: 35.58, lng: 139.75, status: 'active', type: 'both', notes: 'Corporate HQ' },
    { city: 'Takefu', country: 'Japan', lat: 35.9, lng: 136.17, status: 'active', type: 'manufacturing', notes: '300mm silicon wafer plant' },
    { city: 'Naoetsu', country: 'Japan', lat: 37.17, lng: 138.24, status: 'active', type: 'manufacturing', notes: 'Semiconductor materials factory' },
    { city: 'Isobe', country: 'Japan', lat: 36.24, lng: 138.87, status: 'active', type: 'manufacturing', notes: 'Silicone & specialty materials' },
    { city: 'Portland, OR', country: 'USA', lat: 45.52, lng: -122.68, status: 'active', type: 'manufacturing', notes: 'SEH America wafer fab' },
    { city: 'Livingston', country: 'UK', lat: 55.9, lng: -3.52, status: 'active', type: 'manufacturing', notes: 'European wafer production' },
  ],

  sumco: [
    { city: 'Tokyo', country: 'Japan', lat: 35.65, lng: 139.82, status: 'active', type: 'both', notes: 'Corporate HQ' },
    { city: 'Saga', country: 'Japan', lat: 33.24, lng: 130.3, status: 'active', type: 'manufacturing', notes: '300mm wafer manufacturing' },
    { city: 'Imari', country: 'Japan', lat: 33.27, lng: 129.88, status: 'active', type: 'manufacturing', notes: 'Crystal growth & wafer plant' },
    { city: 'Yonezawa', country: 'Japan', lat: 37.91, lng: 140.12, status: 'active', type: 'manufacturing', notes: 'Epitaxial wafer plant' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'manufacturing', notes: 'Taiwan sales & distribution' },
  ],

  entegris: [
    { city: 'Billerica, MA', country: 'USA', lat: 42.56, lng: -71.27, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Colorado Springs, CO', country: 'USA', lat: 38.83, lng: -104.82, status: 'active', type: 'manufacturing', notes: 'Advanced materials & filtration' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC support & local manufacturing' },
    { city: 'Kaohsiung', country: 'Taiwan', lat: 22.63, lng: 120.3, status: 'construction', type: 'manufacturing', notes: 'New materials plant near TSMC fabs' },
    { city: 'Seoul', country: 'South Korea', lat: 37.57, lng: 126.98, status: 'active', type: 'both', notes: 'Korea operations center' },
  ],

  lasertec: [
    { city: 'Yokohama', country: 'Japan', lat: 35.44, lng: 139.64, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Kaga', country: 'Japan', lat: 36.3, lng: 136.31, status: 'active', type: 'manufacturing', notes: 'EUV mask inspection tool factory' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC service & applications' },
  ],

  tok: [
    { city: 'Kawasaki', country: 'Japan', lat: 35.52, lng: 139.7, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Gotemba', country: 'Japan', lat: 35.31, lng: 138.93, status: 'active', type: 'manufacturing', notes: 'Photoresist production plant' },
    { city: 'Kumagaya', country: 'Japan', lat: 36.15, lng: 139.39, status: 'active', type: 'manufacturing', notes: 'Electronic materials factory' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC resist qualification lab' },
  ],

  agc: [
    { city: 'Tokyo', country: 'Japan', lat: 35.72, lng: 139.72, status: 'active', type: 'both', notes: 'Corporate HQ' },
    { city: 'Shizuoka', country: 'Japan', lat: 34.98, lng: 138.38, status: 'active', type: 'manufacturing', notes: 'EUV photomask blank production' },
    { city: 'Aichi', country: 'Japan', lat: 35.18, lng: 136.91, status: 'active', type: 'manufacturing', notes: 'Specialty glass manufacturing' },
    { city: 'Louvain-la-Neuve', country: 'Belgium', lat: 50.67, lng: 4.62, status: 'active', type: 'rnd', notes: 'European R&D center' },
  ],

  basf: [
    { city: 'Ludwigshafen', country: 'Germany', lat: 49.49, lng: 8.43, status: 'active', type: 'both', notes: 'Global HQ & Verbund site' },
    { city: 'Florham Park, NJ', country: 'USA', lat: 40.79, lng: -74.39, status: 'active', type: 'rnd', notes: 'Semiconductor materials R&D' },
    { city: 'Seoul', country: 'South Korea', lat: 37.57, lng: 126.98, status: 'active', type: 'both', notes: 'Korea operations & CMP slurry' },
    { city: 'Shanghai', country: 'China', lat: 31.23, lng: 121.47, status: 'active', type: 'manufacturing', notes: 'China chemical production' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC support & materials lab' },
  ],

  keysight: [
    { city: 'Santa Rosa, CA', country: 'USA', lat: 37.77, lng: -122.19, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Colorado Springs, CO', country: 'USA', lat: 38.83, lng: -104.82, status: 'active', type: 'manufacturing', notes: 'Test instrument manufacturing' },
    { city: 'Penang', country: 'Malaysia', lat: 5.35, lng: 100.3, status: 'active', type: 'manufacturing', notes: 'Asia manufacturing hub' },
  ],

  airliquide: [
    { city: 'Paris', country: 'France', lat: 48.86, lng: 2.35, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'manufacturing', notes: 'On-site gas supply for TSMC fabs' },
    { city: 'Phoenix, AZ', country: 'USA', lat: 33.45, lng: -112.07, status: 'construction', type: 'manufacturing', notes: 'Gas supply for TSMC Arizona fabs' },
    { city: 'Grenoble', country: 'France', lat: 45.19, lng: 5.72, status: 'active', type: 'rnd', notes: 'Advanced materials R&D' },
  ],

  asm: [
    { city: 'Almere', country: 'Netherlands', lat: 52.38, lng: 5.21, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Phoenix, AZ', country: 'USA', lat: 33.45, lng: -112.07, status: 'active', type: 'both', notes: 'US operations & ALD systems' },
    { city: 'Seoul', country: 'South Korea', lat: 37.57, lng: 126.98, status: 'active', type: 'both', notes: 'Korea technology center' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC ALD/CVD support center' },
    { city: 'Singapore', country: 'Singapore', lat: 1.34, lng: 103.72, status: 'active', type: 'manufacturing', notes: 'Asia manufacturing & logistics' },
  ],

  kokusai: [
    { city: 'Tokyo', country: 'Japan', lat: 35.75, lng: 139.62, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Toyama', country: 'Japan', lat: 36.7, lng: 137.21, status: 'active', type: 'manufacturing', notes: 'Batch furnace manufacturing plant' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC service center' },
  ],

  disco: [
    { city: 'Tokyo', country: 'Japan', lat: 35.62, lng: 139.73, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hiroshima', country: 'Japan', lat: 34.38, lng: 132.76, status: 'active', type: 'manufacturing', notes: 'Dicing & grinding equipment factory' },
    { city: 'Nagano', country: 'Japan', lat: 36.23, lng: 138.18, status: 'active', type: 'manufacturing', notes: 'Precision blade & wheel factory' },
    { city: 'Tainan', country: 'Taiwan', lat: 22.99, lng: 120.2, status: 'active', type: 'both', notes: 'Taiwan service & applications' },
  ],

  ebara: [
    { city: 'Tokyo', country: 'Japan', lat: 35.56, lng: 139.72, status: 'active', type: 'both', notes: 'Corporate HQ' },
    { city: 'Fujisawa', country: 'Japan', lat: 35.34, lng: 139.49, status: 'active', type: 'manufacturing', notes: 'CMP & plating equipment factory' },
    { city: 'Kumamoto', country: 'Japan', lat: 32.79, lng: 130.74, status: 'active', type: 'manufacturing', notes: 'Support center for JASM fab' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC CMP tool support' },
  ],

  canon: [
    { city: 'Tokyo', country: 'Japan', lat: 35.73, lng: 139.63, status: 'active', type: 'both', notes: 'Corporate HQ' },
    { city: 'Utsunomiya', country: 'Japan', lat: 36.56, lng: 139.88, status: 'active', type: 'manufacturing', notes: 'Lithography optics & NIL factory' },
    { city: 'Ayase', country: 'Japan', lat: 35.44, lng: 139.43, status: 'active', type: 'manufacturing', notes: 'Semiconductor equipment assembly' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'Taiwan service office' },
  ],

  besi: [
    { city: 'Duiven', country: 'Netherlands', lat: 51.95, lng: 5.98, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Singapore', country: 'Singapore', lat: 1.34, lng: 103.72, status: 'active', type: 'manufacturing', notes: 'Die bonding equipment manufacturing' },
    { city: 'Batu Kawan', country: 'Malaysia', lat: 5.22, lng: 100.44, status: 'active', type: 'manufacturing', notes: 'High-volume equipment production' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'construction', type: 'both', notes: 'New TSMC support & demo center' },
  ],

  teradyne: [
    { city: 'North Reading, MA', country: 'USA', lat: 42.58, lng: -71.08, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'San Jose, CA', country: 'USA', lat: 37.34, lng: -121.89, status: 'active', type: 'rnd', notes: 'SoC test R&D' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC test support center' },
    { city: 'Agoura Hills, CA', country: 'USA', lat: 34.14, lng: -118.77, status: 'active', type: 'rnd', notes: 'Robotics division (Universal Robots)' },
  ],

  linde: [
    { city: 'Danbury, CT', country: 'USA', lat: 41.4, lng: -73.45, status: 'active', type: 'both', notes: 'Americas HQ' },
    { city: 'Kaohsiung', country: 'Taiwan', lat: 22.63, lng: 120.3, status: 'active', type: 'manufacturing', notes: 'On-site gas supply for TSMC' },
    { city: 'Phoenix, AZ', country: 'USA', lat: 33.45, lng: -112.07, status: 'construction', type: 'manufacturing', notes: '$600M gas supply plant for TSMC Arizona' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'manufacturing', notes: 'Gas supply for TSMC Hsinchu fabs' },
  ],

  airproducts: [
    { city: 'Allentown, PA', country: 'USA', lat: 40.6, lng: -75.49, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'manufacturing', notes: 'On-site gas supply via San Fu JV' },
    { city: 'Kaohsiung', country: 'Taiwan', lat: 22.63, lng: 120.3, status: 'active', type: 'manufacturing', notes: 'Bulk gas supply for southern fabs' },
  ],

  hoya: [
    { city: 'Tokyo', country: 'Japan', lat: 35.68, lng: 139.79, status: 'active', type: 'both', notes: 'Corporate HQ' },
    { city: 'Hachioji', country: 'Japan', lat: 35.66, lng: 139.32, status: 'active', type: 'manufacturing', notes: 'Photomask blank production' },
    { city: 'Nagano', country: 'Japan', lat: 36.23, lng: 138.18, status: 'active', type: 'manufacturing', notes: 'Optical glass factory' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'Mask blank supply for TSMC' },
  ],

  unimicron: [
    { city: 'Taoyuan', country: 'Taiwan', lat: 24.99, lng: 121.3, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'manufacturing', notes: 'ABF substrate production' },
    { city: 'Kunshan', country: 'China', lat: 31.39, lng: 120.98, status: 'active', type: 'manufacturing', notes: 'PCB & substrate manufacturing' },
    { city: 'Taoyuan', country: 'Taiwan', lat: 25.01, lng: 121.32, status: 'active', type: 'manufacturing', notes: 'Main substrate factory complex' },
  ],

  qnity: [
    { city: 'Wilmington, DE', country: 'USA', lat: 39.74, lng: -75.55, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Newark, DE', country: 'USA', lat: 39.68, lng: -75.75, status: 'active', type: 'manufacturing', notes: 'Electronic materials factory' },
    { city: 'Marlborough, MA', country: 'USA', lat: 42.35, lng: -71.55, status: 'active', type: 'rnd', notes: 'Advanced materials R&D' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC support & local production' },
    { city: 'Seoul', country: 'South Korea', lat: 37.57, lng: 126.98, status: 'active', type: 'both', notes: 'Korea operations' },
  ],

  merck: [
    { city: 'Darmstadt', country: 'Germany', lat: 49.87, lng: 8.65, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Kaohsiung', country: 'Taiwan', lat: 22.63, lng: 120.3, status: 'construction', type: 'manufacturing', notes: 'New semiconductor materials plant' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC materials qualification lab' },
    { city: 'Shizuoka', country: 'Japan', lat: 34.98, lng: 138.38, status: 'active', type: 'manufacturing', notes: 'Specialty chemicals production' },
  ],

  onto: [
    { city: 'Wilmington, MA', country: 'USA', lat: 42.55, lng: -71.16, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Tucson, AZ', country: 'USA', lat: 32.22, lng: -110.93, status: 'active', type: 'rnd', notes: 'Optical metrology R&D' },
    { city: 'Budd Lake, NJ', country: 'USA', lat: 40.87, lng: -74.73, status: 'active', type: 'rnd', notes: 'Process control R&D' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC applications center' },
  ],

  camtek: [
    { city: 'Migdal HaEmek', country: 'Israel', lat: 32.67, lng: 35.24, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC inspection support' },
  ],

  nova: [
    { city: 'Rehovot', country: 'Israel', lat: 31.89, lng: 34.81, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC metrology support' },
    { city: 'Seoul', country: 'South Korea', lat: 37.57, lng: 126.98, status: 'active', type: 'rnd', notes: 'Korea office' },
  ],

  asmpt: [
    { city: 'Singapore', country: 'Singapore', lat: 1.35, lng: 103.82, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Shenzhen', country: 'China', lat: 22.54, lng: 114.06, status: 'active', type: 'manufacturing', notes: 'SMT & packaging equipment factory' },
    { city: 'Munich', country: 'Germany', lat: 48.14, lng: 11.58, status: 'active', type: 'rnd', notes: 'European R&D center' },
  ],

  resonac: [
    { city: 'Tokyo', country: 'Japan', lat: 35.66, lng: 139.78, status: 'active', type: 'both', notes: 'Corporate HQ' },
    { city: 'Hikone', country: 'Japan', lat: 35.27, lng: 136.25, status: 'active', type: 'manufacturing', notes: 'CMP slurry & electronic materials' },
    { city: 'Tokuyama', country: 'Japan', lat: 34.05, lng: 131.8, status: 'active', type: 'manufacturing', notes: 'Chemical materials production' },
    { city: 'Hitachi', country: 'Japan', lat: 36.6, lng: 140.65, status: 'active', type: 'manufacturing', notes: 'Advanced packaging materials' },
  ],

  ibiden: [
    { city: 'Ogaki', country: 'Japan', lat: 35.36, lng: 136.61, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Ogaki', country: 'Japan', lat: 35.37, lng: 136.63, status: 'active', type: 'manufacturing', notes: 'Substrate factory expansion' },
    { city: 'Penang', country: 'Malaysia', lat: 5.35, lng: 100.3, status: 'active', type: 'manufacturing', notes: 'IC substrate production' },
  ],

  globalwafers: [
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.78, lng: 120.96, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Sherman, TX', country: 'USA', lat: 33.64, lng: -96.61, status: 'construction', type: 'manufacturing', notes: 'New 300mm silicon wafer fab' },
    { city: 'Niigata', country: 'Japan', lat: 37.92, lng: 139.04, status: 'active', type: 'manufacturing', notes: 'Wafer production (former Covalent)' },
    { city: 'Cheonan', country: 'South Korea', lat: 36.8, lng: 127.0, status: 'active', type: 'manufacturing', notes: 'Korea wafer plant' },
  ],

  jxmetals: [
    { city: 'Tokyo', country: 'Japan', lat: 35.67, lng: 139.76, status: 'active', type: 'both', notes: 'Corporate HQ' },
    { city: 'Ibaraki', country: 'Japan', lat: 36.34, lng: 140.45, status: 'active', type: 'manufacturing', notes: 'Sputtering target factory' },
    { city: 'Isohara', country: 'Japan', lat: 36.77, lng: 140.72, status: 'active', type: 'manufacturing', notes: 'High-purity metals production' },
  ],

  /* ================================================================
   * TIER 3 — Small-cap / niche specialists
   * ================================================================ */

  shibaura: [
    { city: 'Yokohama', country: 'Japan', lat: 35.44, lng: 139.56, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  tazmo: [
    { city: 'Osaka', country: 'Japan', lat: 34.69, lng: 135.5, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  sussmicrotec: [
    { city: 'Garching', country: 'Germany', lat: 48.25, lng: 11.65, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Portland, OR', country: 'USA', lat: 45.52, lng: -122.68, status: 'active', type: 'rnd', notes: 'US applications lab' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC bonding support center' },
  ],

  photronics: [
    { city: 'Brookfield, CT', country: 'USA', lat: 41.18, lng: -73.39, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Boise, ID', country: 'USA', lat: 43.62, lng: -116.21, status: 'active', type: 'manufacturing', notes: 'Photomask manufacturing' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'manufacturing', notes: 'PDMC JV photomask fab with TSMC' },
  ],

  formfactor: [
    { city: 'Livermore, CA', country: 'USA', lat: 37.68, lng: -121.77, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC probe card support' },
  ],

  technoprobe: [
    { city: 'Cernusco Lombardone', country: 'Italy', lat: 45.52, lng: 9.39, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Singapore', country: 'Singapore', lat: 1.34, lng: 103.72, status: 'active', type: 'manufacturing', notes: 'Asia manufacturing hub' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC probe card center' },
  ],

  hanmi: [
    { city: 'Incheon', country: 'South Korea', lat: 37.45, lng: 126.7, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  kctech: [
    { city: 'Ansan', country: 'South Korea', lat: 37.32, lng: 126.83, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  sstech: [
    { city: 'Daegu', country: 'South Korea', lat: 35.87, lng: 128.6, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  axcelis: [
    { city: 'Beverly, MA', country: 'USA', lat: 42.56, lng: -70.88, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Seoul', country: 'South Korea', lat: 37.57, lng: 126.98, status: 'active', type: 'both', notes: 'Korea service center' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC ion implant support' },
  ],

  ulvac: [
    { city: 'Chigasaki', country: 'Japan', lat: 35.33, lng: 139.4, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Tsukuba', country: 'Japan', lat: 36.08, lng: 140.11, status: 'active', type: 'rnd', notes: 'Vacuum technology R&D center' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC PVD tool support' },
  ],

  bruker: [
    { city: 'Billerica, MA', country: 'USA', lat: 42.56, lng: -71.25, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Karlsruhe', country: 'Germany', lat: 49.01, lng: 8.4, status: 'active', type: 'rnd', notes: 'European R&D center' },
    { city: 'Santa Barbara, CA', country: 'USA', lat: 34.42, lng: -119.7, status: 'active', type: 'rnd', notes: 'AFM & nano-analysis R&D' },
  ],

  kulickesoffa: [
    { city: 'Singapore', country: 'Singapore', lat: 1.3, lng: 103.85, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Eindhoven', country: 'Netherlands', lat: 51.44, lng: 5.47, status: 'active', type: 'rnd', notes: 'Advanced bonding R&D' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC packaging support' },
  ],

  mitsui: [
    { city: 'Tokyo', country: 'Japan', lat: 35.63, lng: 139.74, status: 'active', type: 'both', notes: 'Corporate HQ (Mitsui Chemicals)' },
    { city: 'Mobara', country: 'Japan', lat: 35.43, lng: 140.29, status: 'active', type: 'manufacturing', notes: 'Pellicle & semiconductor materials' },
    { city: 'Ichihara', country: 'Japan', lat: 35.5, lng: 140.12, status: 'active', type: 'manufacturing', notes: 'Chemical materials plant' },
  ],

  fujimi: [
    { city: 'Kiyosu', country: 'Japan', lat: 35.24, lng: 136.86, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Tualatin, OR', country: 'USA', lat: 45.38, lng: -122.77, status: 'active', type: 'manufacturing', notes: 'CMP slurry blending plant' },
    { city: 'Cheonan', country: 'South Korea', lat: 36.8, lng: 127.0, status: 'active', type: 'manufacturing', notes: 'Korea CMP slurry production' },
  ],

  aixtron: [
    { city: 'Herzogenrath', country: 'Germany', lat: 50.87, lng: 6.09, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Cambridge', country: 'UK', lat: 52.21, lng: 0.09, status: 'active', type: 'rnd', notes: 'Compound semiconductor R&D' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'TSMC MOCVD support' },
  ],

  /* ================================================================
   * TIER 4 — Taiwan local suppliers
   * ================================================================ */

  gudeng: [
    { city: 'New Taipei City', country: 'Taiwan', lat: 25.01, lng: 121.47, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'manufacturing', notes: 'EUV pod & FOUP production' },
  ],

  allringtech: [
    { city: 'Taichung', country: 'Taiwan', lat: 24.15, lng: 120.72, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  scientech: [
    { city: 'Taipei', country: 'Taiwan', lat: 25.03, lng: 121.52, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  chromaate: [
    { city: 'Taoyuan', country: 'Taiwan', lat: 25.0, lng: 121.35, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.8, lng: 120.97, status: 'active', type: 'both', notes: 'Test instrumentation support' },
    { city: 'Suzhou', country: 'China', lat: 31.3, lng: 120.59, status: 'active', type: 'manufacturing', notes: 'China manufacturing facility' },
  ],

  mpi: [
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.82, lng: 120.94, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  grandprocess: [
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.83, lng: 120.99, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  eternal: [
    { city: 'Kaohsiung', country: 'Taiwan', lat: 22.63, lng: 120.35, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Tainan', country: 'Taiwan', lat: 22.99, lng: 120.2, status: 'active', type: 'manufacturing', notes: 'Chemical materials production' },
  ],

  pentapro: [
    { city: 'Hsinchu', country: 'Taiwan', lat: 24.79, lng: 121.0, status: 'active', type: 'both', notes: 'Global HQ' },
  ],

  lcy: [
    { city: 'Kaohsiung', country: 'Taiwan', lat: 22.65, lng: 120.32, status: 'active', type: 'both', notes: 'Global HQ' },
    { city: 'Dashe', country: 'Taiwan', lat: 22.73, lng: 120.35, status: 'active', type: 'manufacturing', notes: 'Electronic chemicals plant' },
    { city: 'Linyuan', country: 'Taiwan', lat: 22.51, lng: 120.4, status: 'active', type: 'manufacturing', notes: 'Chemical manufacturing complex' },
  ],
};

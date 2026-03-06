# TSMC Supplier-to-Process-Node Qualification Mapping

> **Last Updated:** February 24, 2026
> **Methodology:** Compiled from extensive web research including TSMC annual reports, TSMC supplier awards (2022-2025), ASML/Applied/Lam/TEL/KLA product pages, industry analyst reports (SemiAnalysis, TrendForce, DigiTimes), WikiChip, and public semiconductor supply chain research. TSMC does not publicly publish exact vendor qualifications per node; this mapping is reconstructed from the totality of public evidence.

---

## Table of Contents

1. [EUV Node Mapping (N7+ through A14)](#1-euv-node-mapping)
2. [Lithography Equipment by Node](#2-lithography-equipment-by-node)
3. [Etch Equipment by Node](#3-etch-equipment-by-node)
4. [Deposition Equipment by Node](#4-deposition-equipment-by-node)
5. [CMP Equipment by Node](#5-cmp-equipment-by-node)
6. [Process Control / Metrology / Inspection by Node](#6-process-control--metrology--inspection-by-node)
7. [Wet Clean / Thermal / Ion Implant by Node](#7-wet-clean--thermal--ion-implant-by-node)
8. [Materials Suppliers by Node](#8-materials-suppliers-by-node)
9. [CoWoS Advanced Packaging Equipment](#9-cowos-advanced-packaging-equipment)
10. [A16 Backside Power Delivery Suppliers](#10-a16-backside-power-delivery-suppliers)
11. [Mature Node Equipment (16nm+)](#11-mature-node-equipment-16nm)
12. [Structured JSON Data](#12-structured-json-data)

---

## 1. EUV Node Mapping

| Node | Transistor Type | EUV Layers | EUV Scanner | Volume Production | Key Distinction |
|------|----------------|------------|-------------|-------------------|-----------------|
| **N7** | FinFET | 0 (DUV-only) | None (ArFi DUV) | 2018 | No EUV; ArF immersion with SAQP/SADP multipatterning |
| **N7+** | FinFET | ~4 | ASML NXE:3400B/C | 2019 Q2 | First TSMC EUV node (4 critical layers) |
| **N6** | FinFET | ~4-6 | ASML NXE:3400C | 2020 | Enhanced N7+ with similar EUV usage |
| **N5** | FinFET | ~11-14 | ASML NXE:3400C / NXE:3600D | 2020 Q2 | Major EUV ramp; replaces ~35 DUV immersion layers |
| **N4/N4P** | FinFET | ~13-14 | ASML NXE:3600D | 2022 | N5 derivative with tighter pitch |
| **N3** | FinFET | ~25 (N3B) / ~19-21 (N3E) | ASML NXE:3600D | 2022 Q4 (N3B), 2023 (N3E) | Highest EUV count to date; N3E reduced via single-patterning |
| **N3P** | FinFET | ~19-21 | ASML NXE:3600D | 2024 Q4 | N3 performance optimization |
| **N2** | GAA (Nanosheet) | ~20+ (est.) | ASML NXE:3800E | 2025 Q4 | First TSMC GAA node; Low-NA EUV only |
| **N2P** | GAA (Nanosheet) | ~20+ (est.) | ASML NXE:3800E | 2026 H2 (planned) | N2 performance upgrade; no BSPDN |
| **A16** | GAA (Nanosheet) + BSPDN | ~20+ (est.) | ASML NXE:3800E | 2026 H2 (planned) | First TSMC backside power delivery (Super Power Rail) |
| **A14** | GAA + BSPDN | TBD | ASML EXE:5x00 (High-NA eval) | ~2028+ | Earliest possible High-NA EUV insertion |

---

## 2. Lithography Equipment by Node

### Scanner Assignments

| Supplier | Product | Type | NA | Throughput | Nodes Qualified |
|----------|---------|------|-----|-----------|-----------------|
| **ASML** | TWINSCAN NXE:3400B/C | Low-NA EUV | 0.33 | ~125-135 wph | N7+, N6, N5 (early) |
| **ASML** | TWINSCAN NXE:3600D | Low-NA EUV | 0.33 | ~160 wph | N5, N4, N3, N3E, N3P |
| **ASML** | TWINSCAN NXE:3800E | Low-NA EUV | 0.33 | ~195-220 wph | N2, N2P, A16 |
| **ASML** | TWINSCAN EXE:5000 | High-NA EUV | 0.55 | ~185 wph (target) | A14+ (evaluation at TSMC started early 2026) |
| **ASML** | TWINSCAN NXT:2000-2100 | DUV ArF Immersion | 1.35 | ~275-295 wph | N7, N7P, N5 (non-critical), N3 (non-critical), all nodes for non-EUV layers |
| **ASML** | TWINSCAN NXT:1980Ci | DUV ArF Immersion | 1.35 | ~275 wph | N7, N6, mature through N5 DUV layers |
| **Canon** | FPA-5500iZa / FPA-6300ES6a | DUV i-line / KrF | varies | varies | Mature nodes (28nm+), advanced packaging interposers |
| **Nikon** | NSR-S635E / NSR-S620 | DUV ArF Immersion | 1.35 | ~250-275 wph | Evaluated at TSMC; 28nm and mature nodes |

### Coater/Developer (Track Systems)

| Supplier | Product | Nodes Qualified | Market Share |
|----------|---------|-----------------|-------------|
| **Tokyo Electron (TEL)** | CLEAN TRACK LITHIUS Pro Z / LITHIUS Pro DICE | All EUV nodes (N7+ through N2, A16) | **100% of EUV coater/developer market** |
| **Tokyo Electron (TEL)** | CLEAN TRACK LITHIUS Pro V/W | DUV nodes (N7, N5 DUV layers, mature) | ~90% of total coater/developer market |
| **Tokyo Electron (TEL)** | CLEAN TRACK ACT 12 | 200/300mm DUV, mature nodes | Mature/legacy fabs |

---

## 3. Etch Equipment by Node

| Supplier | Product Family | Etch Type | Nodes Qualified | Notes |
|----------|---------------|-----------|-----------------|-------|
| **Lam Research** | **Akara** | Conductor etch | N2 (GAA), A16, advanced DRAM | Newest; designed for GAA nanosheet, selected as production tool of record |
| **Lam Research** | **Kiyo** (30K+ chambers installed) | Conductor etch | N7, N5, N3, N2, all advanced nodes | Workhorse conductor etch; transformer-coupled plasma |
| **Lam Research** | **Flex** | Dielectric etch | N7, N5, N3, N2, all advanced nodes | Confined plasma with RF pulsing for EUV-defined dielectric layers |
| **Lam Research** | **Syndion** | Selective etch | N2 (GAA), A16 | Atomic-level precision for nanosheet channel release |
| **Tokyo Electron (TEL)** | **Tactras Vigus** | Conductor etch | N5, N3, N2 | Advanced logic conductor etch platform |
| **Tokyo Electron (TEL)** | **Certas** | Dielectric etch | N5, N3, N2 | Dielectric etch for advanced logic |
| **Applied Materials** | **Centura** / **Sym3** | Conductor & dielectric etch | N7, N5, N3, all nodes | Broad etch portfolio across all node generations |
| **Applied Materials** | **Centura Sculpta** | Pattern shaping (etch-based) | N3, N2 (in evaluation) | Novel EUV complement; reduces EUV multipatterning by up to 50% |

### Etch Market Share at TSMC (Estimated)

| Supplier | Conductor Etch Share | Dielectric Etch Share |
|----------|---------------------|----------------------|
| Lam Research | ~50-55% | ~40-45% |
| TEL | ~25-30% | ~25-30% |
| Applied Materials | ~15-20% | ~25-30% |

---

## 4. Deposition Equipment by Node

| Supplier | Product Family | Process | Nodes Qualified | Notes |
|----------|---------------|---------|-----------------|-------|
| **Applied Materials** | **Endura** | PVD (barrier, seed, metal gate) | All nodes (N28 through N2, A16) | Dominant PVD platform; hosts high-k metal gate, Cu barrier seed, selective W |
| **Applied Materials** | **Endura Ventura** | Advanced PVD | N5, N3, N2 | Next-gen PVD for advanced interconnects |
| **Applied Materials** | **Producer** | CVD (oxide, nitride, low-k) | All nodes | Twin-chamber CVD workhorse |
| **Applied Materials** | **Centura** | Epitaxy, CVD, thermal CVD | All nodes | Multi-process platform |
| **Lam Research** | **ALTUS** | ALD (W-ALD, conformal ALD) | N7, N5, N3, N2 | Leading tungsten ALD for contacts |
| **Lam Research** | **Striker** | ALD | N5, N3, N2 | Advanced ALD platform |
| **Lam Research** | **Vector** | PECVD (oxide, SiN, low-k) | All nodes | Starcaster chamber for advanced PECVD |
| **Lam Research** | **Sabre** | Electroplating (Cu, Co) | All nodes | Copper electroplating for damascene interconnects |
| **ASM International** | **Synergis** / **Eagle XP** | Single-wafer ALD, PECVD | N5, N3, N2 (GAA critical) | Key ALD supplier for high-k dielectrics, work function metals in GAA |
| **ASM International** | **Intrepid** | Epitaxy (Si Epi) | N5, N3, N2 | Critical for GAA nanosheet Si/SiGe superlattice epitaxy |
| **Kokusai Electric** | **Vertus** / batch ALD | Batch ALD, batch CVD, diffusion | All nodes | ~70% batch ALD share; furnaces for oxidation, nitride |
| **TEL** | **Triase+** / **TELINDY Plus** | CVD, ALD, batch thermal | All nodes | CVD/ALD for logic and memory; batch furnaces |
| **ULVAC** | **ENTRON-EX** | PVD sputtering | N7, N5, N3 (confirmed 2025 TSMC award) | Sputtering for metal layers |

### GAA-Specific Deposition (N2, A16)

| Process Step | Key Suppliers | Why It Matters |
|-------------|--------------|----------------|
| Si/SiGe superlattice epitaxy | ASM International (Intrepid), Applied Materials (Centura Epi) | Nanosheet channel formation |
| High-k gate dielectric ALD | ASM International, TEL, Applied Materials | Gate-all-around dielectric wrapping |
| Work function metal ALD | ASM International, Applied Materials, TEL | Threshold voltage tuning for GAA |
| Tungsten/Cobalt/Ruthenium fill | Lam Research (ALTUS), Applied Materials (Endura) | Contact and via metallization |

---

## 5. CMP Equipment by Node

| Supplier | Product | Nodes | Notes |
|----------|---------|-------|-------|
| **Applied Materials** | **Reflexion LK Prime** | All advanced nodes (N7 through N2) | Market leader ~60% CMP equipment share |
| **Ebara** | **FREX300S2 / FREX300X3SC** | All 300mm nodes | #2 globally (~27% share); 2025 TSMC award winner |
| **KCTECH** | **VENTUS** | Emerging (primarily memory) | Korean CMP newcomer; Samsung-focused but expanding |

---

## 6. Process Control / Metrology / Inspection by Node

| Supplier | Product Family | Function | Nodes Qualified | Notes |
|----------|---------------|----------|-----------------|-------|
| **KLA** | 3935 / 3920 EP | Broadband plasma defect inspection | <=5nm logic, <=N3 | Leading-edge wafer inspection |
| **KLA** | 2965 / 2950 EP | Broadband plasma defect inspection | <=5nm logic | Discovery of yield-critical EUV defects |
| **KLA** | eSL10 | E-beam inspection | N5, N3, N2 | 1-3nm sensitivity for nanoscale defects |
| **KLA** | eDR7380 | E-beam defect review | All EUV nodes | Ultra-high-resolution SEM for defect classification |
| **KLA** | Archer 750 | Overlay metrology | All EUV nodes | Critical for EUV layer alignment |
| **KLA** | SpectraShape / SpectraFilm | OCD / Film metrology | All nodes | CD and film thickness measurement |
| **Hitachi High-Tech** | CG7300 / CG6300 | CD-SEM | All EUV nodes (N7+ through N2) | ~70% global CD-SEM share; atomic-level measurement for EUV |
| **Lasertec** | ACTIS A150 / EUV mask inspection | EUV actinic mask inspection | N5, N3, N2, A16 | Near-monopoly in EUV mask blank/patterned mask inspection |
| **Onto Innovation** | Dragonfly / Atlas | Optical inspection, overlay | Advanced packaging + N7-N3 | Higher share in TSMC advanced packaging than Camtek |
| **Camtek** | Eagle / Hawk | Wafer inspection (bumps, RDL) | Advanced packaging (CoWoS) | Growing rapidly with CoWoS expansion |
| **Nova Ltd** | Nova WMC / Metrion / ELIPSON | OCD, thin film, materials metrology | N3, N2 (GAA) | Selected for advanced logic and GAA processes |
| **Bruker** | Dimension / ContourX | AFM, X-ray metrology | All advanced nodes | 75% of top 25 semi manufacturers use Bruker |
| **NuFlare Technology** | MBM-2000 | Multi-beam mask writer | All EUV nodes | Essential for writing EUV masks; 2024 TSMC award |
| **IMS Nanofabrication** | Multi-beam mask writer | Multi-beam mask writing | All EUV nodes | TSMC owns 10% stake; industry leader |

---

## 7. Wet Clean / Thermal / Ion Implant by Node

| Category | Supplier | Product | Nodes | Notes |
|----------|----------|---------|-------|-------|
| **Wet Clean** | SCREEN Holdings | FC-3100 / SU-3200 | All 300mm nodes | ~40% wet clean share; TSMC uses Screen for primary wet clean |
| **Wet Clean** | TEL | CELLESTA+ | All 300mm nodes | Single-wafer clean track |
| **Wet Clean** | Lam Research | SP series | All 300mm nodes | ~16% wet clean share |
| **Wet Clean** | Scientech Corp | WS batch wet stations, Pyxis | Advanced packaging, CoWoS | Taiwan local; 2024 TSMC award winner |
| **Thermal** | Kokusai Electric | Vertus batch furnace | All nodes | Oxidation, diffusion, batch ALD |
| **Thermal** | TEL | TELINDY Plus | All nodes | Batch thermal processing |
| **Thermal** | Mattson Technology | Millisecond anneal, RTP, dry strip | N7, N5, N3 | Top 3 globally in RTP/dry strip |
| **Ion Implant** | Applied Materials | VIISta / Varian | All nodes | Market leader in medium-current implant |
| **Ion Implant** | Axcelis Technologies | Purion H / H6 | All advanced logic nodes | #2 in implant; selected by Intel, TSMC, Samsung |

---

## 8. Materials Suppliers by Node

### 8A. Photoresist by Lithography Type

| Resist Type | Nodes Used | Suppliers | Notes |
|-------------|-----------|-----------|-------|
| **EUV CAR (chemically amplified)** | N7+, N6, N5, N4, N3 | JSR (~27%), TOK, Shin-Etsu, Fujifilm | Japanese firms control >70% of EUV resists |
| **EUV MOR (metal-oxide resist)** | N3 (some layers), N2, A16 | Inpria/JSR (tin-oxide MOR), Lam Research (dry resist development) | Higher EUV sensitivity; emerging for <=3nm |
| **ArF immersion (193i)** | N7, N7+, N5 (non-EUV layers), N3 (non-EUV), all nodes | TOK, JSR, Shin-Etsu, Fujifilm, Qnity (ex-DuPont), Merck | Still used for majority of layers even at advanced nodes |
| **KrF (248nm)** | 28nm, 16nm, mature; also SAQP helper at advanced nodes | TOK, JSR, Shin-Etsu, Fujifilm | Mature resist, large volume |
| **i-line (365nm)** | Mature (65nm+), packaging | TOK, JSR, Shin-Etsu | Oldest resist type still in production |

### 8B. CMP Consumables by Node Tier

| Material | Leading-Edge (N5, N3, N2) | All Nodes | Notes |
|----------|--------------------------|-----------|-------|
| **CMP Slurries** | Entegris (ex-CMC), Fujimi, Resonac, Fujifilm | Same + DuPont/Qnity | Tighter defectivity budgets at leading edge |
| **CMP Pads** | Entegris (NexPlanar), Qnity (ex-DuPont) | Same | Sub-angstrom surface finish required for EUV |
| **CMP Post-Clean** | Entegris, Fujifilm | Same | Critical for removing residual slurry/particles |

### 8C. Specialty Gases by Process Criticality

| Gas / Chemical | Supplier | Node Relevance | Notes |
|----------------|----------|---------------|-------|
| NF3 (chamber clean) | Linde, Air Products, Resonac | All nodes; critical for EUV-era ALD chambers | Preferred over C2F6/SF6 for lower GWP |
| WF6 (tungsten CVD) | Linde, Air Products | All nodes | Tungsten fill for contacts/vias |
| SiH4 (silane, CVD/PECVD) | Air Products, Linde, REC Silicon | All nodes | Silicon-containing films |
| C4F8, C4F6 (etch gases) | Resonac, Air Liquide, Linde | All nodes; more complex mixtures at <=5nm | Fluorocarbon etch gases for dielectric etch |
| NH3, N2O (deposition) | Linde, Air Liquide, Nippon Sanso | All nodes | Nitride/oxide deposition |
| Bulk N2/O2/Ar | Linde ($600M on-site at TSMC Arizona), Air Liquide (EUR 200M Taiwan), Air Products | All nodes | On-site gas plants at major fabs |

### 8D. Silicon Wafers

| Supplier | Share | Node Qualification | Notes |
|----------|-------|-------------------|-------|
| **Shin-Etsu Handotai** | ~30% global | All nodes (N2 through mature) | #1 globally; Taiwan EUV photoresist plant |
| **SUMCO** | ~25% global | All nodes | 2024 TSMC award winner |
| **GlobalWafers** | ~17% global | All nodes | Taiwan-based; new 300mm plant in Texas for TSMC Arizona |
| **Siltronic** | ~13% global | All nodes | German supplier; expanding 300mm capacity |
| **SK Siltron** | ~10% global | All nodes | Korean supplier |

### 8E. Photomask Blanks & Masks

| Type | Supplier | Nodes | Share |
|------|----------|-------|-------|
| **EUV mask blanks** | Hoya | N7+, N5, N3, N2, A16 | ~75% by volume |
| **EUV mask blanks** | AGC Inc. | N7+, N5, N3, N2, A16 | ~25% (but ~59% by revenue) |
| **EUV mask blank substrate glass** | Corning | N7+, N5, N3, N2, A16 | Sole supplier of ULE glass to Hoya/AGC |
| **EUV photomask fabrication** | TSMC (in-house), Photronics/DNP (PDMC JV), Toppan/Tekscend, DNP | N7+, N5, N3, N2, A16 | Only ~4 companies can make EUV masks |
| **DUV photomask blanks** | Hoya, AGC, Toppan | N7, N6, all nodes | Broader supplier base than EUV |
| **EUV pellicles** | Mitsui Chemicals, S&S Tech, TSMC (Fab 3 in-house) | N5, N3, N2, A16 | Mitsui dominant; TSMC bringing in-house |

### 8F. Sputtering Targets & Deposition Materials

| Material | Supplier | Nodes | Notes |
|----------|----------|-------|-------|
| Cu/Ta/TaN targets | JX Advanced Metals (~60% share), Materion, Tosoh SMD | All nodes | Interconnect metallization |
| W targets | JX Advanced Metals, Materion | All nodes | Contact fill |
| Co/Ru targets | JX Advanced Metals, Materion, Heraeus | N5, N3, N2 | Alternative metals for <=5nm interconnects |
| ALD/CVD precursors | Merck, Entegris, PentaPro Materials | N3, N2, A16 (most advanced) | High-k, work function metals, low-k precursors |

---

## 9. CoWoS Advanced Packaging Equipment

### 9A. CoWoS Process Flow & Equipment Mapping

| Process Step | Equipment Type | Primary Supplier(s) | Secondary Supplier(s) |
|-------------|---------------|---------------------|----------------------|
| **Si interposer wafer fab** | Standard front-end (litho, etch, dep) | ASML (DUV), Lam, AMAT, TEL | Canon (i-line/KrF for packaging litho) |
| **TSV etch** | Deep Si etch (Bosch process) | Lam Research, SPTS (KLA subsidiary) | Applied Materials |
| **TSV fill (Cu plating)** | Electroplating | Lam Research (Sabre) | Applied Materials |
| **Interposer RDL litho** | DUV / i-line lithography | Canon (primary for packaging), ASML | Veeco (advanced packaging litho) |
| **Interposer RDL deposition** | PVD / plating | Applied Materials, Lam Research | ULVAC |
| **Wafer thinning/grinding** | Backgrinding | Disco (dominant) | Okamoto |
| **Temporary bonding** | Temp bonder/debonder | SUSS MicroTec (primary) | EVG (EV Group) |
| **Debonding & cleaning** | Debonder, wet clean | Tazmo (debonder), Scientech (cleaning) | SUSS MicroTec |
| **Chip-on-Wafer (CoW) bonding** | Flip-chip / TCB bonder | Shibaura Mechatronics (FC bonder, primary) | ASMPT (TCB) |
| **Wafer-on-Substrate (WoS) bonding** | Die bonder / TCB | ASMPT (primary) | Shibaura, K&S |
| **Underfill dispensing** | Capillary/molded underfill | All Ring Tech (~100% share in WoS underfill) | Nordson (ASYMTEK) |
| **Dicing** | Blade / laser dicing | Disco | ASMPT |
| **Inspection (interposer)** | Optical / e-beam inspection | Onto Innovation (higher TSMC share), Camtek | KLA |
| **RDL metrology** | Overlay, CD, film | Chroma ATE (TSMC-qualified RDL metrology) | KLA, Onto Innovation |
| **AOI (final)** | Automated optical inspection | All Ring Tech, Camtek | Onto Innovation |
| **Heat sink attach** | TIM dispense, lid attach | All Ring Tech | Henkel (TIM materials) |
| **Wet cleaning** | Batch/single-wafer clean | Scientech, Grand Process Technology (GPTC) | SCREEN |
| **Testing** | Probe/final test | Advantest, Chroma ATE | Teradyne |
| **AMHS** | Wafer/panel transport | Murata Machinery | Daifuku |

### 9B. CoWoS-S vs CoWoS-L Equipment Differences

| Aspect | CoWoS-S | CoWoS-L |
|--------|---------|---------|
| **Interposer type** | Full silicon interposer | Organic RDL + embedded silicon bridges (LSI) |
| **Interposer litho** | Standard DUV (Canon/ASML) | Requires organic RDL formation equipment |
| **Bridge chip bonding** | N/A | Additional pick-and-place for LSI chips |
| **Scalability** | Limited by reticle size | Up to 6x reticle limit |
| **Primary equipment beneficiaries** | Disco (dicing), Shibaura (CoW), ASMPT (WoS) | Same + additional RDL processing (TEL, Lam) |

### 9C. Hybrid Bonding Equipment (SoIC / Future CoWoS)

| Supplier | Role | Status |
|----------|------|--------|
| **BESI** | Market leader in hybrid bonder | Primary tool for TSMC SoIC wafer-to-wafer |
| **Applied Materials** | Die-to-wafer hybrid bonding (in conjunction with BESI) | Qualified for D2W |
| **TEL** | Wafer-to-wafer bonding | Alternative W2W bonding tool |
| **ASMPT** | 2nd-gen hybrid bonder shipping to HBM customers Q3 2025 | Entering hybrid bonding |
| **EVG (EV Group)** | Wafer bonding, alignment | Established bonding equipment maker |

---

## 10. A16 Backside Power Delivery Suppliers

A16 introduces TSMC's "Super Power Rail" (SPR) backside power delivery network (BSPDN). This requires entirely new process steps beyond standard front-end logic fabrication.

### BSPDN-Specific Equipment & Materials

| Process Step | Equipment/Material | Supplier(s) | Notes |
|-------------|-------------------|-------------|-------|
| **Wafer-to-carrier bonding** | Temporary bonding | SUSS MicroTec, EVG, TEL | Bond logic wafer face-down to carrier |
| **Wafer thinning (backgrind + CMP)** | Backgrinding + CMP polish | Disco (grinding), Applied Materials / Ebara (CMP) | Thin to ~500nm uniformity; critical step |
| **Nano-TSV (n-TSV) etch** | Deep Si etch | Lam Research, TEL | Etch through-silicon vias from backside |
| **Backside metallization (PVD)** | PVD barrier + seed | Applied Materials (Endura) | Barrier/seed for backside Cu or Ru power rails |
| **Backside Cu plating** | Electroplating | Lam Research (Sabre) | Copper fill for power delivery |
| **Backside CMP** | CMP | Applied Materials, Ebara | Planarize backside metal |
| **Backside RDL/patterning** | Litho + etch | ASML (DUV), Lam/TEL/AMAT (etch), TEL (track) | Form power distribution network on backside |
| **Debonding** | Debonder | Tazmo, SUSS MicroTec | Remove carrier wafer |
| **ALD (backside dielectric)** | ALD | ASM International, Lam Research, TEL | Insulation layers on backside |
| **Metrology (backside)** | CD-SEM, inspection | Hitachi High-Tech, KLA | Ensure backside pattern fidelity |

### Key Equipment Beneficiaries of A16/BSPDN

| Supplier | Incremental Equipment Need | Est. Impact |
|----------|--------------------------|-------------|
| Applied Materials | Additional Endura PVD, CMP tools | High -- backside metallization is AMAT stronghold |
| Lam Research | Additional etch (n-TSV), electroplating (Sabre) | High -- new etch steps |
| Disco | More grinding capacity for wafer thinning | High -- precision thinning critical |
| SUSS MicroTec / EVG | Temporary bonding/debonding for carrier | High -- new process step |
| ASM International | ALD for backside dielectrics | Medium-High |
| TEL | Track, etch, bonding equipment | Medium-High |
| KLA / Hitachi High-Tech | Backside inspection/metrology | Medium |

---

## 11. Mature Node Equipment (16nm+)

| Node | Lithography | Key Distinction | Equipment Notes |
|------|------------|-----------------|-----------------|
| **16nm/12nm (N16FF+)** | DUV ArFi (ASML NXT series) + KrF | FinFET, no EUV | SAQP via KrF from ASML/Nikon/Canon achieves 64nm min pitch |
| **28nm (N28)** | DUV ArFi + KrF | Last planar (28nm HPC+) | Broad DUV equipment from ASML, Nikon, Canon |
| **40nm/45nm** | DUV ArF dry + KrF | Planar | DUV only; legacy equipment |
| **65nm+** | KrF + i-line | Mature | Canon/Nikon DUV; refurbished equipment common |

### Mature Node Specific Equipment

| Category | Suppliers | Notes |
|----------|----------|-------|
| **Lithography** | ASML (NXT DUV ArFi), Canon (KrF: FPA-6300, i-line: FPA-5500), Nikon (NSR-S620/S635 ArFi) | Canon & Nikon hold larger share at mature vs advanced |
| **Etch** | Lam, TEL, AMAT (same big 3) | Older-generation chambers; some refurbished |
| **Deposition** | AMAT, TEL, Lam, Kokusai Electric (batch furnaces) | Standard CVD/PVD; no ALD for most mature processes |
| **CMP** | AMAT, Ebara | Standard CMP; less stringent defect budgets |
| **Wet Clean** | SCREEN, TEL | Batch wet clean more common at mature nodes |
| **Ion Implant** | AMAT (Varian), Axcelis | Standard implant requirements |
| **Metrology** | KLA, Hitachi High-Tech | Optical inspection sufficient; less e-beam needed |

---

## 12. Structured JSON Data

Below is a machine-readable JSON representation of the supplier-to-node mapping suitable for programmatic use.

```json
{
  "metadata": {
    "last_updated": "2026-02-24",
    "source": "Public research compilation",
    "disclaimer": "TSMC does not publish official vendor qualification lists. This mapping is reconstructed from public evidence."
  },
  "process_nodes": {
    "A16": {
      "name": "A16 (1.6nm-class)",
      "transistor_type": "GAA Nanosheet + BSPDN",
      "volume_production": "2026-H2 planned",
      "euv_layers": "~20+ (estimated)",
      "lithography": {
        "euv_scanner": "ASML NXE:3800E",
        "duv_scanner": "ASML NXT:2000/2100",
        "track": "TEL CLEAN TRACK LITHIUS Pro DICE"
      },
      "etch": {
        "conductor": ["Lam Research Akara", "Lam Research Kiyo", "TEL Tactras Vigus", "Applied Materials Sym3"],
        "dielectric": ["Lam Research Flex", "TEL Certas", "Applied Materials Centura"],
        "pattern_shaping": ["Applied Materials Centura Sculpta (evaluation)"],
        "backside_tsv": ["Lam Research", "TEL"]
      },
      "deposition": {
        "pvd": ["Applied Materials Endura (frontside + backside)", "ULVAC ENTRON-EX"],
        "cvd": ["Applied Materials Producer", "Lam Research Vector", "TEL Triase+"],
        "ald": ["ASM International Synergis", "Lam Research ALTUS/Striker", "TEL", "Kokusai Electric Vertus"],
        "epitaxy": ["ASM International Intrepid", "Applied Materials Centura Epi"],
        "electroplating": ["Lam Research Sabre"]
      },
      "cmp": ["Applied Materials Reflexion LK Prime", "Ebara FREX300"],
      "wet_clean": ["SCREEN Holdings", "TEL CELLESTA+", "Lam Research"],
      "ion_implant": ["Applied Materials VIISta", "Axcelis Purion H6"],
      "thermal": ["Kokusai Electric Vertus", "TEL TELINDY Plus"],
      "metrology_inspection": {
        "defect_inspection": ["KLA 3935", "KLA eSL10"],
        "cd_sem": ["Hitachi High-Tech CG7300"],
        "overlay": ["KLA Archer 750"],
        "ocd_metrology": ["KLA SpectraShape", "Nova Metrion", "Nova ELIPSON"],
        "euv_mask_inspection": ["Lasertec ACTIS A150"],
        "mask_writing": ["NuFlare MBM-2000", "IMS Nanofabrication"]
      },
      "backside_power_delivery_specific": {
        "wafer_bonding": ["SUSS MicroTec", "EVG", "TEL"],
        "wafer_thinning": ["Disco"],
        "backside_metallization": ["Applied Materials Endura"],
        "backside_plating": ["Lam Research Sabre"],
        "debonding": ["Tazmo", "SUSS MicroTec"]
      },
      "materials": {
        "photoresist_euv": ["JSR", "TOK", "Shin-Etsu", "Fujifilm"],
        "photoresist_duv": ["TOK", "JSR", "Shin-Etsu", "Fujifilm", "Qnity", "Merck"],
        "euv_mask_blanks": ["Hoya (~75%)", "AGC (~25%)"],
        "euv_pellicles": ["Mitsui Chemicals", "S&S Tech", "TSMC (in-house)"],
        "cmp_slurry": ["Entegris", "Fujimi", "Resonac", "Fujifilm"],
        "cmp_pads": ["Entegris NexPlanar", "Qnity"],
        "sputtering_targets": ["JX Advanced Metals", "Materion", "Tosoh SMD"],
        "ald_precursors": ["Merck", "Entegris", "PentaPro Materials"],
        "specialty_gases": ["Linde", "Air Liquide", "Air Products", "Resonac"],
        "silicon_wafers": ["Shin-Etsu", "SUMCO", "GlobalWafers", "Siltronic"]
      }
    },
    "N2": {
      "name": "N2 (2nm-class)",
      "transistor_type": "GAA Nanosheet",
      "volume_production": "2025-Q4",
      "euv_layers": "~20+ (estimated)",
      "lithography": {
        "euv_scanner": "ASML NXE:3800E",
        "duv_scanner": "ASML NXT:2000/2100",
        "track": "TEL CLEAN TRACK LITHIUS Pro DICE"
      },
      "etch": {
        "conductor": ["Lam Research Akara", "Lam Research Kiyo", "TEL Tactras Vigus", "Applied Materials Sym3"],
        "dielectric": ["Lam Research Flex", "TEL Certas", "Applied Materials Centura"]
      },
      "deposition": {
        "pvd": ["Applied Materials Endura/Endura Ventura", "ULVAC ENTRON-EX"],
        "cvd": ["Applied Materials Producer", "Lam Research Vector", "TEL"],
        "ald": ["ASM International Synergis", "Lam Research ALTUS/Striker", "TEL", "Kokusai Electric"],
        "epitaxy": ["ASM International Intrepid", "Applied Materials Centura Epi"],
        "electroplating": ["Lam Research Sabre"]
      },
      "cmp": ["Applied Materials Reflexion LK Prime", "Ebara FREX300"],
      "wet_clean": ["SCREEN Holdings", "TEL CELLESTA+", "Lam Research"],
      "ion_implant": ["Applied Materials VIISta", "Axcelis Purion H/H6"],
      "thermal": ["Kokusai Electric", "TEL TELINDY Plus", "Mattson Technology"],
      "metrology_inspection": {
        "defect_inspection": ["KLA 3935/3920 EP", "KLA eSL10"],
        "cd_sem": ["Hitachi High-Tech CG7300/CG6300"],
        "overlay": ["KLA Archer 750"],
        "ocd_metrology": ["KLA SpectraShape", "Nova Metrion"],
        "euv_mask_inspection": ["Lasertec ACTIS A150"]
      },
      "materials": {
        "photoresist_euv": ["JSR", "TOK", "Shin-Etsu", "Fujifilm"],
        "euv_mask_blanks": ["Hoya", "AGC"],
        "euv_pellicles": ["Mitsui Chemicals", "S&S Tech", "TSMC (in-house)"],
        "cmp_slurry": ["Entegris", "Fujimi", "Resonac"],
        "sputtering_targets": ["JX Advanced Metals", "Materion"],
        "specialty_gases": ["Linde", "Air Liquide", "Air Products"],
        "silicon_wafers": ["Shin-Etsu", "SUMCO", "GlobalWafers", "Siltronic"]
      }
    },
    "N3": {
      "name": "N3 (3nm-class: N3B, N3E, N3P)",
      "transistor_type": "FinFET",
      "volume_production": "2022-Q4 (N3B), 2023 (N3E), 2024-Q4 (N3P)",
      "euv_layers": "~25 (N3B), ~19-21 (N3E/N3P)",
      "lithography": {
        "euv_scanner": "ASML NXE:3600D",
        "duv_scanner": "ASML NXT:1980Ci / NXT:2000",
        "track": "TEL CLEAN TRACK LITHIUS Pro Z/V"
      },
      "etch": {
        "conductor": ["Lam Research Kiyo", "TEL Tactras Vigus", "Applied Materials"],
        "dielectric": ["Lam Research Flex", "TEL Certas", "Applied Materials Centura"]
      },
      "deposition": {
        "pvd": ["Applied Materials Endura", "ULVAC ENTRON-EX"],
        "cvd": ["Applied Materials Producer", "Lam Research Vector", "TEL"],
        "ald": ["ASM International", "Lam Research ALTUS", "TEL", "Kokusai Electric"],
        "epitaxy": ["ASM International", "Applied Materials"],
        "electroplating": ["Lam Research Sabre"]
      },
      "cmp": ["Applied Materials Reflexion LK Prime", "Ebara FREX300"],
      "wet_clean": ["SCREEN Holdings", "TEL CELLESTA+", "Lam Research"],
      "ion_implant": ["Applied Materials VIISta", "Axcelis Purion H"],
      "thermal": ["Kokusai Electric", "TEL", "Mattson Technology"],
      "metrology_inspection": {
        "defect_inspection": ["KLA 3935/3920 EP", "KLA 2965/2950 EP"],
        "cd_sem": ["Hitachi High-Tech CG6300"],
        "overlay": ["KLA Archer 750"],
        "euv_mask_inspection": ["Lasertec"]
      },
      "materials": {
        "photoresist_euv": ["JSR", "TOK", "Shin-Etsu", "Fujifilm"],
        "euv_mask_blanks": ["Hoya", "AGC"],
        "euv_pellicles": ["Mitsui Chemicals", "S&S Tech"],
        "cmp_slurry": ["Entegris", "Fujimi", "Resonac"],
        "sputtering_targets": ["JX Advanced Metals", "Materion"],
        "specialty_gases": ["Linde", "Air Liquide", "Air Products"],
        "silicon_wafers": ["Shin-Etsu", "SUMCO", "GlobalWafers", "Siltronic"]
      }
    },
    "N5": {
      "name": "N5 (5nm-class: N5, N4, N4P)",
      "transistor_type": "FinFET",
      "volume_production": "2020-Q2 (N5), 2022 (N4)",
      "euv_layers": "~11-14",
      "lithography": {
        "euv_scanner": "ASML NXE:3400C / NXE:3600D",
        "duv_scanner": "ASML NXT:1980Ci / NXT:2000",
        "track": "TEL CLEAN TRACK LITHIUS Pro"
      },
      "etch": {
        "conductor": ["Lam Research Kiyo", "TEL", "Applied Materials"],
        "dielectric": ["Lam Research Flex", "TEL", "Applied Materials"]
      },
      "deposition": {
        "pvd": ["Applied Materials Endura"],
        "cvd": ["Applied Materials Producer", "Lam Research Vector", "TEL"],
        "ald": ["ASM International", "Lam Research ALTUS", "TEL", "Kokusai Electric"],
        "epitaxy": ["ASM International", "Applied Materials"],
        "electroplating": ["Lam Research Sabre"]
      },
      "cmp": ["Applied Materials Reflexion LK Prime", "Ebara FREX300"],
      "wet_clean": ["SCREEN Holdings", "TEL CELLESTA+", "Lam Research"],
      "ion_implant": ["Applied Materials VIISta", "Axcelis Purion"],
      "metrology_inspection": {
        "defect_inspection": ["KLA 2965/2950 EP", "KLA eSL10"],
        "cd_sem": ["Hitachi High-Tech CG6300"],
        "overlay": ["KLA Archer"],
        "euv_mask_inspection": ["Lasertec"]
      },
      "materials": {
        "photoresist_euv": ["JSR", "TOK", "Shin-Etsu", "Fujifilm"],
        "photoresist_duv": ["TOK", "JSR", "Shin-Etsu", "Fujifilm", "DuPont/Qnity"],
        "euv_mask_blanks": ["Hoya", "AGC"],
        "cmp_slurry": ["Entegris", "Fujimi", "Resonac"],
        "silicon_wafers": ["Shin-Etsu", "SUMCO", "GlobalWafers", "Siltronic"]
      }
    },
    "N7": {
      "name": "N7 (7nm-class: N7, N7P -- DUV only)",
      "transistor_type": "FinFET",
      "volume_production": "2018 (N7), 2019 (N7P)",
      "euv_layers": "0 (DUV only; N7+ has ~4 EUV layers)",
      "lithography": {
        "euv_scanner": "None (DUV-only for N7/N7P); ASML NXE:3400B/C for N7+",
        "duv_scanner": "ASML NXT:1980Ci (ArF immersion, multipatterning SAQP/SADP)",
        "track": "TEL CLEAN TRACK LITHIUS"
      },
      "etch": {
        "conductor": ["Lam Research Kiyo", "TEL", "Applied Materials"],
        "dielectric": ["Lam Research Flex", "TEL", "Applied Materials"]
      },
      "deposition": {
        "pvd": ["Applied Materials Endura"],
        "cvd": ["Applied Materials Producer", "Lam Research", "TEL"],
        "ald": ["ASM International", "Lam Research", "Kokusai Electric"],
        "epitaxy": ["ASM International", "Applied Materials"],
        "electroplating": ["Lam Research Sabre"]
      },
      "cmp": ["Applied Materials", "Ebara"],
      "wet_clean": ["SCREEN Holdings", "TEL", "Lam Research"],
      "ion_implant": ["Applied Materials VIISta", "Axcelis Purion"],
      "metrology_inspection": {
        "defect_inspection": ["KLA broadband plasma systems"],
        "cd_sem": ["Hitachi High-Tech"],
        "overlay": ["KLA Archer"]
      },
      "materials": {
        "photoresist_duv": ["TOK", "JSR", "Shin-Etsu", "Fujifilm"],
        "duv_mask_blanks": ["Hoya", "AGC"],
        "cmp_slurry": ["Entegris", "Fujimi"],
        "silicon_wafers": ["Shin-Etsu", "SUMCO", "GlobalWafers", "Siltronic"]
      }
    },
    "N16": {
      "name": "N16 (16nm/12nm FinFET)",
      "transistor_type": "FinFET",
      "volume_production": "2015",
      "euv_layers": "0",
      "lithography": {
        "euv_scanner": "None",
        "duv_scanner": "ASML NXT (ArF immersion), Canon KrF, Nikon ArFi",
        "track": "TEL CLEAN TRACK"
      },
      "etch": ["Lam Research", "TEL", "Applied Materials"],
      "deposition": ["Applied Materials", "Lam Research", "TEL", "Kokusai Electric"],
      "cmp": ["Applied Materials", "Ebara"],
      "wet_clean": ["SCREEN", "TEL"],
      "ion_implant": ["Applied Materials", "Axcelis"],
      "metrology": ["KLA", "Hitachi High-Tech"],
      "materials": {
        "photoresist_duv": ["TOK", "JSR", "Shin-Etsu"],
        "silicon_wafers": ["Shin-Etsu", "SUMCO", "GlobalWafers", "Siltronic"]
      }
    },
    "N28": {
      "name": "N28 (28nm planar/HKMG)",
      "transistor_type": "Planar (HKMG)",
      "volume_production": "2011",
      "euv_layers": "0",
      "lithography": {
        "duv_scanner": "ASML TWINSCAN NXT (ArFi), Nikon (ArFi), Canon (KrF/i-line)"
      },
      "etch": ["Lam Research", "TEL", "Applied Materials"],
      "deposition": ["Applied Materials", "TEL", "Kokusai Electric"],
      "cmp": ["Applied Materials", "Ebara"],
      "wet_clean": ["SCREEN", "TEL"],
      "ion_implant": ["Applied Materials", "Axcelis"],
      "metrology": ["KLA", "Hitachi High-Tech"],
      "notes": "Canon and Nikon hold larger litho share at this node vs advanced. DUV immersion ArFi multipatterning with KrF assist."
    },
    "mature_65nm_plus": {
      "name": "Mature (40nm, 65nm, 90nm, 150nm+)",
      "transistor_type": "Planar",
      "euv_layers": "0",
      "lithography": {
        "duv_scanner": "Canon (i-line FPA-5500, KrF FPA-6300), Nikon (KrF/i-line), ASML (KrF)"
      },
      "etch": ["Lam Research", "TEL", "Applied Materials"],
      "deposition": ["Applied Materials", "TEL", "Kokusai Electric"],
      "notes": "Refurbished equipment common. Canon/Nikon have larger relative share. Lower-cost tools adequate."
    }
  },
  "advanced_packaging": {
    "CoWoS_S": {
      "name": "CoWoS-S (Chip-on-Wafer-on-Substrate, Silicon Interposer)",
      "capacity_wpm": {
        "end_2024": 60000,
        "end_2025": "75000-80000",
        "end_2026_target": "120000-130000"
      },
      "equipment": {
        "interposer_litho": ["Canon (i-line/KrF)", "ASML (DUV)"],
        "tsv_etch": ["Lam Research", "SPTS (KLA)"],
        "tsv_fill": ["Lam Research Sabre"],
        "wafer_thinning": ["Disco"],
        "temporary_bonding": ["SUSS MicroTec"],
        "debonding": ["Tazmo", "SUSS MicroTec"],
        "cow_bonding": ["Shibaura Mechatronics (FC bonder)"],
        "wos_bonding": ["ASMPT"],
        "underfill": ["All Ring Tech (~100% for WoS)"],
        "dicing": ["Disco"],
        "wet_cleaning": ["Scientech", "Grand Process Technology"],
        "inspection_aoi": ["Onto Innovation", "Camtek", "All Ring Tech"],
        "rdl_metrology": ["Chroma ATE"],
        "heat_sink": ["All Ring Tech"],
        "test": ["Advantest", "Chroma ATE"]
      },
      "materials": {
        "abf_substrate": ["Unimicron (#1)", "Ibiden (#2)", "Nan Ya PCB (#3)", "Shinko", "AT&S", "Kinsus"],
        "underfill_material": ["NAMICS (incumbent)", "Eternal Materials (emerging)", "Henkel"],
        "bt_core_substrate": ["Unimicron", "Ibiden"],
        "solder_bumps": ["Resonac"],
        "dielectric_material": ["Asahi Kasei (Pimel)"]
      }
    },
    "CoWoS_L": {
      "name": "CoWoS-L (Local Silicon Interconnect on organic RDL)",
      "equipment_differences_from_S": {
        "organic_rdl_processing": ["TEL", "Lam Research", "Applied Materials"],
        "lsi_chip_placement": ["ASMPT", "Shibaura"],
        "larger_panel_handling": "Requires upgraded AMHS and handling"
      }
    },
    "SoIC": {
      "name": "SoIC (System on Integrated Chips -- 3D stacking)",
      "key_equipment": {
        "hybrid_bonding": ["BESI (market leader)", "ASMPT (2nd gen shipping 2025)"],
        "die_to_wafer": ["Applied Materials + BESI"],
        "wafer_to_wafer": ["TEL", "EVG"],
        "thinning": ["Disco"],
        "inspection": ["KLA", "Onto Innovation"]
      }
    },
    "CoPoS": {
      "name": "CoPoS (Chip-on-Panel-on-Substrate -- next-gen panel-level)",
      "timeline": "Equipment validation Q3 2026; pilot 2027; mass production end-2028",
      "international_equipment": ["Lam Research", "TEL", "KLA", "Applied Materials", "Canon", "Disco", "SCREEN", "Veeco", "Heller", "Pfeiffer"],
      "taiwanese_equipment": ["Scientech", "Grand Process Technology", "Gallant Micro Machining", "Chroma ATE", "C Sun", "All Ring Tech", "Gudeng"]
    }
  },
  "key_node_transitions": {
    "N7_to_N5": {
      "major_change": "Introduction of EUV (0 to 11-14 layers)",
      "new_equipment_required": ["ASML NXE:3400C EUV scanner", "TEL LITHIUS Pro EUV track (100% sole-source)", "Lasertec EUV mask inspection", "KLA advanced defect inspection for EUV"],
      "new_materials_required": ["EUV photoresist (JSR, TOK, Shin-Etsu)", "EUV mask blanks (Hoya, AGC)", "EUV pellicles (Mitsui Chemicals)"]
    },
    "N5_to_N3": {
      "major_change": "EUV layers roughly doubled (14 to 19-25)",
      "new_equipment_required": ["Additional ASML NXE:3600D scanners (40+ per GigaFab)", "More TEL EUV tracks", "Additional KLA/Hitachi metrology capacity"],
      "new_materials_required": ["Higher EUV resist consumption", "More EUV mask blanks", "Tighter CMP slurry specifications"]
    },
    "N3_to_N2": {
      "major_change": "FinFET to GAA nanosheet transistor architecture",
      "new_equipment_required": [
        "ASML NXE:3800E (next-gen Low-NA EUV, 195-220 wph)",
        "Lam Research Akara conductor etch (GAA-optimized)",
        "ASM International Intrepid epitaxy (Si/SiGe superlattice for nanosheets)",
        "ASM International Synergis ALD (GAA high-k/work function metal wrapping)",
        "Enhanced KLA/Hitachi metrology for GAA structures",
        "Nova Metrion/ELIPSON for GAA materials metrology"
      ],
      "new_materials_required": ["Advanced ALD precursors for GAA", "Potentially MOR (metal-oxide resist) for some EUV layers"]
    },
    "N2_to_A16": {
      "major_change": "Addition of backside power delivery network (BSPDN/Super Power Rail)",
      "new_equipment_required": [
        "SUSS MicroTec / EVG temporary bonding",
        "Disco precision backgrinding/thinning",
        "Lam Research backside TSV etch",
        "Applied Materials Endura backside PVD metallization",
        "Lam Research Sabre backside Cu plating",
        "Applied Materials / Ebara backside CMP",
        "Tazmo / SUSS debonding",
        "Additional etch/deposition/metrology for backside RDL"
      ],
      "estimated_equipment_increase": "~15-20% more WFE per wafer vs N2 due to backside processing"
    }
  }
}
```

---

## Key Takeaways

### Equipment Monopolies / Near-Monopolies by Node

| Chokepoint | Supplier | Share | Affected Nodes |
|-----------|----------|-------|---------------|
| EUV lithography scanners | ASML | 100% | N7+, N6, N5, N4, N3, N2, A16 |
| EUV coater/developer track | TEL | 100% | N7+, N6, N5, N4, N3, N2, A16 |
| EUV mask blank inspection | Lasertec | ~100% | N7+, N6, N5, N4, N3, N2, A16 |
| EUV mask blanks | Hoya + AGC | ~93% combined | N7+, N6, N5, N4, N3, N2, A16 |
| EUV optics (inside ASML) | Carl Zeiss SMT | 100% | All EUV nodes |
| EUV laser source (inside ASML) | TRUMPF | 100% | All EUV nodes |
| CD-SEM | Hitachi High-Tech | ~70% | All nodes |
| Batch ALD furnaces | Kokusai Electric | ~70% | All nodes |
| Multi-beam mask writing | NuFlare + IMS Nano | ~100% combined | All EUV nodes |
| CMP equipment | Applied Materials | ~60% | All nodes |
| Wet clean equipment | SCREEN + TEL | ~72% combined | All nodes |

### Node-Specific Equipment Insertions (When Each Supplier Becomes Critical)

| Node | New Equipment Insertions |
|------|------------------------|
| **N7** (2018) | Baseline FinFET: ASML DUV ArFi, Lam Kiyo/Flex, AMAT Endura/Producer, TEL, SCREEN, KLA, Hitachi HT |
| **N7+/N5** (2019-2020) | + ASML NXE EUV scanners, + TEL LITHIUS Pro EUV track, + Lasertec EUV mask inspection, + EUV photoresist (JSR/TOK/Shin-Etsu), + Hoya/AGC EUV blanks |
| **N3** (2022) | + ASML NXE:3600D (more of them), + Applied Centura Sculpta (evaluation), + tighter metrology |
| **N2** (2025) | + ASML NXE:3800E, + Lam Akara (GAA etch), + ASM Intrepid (nanosheet epi), + ASM Synergis (GAA ALD), + Nova ELIPSON/Metrion |
| **A16** (2026) | + All backside power delivery tools: SUSS/EVG bonding, Disco thinning, AMAT backside PVD, Lam backside etch/plating, Tazmo debonding |
| **A14** (2028+) | + ASML EXE:5000/5200B High-NA EUV (first production use at TSMC) |

---

*Sources: TSMC Annual Reports (2023-2024), TSMC supplier award press releases (2022-2025), ASML product specifications, Applied Materials product pages, Lam Research Akara announcement (Feb 2025), TEL product catalog, KLA product catalog, Hitachi High-Tech product pages, SemiAnalysis, WikiChip, TrendForce, DigiTimes, Tom's Hardware, AnandTech, SemiEngineering, CommonWealth Magazine, and various company earnings calls and investor presentations.*

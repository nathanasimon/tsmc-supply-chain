# TSMC Supply Chain Visualization

Interactive map-based visualization of TSMC's global fab network, supplier ecosystem, and supply chain dependencies.

**[Live Demo](https://nathanasimon.github.io/tsmc-supply-chain/)**

![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue) ![MapLibre](https://img.shields.io/badge/MapLibre_GL-5.19-green)

## Features

- **Global Fab Network** — 11 fabs across Taiwan, US, Japan, China, and Germany with capacity, technology nodes, and status
- **Supplier Ecosystem** — 55+ suppliers across 8 categories (lithography, etch, deposition, metrology, materials, and more)
- **Monopoly Tracking** — 11 known monopoly/near-monopoly positions highlighted with risk analysis
- **Tier Classification** — Suppliers organized across 4 tiers by revenue and strategic importance
- **Node Qualifications** — Which suppliers are qualified for which process nodes (2nm through mature nodes)
- **Customer Revenue Breakdown** — Major customer locations and estimated revenue share
- **Interactive Filtering** — Filter by category, tier, node qualification, and more

## Tech Stack

- **React 19** + **TypeScript** — UI framework
- **Vite** — Build tool
- **MapLibre GL** + **react-map-gl** — Map rendering with CartoDB dark basemap
- **GitHub Pages** — Hosting via GitHub Actions

## Running Locally

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
npm run preview
```

## Data Sources

All supplier and fab data is sourced from publicly available information including SEC filings, earnings reports, industry publications, and company websites.

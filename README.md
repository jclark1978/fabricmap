# Fortinet Security Fabric Explorer

An interactive, browser-based visualization of the Fortinet Security Fabric and its Fabric-Ready alliance ecosystem. Explore security products, solution areas, their relationships, and listed third-party integrations in a connected map.

This repository contains the standalone static web application (V2). There are no external JavaScript dependencies, build tools, API keys, or required backend services.

## Features

- Interactive, animated Fabric map organized into seven solution areas and 55 products.
- Click a solution area or product to explore its relationships, resources, and documentation.
- **Back** and **Full Fabric** navigation, plus browser history support.
- Product search: press `/` or click the slash button, type to filter, then select a product. Arrow keys and Enter work in the search results.
- Map pan, zoom, and fit controls.
- Light and dark themes, switched with the sun/moon button in the top-right; the preference is saved in the browser.
- Optional third-party integration layer for products with listed alliance partners. A scrollable partner panel sizes to its contents, and the connection lines follow the visible partners.
- Partner details with descriptions, listed Fortinet integrations, and available resources.
- Alliance partner directory containing the 344 entries in the supplied December 2026 catalog, filterable by product, name, or functionality.
- Product directory and central resources page.

## Run locally

Clone the repository:

```bash
git clone https://github.com/jclark1978/fabricmap.git
cd fabricmap
```

Start a local static HTTP server with Python 3:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser. No package installation or build step is required.

## Hosting

Deploy the repository's static files to any static web host. For GitHub Pages, navigate to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. The repository includes a `.nojekyll` file so GitHub Pages serves the assets directly. The existing CNAME configures `fabricmap.fortijeff.com`; keep it when deploying from the repository.

## Repository layout

```text
fabricmap/
├── index.html          # Application shell and panels
├── style.css           # Layout, visual theme, graph and partner styling
├── app.js              # Map, relationships, search, integration and navigation logic
├── data.js             # Product catalog, solution areas, and resource links
├── partners.js         # Alliance catalog and lookup indexes
├── icons/              # Product and brand SVG assets
├── docs/
│   └── DATA-SOURCES.md # Source provenance and interpretation
├── CHANGELOG.md
├── README.md
├── .gitignore
├── CNAME               # Custom GitHub Pages domain
└── .nojekyll
```

## Updating the catalog

Edit `data.js` to maintain products, solution areas, and resource links. Edit `partners.js` to refresh the alliance catalog, including the product and functionality indexes and source retrieval date. Relationship groups and explicit product-name mappings are maintained in `app.js`. Use exact product names in integration entries so the map does not infer unsupported relationships.

Validate JavaScript syntax with Node.js:

```bash
node --check app.js
node --check data.js
node --check partners.js
```

For data provenance, mapping rules, and limitations, see [Data sources](docs/DATA-SOURCES.md). See [CHANGELOG.md](CHANGELOG.md) for the version history included in this export.

## Disclaimer

This is an interactive portfolio exploration guide, not an official compatibility or interoperability matrix. Confirm specific product capabilities, support status, and integration requirements in the official product documentation. Alliance listings represent the supplied catalog snapshot and may change.

The Fortinet name, logo, product marks, and partner marks belong to their respective owners. This repository does not grant rights to third-party trademarks, logos, product descriptions, or linked documentation. No additional software license is asserted by this export.

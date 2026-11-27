# PROJECT FILE INVENTORY & REPOSITORY MAPPING

This document contains a comprehensive, audited inventory of every source code file, script, dataset, asset, and configuration file residing in the project workspace: `d:\new project`. Each entry provides technical specifications, operational purpose, extracted content, and academic report chapter mapping.

---

## 1. Project Directory Summary

- **Total Tracked Project Files (Excluding Vendor Dependencies):** 33 files
- **Primary Source Code Subdirectories:**
  - `src/`: Client-side React 19 application components, pages, utility modules, styling, and data stores.
  - `python_backend/`: Server-side Python 3.12 Flask REST API, Scikit-Learn machine learning pipeline, and validation CLI scripts.
  - `public/` & `src/assets/`: Graphical vector graphics, logos, and raster presentation assets.
- **Root Files:** Build manifests (`package.json`, `vite.config.js`), dataset files (`sample_sales_data.csv`), and comprehensive system documentation (`README.md`).

---

## 2. Exhaustive File Inventory Table

| # | Filename | Relative Path | File Type | Purpose in Architecture | Key Information Extracted | Reference in Report |
|---|---|---|---|---|---|---|
| 1 | `package.json` | `package.json` | JSON Manifest | Node.js project manifest and dependency tracker. | Specifies React `^19.3.1`, React Router DOM `^7.18.4`, Recharts `^3.10.1`, Lucide React `^1.59.0`, Vite `^8.3.4`, and Oxlint `^1.88.0`. | **Yes** (Chapter 2 & Chapter 4) |
| 2 | `vite.config.js` | `vite.config.js` | JavaScript Config | Vite development server and production bundler configuration. | Configures `@vitejs/plugin-react`, ESM bundling targets, and build optimization options. | **Yes** (Chapter 3 & Chapter 4) |
| 3 | `index.html` | `index.html` | HTML5 Entrypoint | Single Page Application (SPA) HTML root. | Mounts `#root` container, imports Google Inter typography, and configures mobile viewport meta headers. | **Yes** (Chapter 3) |
| 4 | `README.md` | `README.md` | Markdown Doc | Comprehensive project manual, installation instructions, and architecture guide. | Full system architecture, 5-stage pipeline, API schema, quickstart commands, and viva presentation scripts. | **Yes** (Chapter 1 & Appendix) |
| 5 | `sample_sales_data.csv` | `sample_sales_data.csv` | CSV Dataset | Sample transactional sales dataset for file upload demonstration. | 10 transactional rows, 14 attributes (`id`, `date`, `product`, `category`, `segment`, `region`, `units`, `price`, `discount`, `total`, `profit`, `channel`, `rating`, `feedback`). | **Yes** (Chapter 4 & Chapter 5) |
| 6 | `.oxlintrc.json` | `.oxlintrc.json` | JSON Config | Rust-based Oxlint static linter rules configuration. | Enforces clean ES6+ syntax, unused import warnings, and code standards. | **Yes** (Chapter 4) |
| 7 | `.gitignore` | `.gitignore` | Git Config | Git version control exclusion list. | Excludes `node_modules`, `dist`, `.env`, `.DS_Store`, and Python `__pycache__`. | **No** (Operational only) |
| 8 | `public/favicon.svg` | `public/favicon.svg` | SVG Image | Browser tab icon vector graphic. | Stylized upward-trending analytical graph icon. | **Yes** (Chapter 3) |
| 9 | `public/icons.svg` | `public/icons.svg` | SVG Sprite | Vector iconography sprite sheet. | System symbol definitions. | **No** (Auxiliary asset) |
| 10 | `src/assets/hero.png` | `src/assets/hero.png` | PNG Raster Image | Graphical hero image for promotional display. | High-resolution dashboard analytics presentation banner (13,057 bytes). | **Yes** (Chapter 3 & Chapter 5) |
| 11 | `src/assets/react.svg` | `src/assets/react.svg` | SVG Graphic | React framework logo. | Official React atom vector symbol. | **No** (Framework branding) |
| 12 | `src/assets/vite.svg` | `src/assets/vite.svg` | SVG Graphic | Vite build tool logo. | Official Vite lightning vector symbol. | **No** (Tool branding) |
| 13 | `src/main.jsx` | `src/main.jsx` | React JSX Root | Client-side DOM mounting and rendering root. | Uses `createRoot` from `react-dom/client` to mount `<App />` within `React.StrictMode`. | **Yes** (Chapter 4) |
| 14 | `src/App.jsx` | `src/App.jsx` | React JSX | Main application layout and React Router provider. | Defines client-side routes: `/` (Dashboard), `/historical-data` (Historical Data), `/analysis` (Sales Analysis), `/forecasting` (Sales Forecasting), and `/insights` (Business Insights). | **Yes** (Chapter 3 & Chapter 4) |
| 15 | `src/index.css` | `src/index.css` | CSS Stylesheet | Global theme variables, typography, layout grid, and print media rules. | Defines CSS Custom Properties (`--bg-primary`, `--text-primary`), `[data-theme="dark"]` complete dark mode styles, and `@media print` executive brief page-break styling. | **Yes** (Chapter 3 & Chapter 4) |
| 16 | `src/App.css` | `src/App.css` | CSS Stylesheet | Component-level layout helpers and transition animations. | Hover transition keyframes, table cell padding, and responsive container wrappers. | **No** (Styling helper) |
| 17 | `src/components/Navbar.jsx` | `src/components/Navbar.jsx` | React Component | Top application header with workflow stage indicator, theme switcher, and PDF export. | Displays current pipeline stage, breadcrumbs, executive dark/light mode toggle with `localStorage` persistence, and `window.print()` trigger button. | **Yes** (Chapter 3 & Chapter 4) |
| 18 | `src/components/Sidebar.jsx` | `src/components/Sidebar.jsx` | React Component | Left navigation sidebar with active link highlights and stage badges. | Navigation links with Lucide icons and stage numbers (`01 & 02`, `03`, `04`, `05`). | **Yes** (Chapter 3 & Chapter 4) |
| 19 | `src/components/WorkflowPipeline.jsx` | `src/components/WorkflowPipeline.jsx` | React Component | Interactive 5-step visual pipeline progress stepper. | Renders 5 linked workflow badges matching project stages with active route tracking. | **Yes** (Chapter 3 & Chapter 4) |
| 20 | `src/components/KPICard.jsx` | `src/components/KPICard.jsx` | React Component | Modular metric display card with trend percentage and color accenting. | Reusable KPI container supporting Indian Rupee (₹) formatting, delta trend arrows, and custom icon backgrounds. | **Yes** (Chapter 3 & Chapter 4) |
| 21 | `src/components/DemoBadge.jsx` | `src/components/DemoBadge.jsx` | React Component | Top status banner displaying active architecture mode. | Displays whether the system is connected to the live Python Flask API or operating in standalone browser mode. | **Yes** (Chapter 4) |
| 22 | `src/data/mockData.js` | `src/data/mockData.js` | JavaScript Data Store | Primary commercial dataset, constants, model parameters, and forecast math. | 24-month historical sales series (₹5.21M revenue, 37.49k units, ₹1.38M profit), 50+ granular transactions, customer ratings (4.4★–4.9★), clearance markdown inventory (USB-C Hub, Mesh Wastebin, Analog Clock), candidate ML model parameters, and `generateForecastData()` engine. | **Yes** (Chapter 3, 4 & 5) |
| 23 | `src/pages/Dashboard.jsx` | `src/pages/Dashboard.jsx` | React Page Component | Executive Overview & Stage 05 Decision Dashboard. | KPI summary cards, Warehouse Inventory Health & Stockout Early-Warning Radar (4 status cards: Critical 15-day stockout, Reorder Due 22 days, Optimal 62 days, Overstocked 274 days), 24-month revenue trajectory chart, category/segment pie charts, regional sales bar charts, and candidate ML benchmark comparison. | **Yes** (Chapter 3, 4 & 5) |
| 24 | `src/pages/HistoricalData.jsx` | `src/pages/HistoricalData.jsx` | React Page Component | Stage 01 & 02 Historical Data Ingestion and Data Preprocessing. | Searchable and filterable transaction table, star ratings and customer review snippets, Stage 02 Data Preprocessing Checklist (null imputation, IQR outlier boundaries), drag-and-drop CSV uploader, and CSV export functionality. | **Yes** (Chapter 3, 4 & 5) |
| 25 | `src/pages/SalesAnalysis.jsx` | `src/pages/SalesAnalysis.jsx` | React Page Component | Stage 03 Exploratory Sales Analysis and Feature Extraction. | 3-month moving average smoothed trendlines, quarterly seasonality comparisons (Q1–Q4 across 2023 vs 2024), Top Products ranking with customer ratings, and Clearance Markdown Strategy Controller for slow-moving products (25%, 35%, 45% discount presets, strikethrough pricing, simulated sales lift velocity). | **Yes** (Chapter 3, 4 & 5) |
| 26 | `src/pages/SalesForecasting.jsx` | `src/pages/SalesForecasting.jsx` | React Page Component | Stage 04 Predictive Modeling & Machine Learning Forecasting Engine. | Horizon selector (30, 90, 180, 365 Days), Candidate Model selector (Random Forest, Gradient Boosting, Decision Tree, Linear Regression, ARIMA), 95%/80% confidence bands, Interactive "What-If" AI Business Scenario Simulator (Marketing Boost, Promotional Discount, Festive Surge sliders with dynamic amber curve), "Compare All 4 ML Models" visual overlay, and live connection to Flask API. | **Yes** (Chapter 3, 4 & 5) |
| 27 | `src/pages/BusinessInsights.jsx` | `src/pages/BusinessInsights.jsx` | React Page Component | Stage 05 Prescriptive Analytics & Decision Intelligence. | Categorized strategic recommendations (Descriptive, Predictive, Prescriptive), Target vs Projected achievement charts, Portfolio Growth-Share matrix, and freight procurement planning insights. | **Yes** (Chapter 3, 4 & 5) |
| 28 | `src/utils/csvParser.js` | `src/utils/csvParser.js` | JavaScript Utility | Browser-side CSV ingestion parser, data normalizer, and CSV exporter. | Implements quotation-aware CSV tokenizer, field normalization, customer rating and feedback extraction, and RFC 4180 compliant CSV export file generation. | **Yes** (Chapter 4) |
| 29 | `python_backend/requirements.txt` | `python_backend/requirements.txt` | Text Manifest | Python backend dependencies manifest. | Requires `flask>=3.0.0`, `pandas>=2.0.0`, `scikit-learn>=1.3.0`, and `numpy>=1.24.0`. | **Yes** (Chapter 2 & Chapter 4) |
| 30 | `python_backend/ml_pipeline.py` | `python_backend/ml_pipeline.py` | Python Script | 5-stage Scikit-Learn data science and forecasting engine. | Contains `get_default_sales_dataframe()`, `preprocess_sales_data()` (IQR outlier bounds), `extract_features()` (Lags 1–3, Rolling 3M/6M, growth rates), `evaluate_all_candidate_models()` (calculates MAE, RMSE, MAPE, $R^2$), and `train_and_forecast()`. | **Yes** (Chapter 3, 4 & 5) |
| 31 | `python_backend/server.py` | `python_backend/server.py` | Python Script | Flask REST API server exposing machine learning endpoints on port 5000. | Implements `/api/health`, `/api/historical-data`, `/api/sales-analysis`, `/api/models-benchmark`, `/api/forecast`, and `/api/business-insights` with cross-origin resource sharing (CORS). | **Yes** (Chapter 3, 4 & 5) |
| 32 | `python_backend/test_pipeline.py` | `python_backend/test_pipeline.py` | Python Script | Terminal CLI validation and demonstration script. | Executes the 5-stage pipeline directly in the terminal, printing dataset summaries, preprocessing status, model evaluation benchmark tables, and Q1 2025 forecast figures. | **Yes** (Chapter 4 & Chapter 6) |
| 33 | `python_backend/__pycache__/` | `python_backend/__pycache__/` | Python Bytecode | Compiled Python 3.12 bytecode cache. | Accelerated bytecode execution for `ml_pipeline`. | **No** (Internal binary) |

---

## 3. Technology Association Summary

- **Frontend Core Files:** `src/App.jsx`, `src/main.jsx`, `src/index.css`, `src/components/*.jsx`, `src/pages/*.jsx`, `src/utils/csvParser.js`, `src/data/mockData.js`
- **Backend Core Files:** `python_backend/server.py`, `python_backend/ml_pipeline.py`, `python_backend/test_pipeline.py`, `python_backend/requirements.txt`
- **Dataset Files:** `sample_sales_data.csv`, `src/data/mockData.js` (embedded 24-month series and 50+ transaction records)
- **Documentation & Configuration:** `README.md`, `package.json`, `vite.config.js`, `.oxlintrc.json`

# SCREENSHOT, FIGURE & VISUAL ASSETS GUIDE

This document provides an audited inventory of all existing image assets within the project workspace, followed by an actionable **Screenshot Capture Guide** detailing all required figures to capture from the running live application for the final academic project report.

---

## 1. Existing Project Image Assets

The following visual files physically exist in the repository at `d:\new project`:

| Asset Filename | File Path | File Type | File Size | Description & Visual Content | Report Placement | Suggested Figure Caption |
|---|---|---|---|---|---|---|
| `hero.png` | `src/assets/hero.png` | PNG Image | 13,057 bytes | Graphical executive presentation banner displaying stylized analytics cards and charts. | Chapter 1 (Introduction) or Chapter 3 (System Design) | **Figure 1.1:** Conceptual Overview of the Enterprise Sales Forecasting and Analytics Platform |
| `favicon.svg` | `public/favicon.svg` | SVG Vector | 9,522 bytes | Stylized upward-trending analytical bar chart with line overlay. | Chapter 3 (System Architecture) | **Figure 3.1:** Application Brand Identity Vector Iconography |
| `icons.svg` | `public/icons.svg` | SVG Vector | 5,031 bytes | Vector symbol sprite collection used for system icons. | Chapter 3 (UI Design) | **Figure 3.2:** System UI Icon Sprite Collection |
| `react.svg` | `src/assets/react.svg` | SVG Vector | 4,126 bytes | Standard React framework logo. | Chapter 2 (Technical Requirements) | **Figure 2.1:** React 19 Frontend Framework Symbol |
| `vite.svg` | `src/assets/vite.svg` | SVG Vector | 8,709 bytes | Standard Vite bundler logo. | Chapter 2 (Technical Requirements) | **Figure 2.2:** Vite Next-Generation Build Tool Symbol |

---

## 2. Screenshot Capture Guide for Running Application

The application generates dynamic, interactive visualizations via Recharts and React DOM rather than static image files. To prepare figures for your academic report, start both servers in VS Code:
1. Python Flask API: `python python_backend/server.py` (`http://127.0.0.1:5000`)
2. React Vite Frontend: `npm run dev` (`http://localhost:5173/`)

Capture high-resolution screenshots for each figure detailed below:

| Figure # | Target Viewport / Component | Local URL / Action to Trigger | Content to Capture | Report Chapter | Detailed Caption for Report |
|---|---|---|---|---|---|
| **Figure 5.1** | Full Executive Dashboard (Light Mode) | `http://localhost:5173/` | Top KPI cards (Revenue ₹4.85M, Units 34.18k, Profit ₹1.36M), 5-stage pipeline stepper, and 24-month revenue trajectory area chart. | Chapter 5 (Results) | **Figure 5.1:** Executive Dashboard Overview showing historical sales trajectory, KPI metric cards, and 5-stage pipeline stepper. |
| **Figure 5.2** | Warehouse Inventory Runway Radar | `http://localhost:5173/` (Scroll to mid-page) | The 4 supply chain risk cards: 15-day critical stockout (4K TV), 22-day reorder warning, 62-day optimal, and 274-day clearance warning. | Chapter 5 (Results) | **Figure 5.2:** Warehouse Inventory Runway & Stockout Early-Warning Radar linking ML demand velocity to on-hand warehouse safety stock. |
| **Figure 5.3** | Categorical & Regional Distribution | `http://localhost:5173/` (Lower section) | Category revenue donut chart (Electronics 38%, Appliances 24%) and Regional sales horizontal bar chart. | Chapter 5 (Results) | **Figure 5.3:** Category Revenue Distribution and Regional Market Performance Breakdown across Indian geographical zones. |
| **Figure 5.4** | Candidate ML Model Evaluation Chart | `http://localhost:5173/` (Bottom card) | Bar chart displaying comparative MAPE and R² scores across all candidate models. | Chapter 5 (Results) | **Figure 5.4:** Candidate Machine Learning Models Benchmark comparison displaying MAPE error rates and R² scores. |
| **Figure 5.5** | Historical Data Table with Ratings & Reviews | `http://localhost:5173/historical-data` | Filterable transactional grid showing order IDs, categories, unit prices, golden star ratings (4.4★–4.9★), and customer feedback snippets. | Chapter 4 (Implementation) | **Figure 4.1:** Historical Transaction Registry with embedded customer satisfaction star ratings and qualitative text feedback. |
| **Figure 5.6** | Stage 02 Data Preprocessing Checklist | `http://localhost:5173/historical-data` (Top right) | Preprocessing verification card displaying 0 missing values, IQR bounds (₹45,750 – ₹377,750), and chronological indexing. | Chapter 4 (Implementation) | **Figure 4.2:** Stage 02 Data Preprocessing Checklist Card showing automated null imputation and statistical IQR outlier boundaries. |
| **Figure 5.7** | CSV Ingestion & Export Modal | `http://localhost:5173/historical-data` (Click Upload CSV) | File upload prompt, success banner confirming parsed records, and CSV download trigger. | Chapter 4 (Implementation) | **Figure 4.3:** Dynamic Client-Side CSV File Ingestion and Export Interface supporting drag-and-drop dataset uploads. |
| **Figure 5.8** | 3-Month Moving Average Trendline | `http://localhost:5173/analysis` | Composed chart showing actual sales bars overlaid with the smoothed 3-month rolling moving average line. | Chapter 5 (Results) | **Figure 5.5:** Historical Sales Trend with 3-Month Rolling Moving Average (SMA₃) smoothed trendline. |
| **Figure 5.9** | Quarterly Seasonality Analysis | `http://localhost:5173/analysis` (Mid-page) | Comparative grouped bar chart of Q1–Q4 sales across 2023 vs 2024, highlighting the Q4 surge. | Chapter 5 (Results) | **Figure 5.6:** Quarterly Seasonality Patterns Comparison (2023 vs 2024) illustrating recurrent Q4 festive acceleration. |
| **Figure 5.10** | Clearance Markdown Strategy Controller | `http://localhost:5173/analysis` (Bottom section) | Low-performing products table showing active 35% clearance discount, strikethrough original prices, and simulated +84% sales velocity lift. | Chapter 5 (Results) | **Figure 5.7:** Clearance Markdown Strategy Controller showing preset discount tiers, strikethrough pricing, and simulated inventory turnover. |
| **Figure 5.11** | Machine Learning Forecasting Engine | `http://localhost:5173/forecasting` | Main forecasting Recharts canvas displaying historical actuals (solid blue line) and future ML predictions (dashed green line) with shaded 95% confidence bounds. | Chapter 5 (Results) | **Figure 5.8:** Machine Learning Time-Series Forecasting Canvas with 95% confidence interval bounds. |
| **Figure 5.12** | Multi-Model Comparison Overlay | `http://localhost:5173/forecasting` (Toggle "Compare All 4 ML Models") | Chart displaying 4 simultaneous forecast curves: Linear (cyan), Decision Tree (orange), Random Forest (purple), and Gradient Boosting (green). | Chapter 5 (Results) | **Figure 5.9:** Multi-Model Visual Overlay comparing prediction divergence across Linear, Tree, Forest, and Boosting algorithms. |
| **Figure 5.13** | Interactive "What-If" AI Business Simulator | `http://localhost:5173/forecasting` (Activate What-If Sandbox) | Sliders for Marketing Spend Boost (+40%), Promotional Discount (15%), and Festive Surge (1.5x) with dynamic amber simulated curve. | Chapter 5 (Results) | **Figure 5.10:** Interactive "What-If" AI Business Scenario Sandbox showing simulated demand lift curve against baseline forecast. |
| **Figure 5.14** | Monthly Prediction Breakdown Table | `http://localhost:5173/forecasting` (Bottom table) | Granular tabular forecast breakdown showing period (Jan 25, Feb 25, Mar 25), expected sales, lower limit, upper limit, and MoM trend status. | Chapter 5 (Results) | **Figure 5.11:** Monthly Prediction Breakdown Table with lower and upper confidence limits. |
| **Figure 5.15** | Strategic Business Insights Cards | `http://localhost:5173/insights` | Categorized analytical cards (Descriptive, Predictive, Prescriptive) with impact badges, highlights, and operational recommendations. | Chapter 5 (Results) | **Figure 5.12:** Categorized Business Decision Intelligence Cards with strategic supply chain recommendations. |
| **Figure 5.16** | Sales Targets vs Forecast Achievement | `http://localhost:5173/insights` (Bottom chart) | Bar chart comparing quarterly budget targets against ML projected achievements (103%–107%). | Chapter 5 (Results) | **Figure 5.13:** Quarterly Target vs ML Projected Achievement Comparison Chart. |
| **Figure 5.17** | Executive Dark Mode Interface | `http://localhost:5173/` (Toggle Moon Icon in Navbar) | Complete application rendered in executive dark mode theme (`[data-theme="dark"]`). | Chapter 3 (System Architecture) | **Figure 3.3:** Executive Dark Mode Interface providing low-glare visibility for corporate boardroom presentations. |
| **Figure 5.18** | 1-Click Executive PDF Brief Output | `http://localhost:5173/` (Click "Export Brief") | Print preview modal demonstrating print-optimized layout via `@media print`. | Chapter 4 (Implementation) | **Figure 4.4:** 1-Click Executive PDF / Print Brief formatted with clean page breaks and print stylesheets. |
| **Figure 5.19** | Terminal CLI Machine Learning Pipeline | Command Prompt / PowerShell | Execution output of `python python_backend/test_pipeline.py` displaying model benchmark table and Q1 predictions in terminal. | Chapter 4 (Implementation) | **Figure 4.5:** Python CLI Pipeline Execution Output showing terminal validation of the 5-stage machine learning workflow. |

---

## 3. Recommended Screenshot Capture Specifications

- **Display Resolution:** 1920 $\times$ 1080 (Full HD) or higher.
- **Browser Window:** Google Chrome or Microsoft Edge with zoom set to 100%.
- **Image Format:** PNG (lossless compression for crisp UI text and SVG chart lines).
- **Tool:** Windows Snipping Tool (`Win + Shift + S`) or browser built-in capture (`Ctrl + Shift + P` ➔ `Capture full size screenshot`).

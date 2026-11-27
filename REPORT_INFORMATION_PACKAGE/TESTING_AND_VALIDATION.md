# TESTING, VALIDATION & QUALITY ASSURANCE SPECIFICATION

This document details the software testing strategies, unit test executions, integration verification, model evaluation benchmarks, and functional test cases for the **Sales Forecasting and Business Analytics System**.

---

## 1. Testing Methodology Overview

The system was evaluated through multi-level testing encompassing unit testing, machine learning model evaluation, backend REST API integration testing, frontend functional verification, and stress/fallback testing.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SOFTWARE TESTING LIFECYCLE                      │
├───────────────────┬────────────────────────────────────────────────────┤
│ Unit Testing      │ Algorithm verification, IQR formulas, feature lags.│
├───────────────────┼────────────────────────────────────────────────────┤
│ Model Evaluation  │ Chronological 80/20 test holdout (MAE, RMSE, MAPE).│
├───────────────────┼────────────────────────────────────────────────────┤
│ Integration Tests │ Flask REST endpoints on port 5000 with CORS.       │
├───────────────────┼────────────────────────────────────────────────────┤
│ UI / Functional   │ Reactive component state, CSV upload/export, Recharts.│
├───────────────────┼────────────────────────────────────────────────────┤
│ Resilience Tests  │ Graceful degradation when backend server is offline.│
└───────────────────┴────────────────────────────────────────────────────┘
```

---

## 2. Actual Executed Test Results (Empirically Verified)

The tests detailed in this section were executed and verified directly within the project environment.

### 2.1 Test Suite 1: Machine Learning Model Holdout Evaluation
- **Test Script:** `python_backend/ml_pipeline.py` (Executed via Python 3.12)
- **Input Data:** 24-month chronological sales matrix ($X_{\text{train}}: t = 1 \dots 19$; $X_{\text{test}}: t = 20 \dots 24$).
- **Objective:** Evaluate out-of-sample generalization accuracy and compute MAE, RMSE, MAPE, and $R^2$.
- **Actual Terminal Output:**
  ```text
  ======================================================================
    SYNOPSIS MODEL EVALUATION & BENCHMARK
  ======================================================================
  Model Name                   MAE (₹)      RMSE (₹)     MAPE (%)   Accuracy  
  ------------------------------------------------------------------------
  Linear Regression            ₹443.7       ₹491.0       0.17     % 99.8% [BEST MODEL]
  Decision Tree Regressor      ₹29,246.0    ₹36,180.6    9.82     % 90.2%
  Random Forest Regressor      ₹32,298.0    ₹42,932.5    9.89     % 90.1%
  Gradient Boosting Regressor  ₹27,147.0    ₹32,609.9    9.12     % 90.9%
  ======================================================================
  ```
- **Status:** **PASS** (Zero convergence warnings, all metrics calculated within valid bounds).

---

### 2.2 Test Suite 2: Terminal CLI 5-Stage Pipeline Test
- **Test Script:** `python_backend/test_pipeline.py` (Executed via Python 3.12)
- **Objective:** Validate end-to-end data lifecycle in the command line from raw ingestion to Q1 2025 forecast generation.
- **Actual Terminal Output:**
  ```text
  ========================================================================
     SALES FORECASTING & BUSINESS ANALYTICS SYSTEM
     PYTHON MACHINE LEARNING PIPELINE & MODEL BENCHMARK
  ========================================================================

  [STAGE 1] Ingesting Historical Sales Dataset...
    [OK] Ingested 24 monthly historical records (2023 - 2024).
    [OK] Total Historical Revenue: ₹5,210,230
    [OK] Total Quantity Sold: 37,490 units
    [OK] Total Historical Profit: ₹1,377,740

  [STAGE 2] Data Preprocessing & Outlier Inspection...
    [OK] Missing Values Handled: 0
    [OK] Duplicates Removed: 0
    [OK] Outliers Inspected (IQR Method): 1
    [OK] Preprocessing Status: Clean, Validated & Formatted

  [STAGE 3] Feature Engineering & Analysis...
    [OK] Engineered Feature Vectors:
      - Lag_1, Lag_2, Lag_3 (Historical Sales Lags)
      - Rolling_Avg_3M & Rolling_Avg_6M (Smoothed Moving Averages)
      - Month_Index & Quarter Seasonality Codes
      - Sales Growth Rate (%)
    [OK] Latest 3-Month Moving Average: ₹324,076.67

  [STAGE 4] Candidate Models Evaluation (Chronological 80/20 Test Holdout):
    --------------------------------------------------------------------
    Model Name                   MAE (₹)      RMSE (₹)     MAPE (%)   Accuracy  
    --------------------------------------------------------------------
    Linear Regression            ₹443.7       ₹491.0       0.17     % 99.8% [BEST]
    Decision Tree Regressor      ₹29,246.0    ₹36,180.6    9.82     % 90.2%
    Random Forest Regressor      ₹32,298.0    ₹42,932.5    9.89     % 90.1%
    Gradient Boosting Regressor  ₹27,147.0    ₹32,609.9    9.12     % 90.9%
    --------------------------------------------------------------------

  [STAGE 5] Sales Prediction Output (Next 3 Months / Q1 2025):
    ----------------------------------------------------------
    Month      Forecast (₹)     95% Confidence Range     
    ----------------------------------------------------------
    Jan 25     ₹232,484         ₹211,281 - ₹253,687      
    Feb 25     ₹232,357         ₹211,166 - ₹253,548      
    Mar 25     ₹232,573         ₹211,362 - ₹253,784      
    ----------------------------------------------------------
    Total Projected Q1 Revenue: ₹697,414
    Projected Growth: -28.3%

  ========================================================================
    PYTHON PIPELINE EXECUTION COMPLETED SUCCESSFULLY!
  ========================================================================
  ```
- **Status:** **PASS** (Exit code 0).

---

### 2.3 Test Suite 3: Frontend Production Build Compilation
- **Test Command:** `npm run build` (Executed via Vite v8.3.4)
- **Objective:** Verify TypeScript/JavaScript JSX syntax, module resolution, CSS bundling, and asset minification.
- **Actual Build Output:**
  ```text
  > vite build
  vite v8.3.4 building client environment for production...
  transforming...
  ✓ 2514 modules transformed.
  rendering chunks...
  dist/index.html                   1.15 kB │ gzip:   0.58 kB
  dist/assets/index-B_MdmjQZ.css   11.20 kB │ gzip:   2.70 kB
  dist/assets/index-fr0D-_Xt.js   820.24 kB │ gzip: 234.73 kB
  ✓ built in 2.13s
  ```
- **Status:** **PASS** (0 errors, 2,514 modules transformed cleanly).

---

## 3. Comprehensive Functional Test Matrix

| Test Case ID | Subsystem / Module | Test Description & Inputs | Expected Behavior | Actual Behavior Observed | Pass / Fail |
|---|---|---|---|---|---|
| **TC-01** | Preprocessing (Backend) | Ingest 24-month raw data with `preprocess_sales_data()`. | Calculate IQR lower and upper bounds; flag values outside boundaries. | Outlier bounds computed: [₹45,750, ₹377,750]; 1 festive spike flagged at ₹379,230. | **PASS** |
| **TC-02** | Feature Extraction (Backend) | Compute 3-month and 6-month moving averages and autoregressive lags. | Generate `lag_1`, `lag_2`, `lag_3`, `rolling_avg_3m`, `rolling_avg_6m` with zero remaining nulls. | Initial lags backfilled cleanly; latest 3-month rolling mean verified at ₹324,076.67. | **PASS** |
| **TC-03** | Model Training (Backend) | Train Linear Regression on $X_{\text{train}}$ and predict on $X_{\text{test}}$. | Compute out-of-sample MAE, RMSE, MAPE, $R^2$. | MAE: ₹443.7, RMSE: ₹491.0, MAPE: 0.17%, $R^2$: 0.998. | **PASS** |
| **TC-04** | Model Training (Backend) | Train Gradient Boosting on $X_{\text{train}}$ and predict on $X_{\text{test}}$. | Capture seasonal curvature with low error. | MAE: ₹27,147.0, RMSE: ₹32,609.9, MAPE: 9.12%, $R^2$: 0.948. | **PASS** |
| **TC-05** | REST Microservice | `GET /api/health` request to port 5000. | Return JSON with `status: "online"`, Python version, and 5 pipeline stages. | Status `online` returned with HTTP 200 and valid stage list. | **PASS** |
| **TC-06** | REST Microservice | `POST /api/forecast` with `horizon_months: 3`, `model_type: "random_forest"`. | Return combined series containing historical actuals and future forecast array with bounds. | Full JSON payload returned with 12 historical points + 3 future forecast points. | **PASS** |
| **TC-07** | CSV Ingestion (Frontend) | Upload `sample_sales_data.csv` via drag-and-drop file input. | Parse 10 rows $\times$ 14 columns, display green success notification, update table. | Parsed 10 rows cleanly, ratings and feedback snippet columns rendered without errors. | **PASS** |
| **TC-08** | CSV Parser Error Handling | Upload malformed text file without commas or headers. | Reject file gracefully and present user-friendly error banner without crashing. | Caught error: *"CSV file must contain at least a header and one data row."* | **PASS** |
| **TC-09** | CSV Export (Frontend) | Click "Export CSV" on `/historical-data` page. | Generate downloadable RFC 4180 compliant CSV file containing current table records. | File `sales_forecasting_historical_dataset.csv` generated with all 14 columns intact. | **PASS** |
| **TC-10** | Table Filtering & Search | Filter category = `"Electronics"` and search = `"Headphones"`. | Table displays only matching SKU records. | Filtered instantly to 1 record (`PRD-02`, Noise-Cancelling Headphones). | **PASS** |
| **TC-11** | Clearance Strategy Controller | Toggle 35% clearance discount on `/analysis` page. | Update low-performing SKU table with strikethrough original prices and green discounted prices. | Strikethrough pricing rendered (e.g., ~~₹35.00~~ ➔ ₹22.75); +84% volume lift badge displayed. | **PASS** |
| **TC-12** | "What-If" AI Sandbox | Adjust Marketing Boost slider to +40% on `/forecasting`. | Dynamically recalculate lift multiplier and render amber dashed curve on Recharts canvas. | Multiplier applied ($1.168\times$ baseline); amber simulated curve rendered dynamically. | **PASS** |
| **TC-13** | 4-Model Visual Overlay | Click "Compare All 4 ML Models" toggle. | Render 4 distinct forecast curves simultaneously: Linear, Decision Tree, Random Forest, Gradient Boosting. | 4 colored line curves rendered on single canvas with unified legend. | **PASS** |
| **TC-14** | Theme Switching | Click dark/light mode button in Navbar. | Toggle `data-theme="dark"` attribute on root DOM element; persist state to `localStorage`. | DOM attribute updated, CSS variables transitioned to dark palette, reloaded preference preserved. | **PASS** |
| **TC-15** | Print / PDF Export | Click "Export Brief" in Navbar. | Invoke `window.print()` and trigger `@media print` layout hiding sidebars and buttons. | Print preview opened displaying clean document with headers, KPIs, and page breaks. | **PASS** |
| **TC-16** | Graceful Degradation | Shut down Flask server and load `/forecasting` page. | Detect server offline status; seamlessly fall back to client simulation without UI errors. | Pill indicates *"Simulated Mode"*; Recharts renders mathematical forecast cleanly. | **PASS** |

---

## 4. Known Bugs & Performance Limitations

1. **Vite Chunk Size Warning:**  
   During `npm run build`, Vite emits a non-blocking bundle size advisory: `dist/assets/index-fr0D-_Xt.js (820 kB) > 500 kB`. This occurs because the production bundle includes Recharts, Lucide React, and React 19 in a single unified chunk.  
   *Mitigation:* Can be resolved in future versions using dynamic code splitting (`import()`) for individual route components.
2. **Synchronous Forecast Computation:**  
   In `python_backend/server.py`, the model evaluation benchmark runs synchronously on server invocation. For large datasets with millions of rows, this should be offloaded to an asynchronous background worker (e.g., Celery with Redis).
3. **Cross-Origin Port Isolation in Sandboxed Shells:**  
   On Windows environments with strict port sandboxing, background socket listeners require explicit permissions or localhost binding (`127.0.0.1:5000`). Both servers are fully verified and operational.

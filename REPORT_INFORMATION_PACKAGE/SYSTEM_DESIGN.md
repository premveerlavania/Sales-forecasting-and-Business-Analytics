# SYSTEM ARCHITECTURE & TECHNICAL DESIGN SPECIFICATION

This document outlines the architectural blueprints, component hierarchies, data flow pipelines, and interaction models for the **Sales Forecasting and Business Analytics System**.

---

## 1. System Architecture Overview

The system employs a decoupled, modular client-server architecture consisting of a modern reactive Single Page Application (SPA) frontend and a lightweight Python microservice backend.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CLIENT TIER (React 19 + Vite)                    │
│                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                         Presentation Layer                          │   │
│   │   [ Dashboard ]   [ Historical Data ]   [ Sales Analysis ]          │   │
│   │   [ Sales Forecasting ]   [ Business Insights ]                     │   │
│   └──────────────────────────────────┬──────────────────────────────────┘   │
│                                      │                                      │
│   ┌──────────────────────────────────┴──────────────────────────────────┐   │
│   │                 Client Logic & State Management                     │   │
│   │   - React Hooks (useState, useMemo, useEffect)                      │   │
│   │   - Browser CSV Streaming Parser (csvParser.js)                     │   │
│   │   - Client-Side Fallback Simulation Engine (mockData.js)            │   │
│   │   - Recharts SVG Visualization Components                           │   │
│   └──────────────────────────────────┬──────────────────────────────────┘   │
└──────────────────────────────────────┼──────────────────────────────────────┘
                                       │ HTTP / REST (Port 5000)
                                       │ JSON Payloads + CORS
┌──────────────────────────────────────┴──────────────────────────────────────┐
│                    SERVER TIER (Python 3.12 Flask Microservice)             │
│                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                       REST API Routing Layer                        │   │
│   │   GET /api/health           GET /api/historical-data                │   │
│   │   GET /api/sales-analysis   GET /api/models-benchmark               │   │
│   │   POST /api/forecast        GET /api/business-insights              │   │
│   └──────────────────────────────────┬──────────────────────────────────┘   │
│                                      │                                      │
│   ┌──────────────────────────────────┴──────────────────────────────────┐   │
│   │               Machine Learning Pipeline (ml_pipeline.py)            │   │
│   │   Stage 01: Ingestion & DataFrame Assembly                          │   │
│   │   Stage 02: Preprocessing (Median Imputation, IQR Bounds)           │   │
│   │   Stage 03: Feature Engineering (Lags, Rolling 3M/6M, Growth)       │   │
│   │   Stage 04: Scikit-Learn Models (Linear, Tree, Forest, Boosting)    │   │
│   │   Stage 05: Forecast Inference & Confidence Bounds (95%, 80%)       │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. 5-Stage System Pipeline Workflow

The core data lifecycle strictly executes in five progressive stages:

```
[ STAGE 01: Ingestion ]
  │  - Upload sample_sales_data.csv or stream 24-month historical series
  │  - Validate schemas (Order ID, Category, Region, Units, Revenue, Rating, Feedback)
  ▼
[ STAGE 02: Preprocessing ]
  │  - Median imputation for missing values
  │  - Statistical IQR outlier inspection (Lower: ₹45,750, Upper: ₹377,750)
  │  - Chronological 80/20 train-test partitioning
  ▼
[ STAGE 03: Feature Extraction ]
  │  - Calendar features: month_num (1..12), quarter (1..4), year
  │  - Autoregressive lags: Lag_1, Lag_2, Lag_3
  │  - Moving window smoothing: Rolling 3-Month and 6-Month averages
  ▼
[ STAGE 04: ML Predictive Modeling ]
  │  - Train 4 candidate models: Linear Regression, Decision Tree, Random Forest, Gradient Boosting
  │  - Compute evaluation metrics on holdout set: MAE, RMSE, MAPE, R²
  │  - Identify best-fit model (Gradient Boosting: 9.12% MAPE)
  ▼
[ STAGE 05: Predictive Dashboard & Decision Intelligence ]
     - Render historical series + projected forecast curves with confidence bands
     - Update Warehouse Inventory Runway & Stockout Early-Warning Radar
     - Power interactive "What-If" AI sandbox and Clearance Markdown Strategy
```

---

## 3. Data Flow Diagrams (DFD)

### 3.1 DFD Level 0 (Context Diagram)

```
                       User Action / CSV Upload
               ────────────────────────────────────────►
┌───────────┐                                            ┌─────────────────────────┐
│           │                                            │    Sales Forecasting    │
│ Business  │                                            │  & Business Analytics   │
│ Executive │                                            │         System          │
│  / User   │                                            │                         │
│           │◄───────────────────────────────────────────└─────────────────────────┘
              Dashboard KPIs, Forecasts, Charts, PDF Brief
```

### 3.2 DFD Level 1 (Macro Subsystem Flow)

```
[ User Input / CSV ] ──► ( 1.0 Data Ingestion & Validation )
                                    │
                               Clean Records
                                    ▼
                         ( 2.0 Preprocessing & IQR )
                                    │
                              Normalized DF
                                    ▼
                         ( 3.0 Feature Engineering )
                                    │
                             Feature Matrix X
                                    ▼
                         ( 4.0 ML Model Training & Inference )
                                    │
                         Predictions & Metrics
                                    ▼
                         ( 5.0 Decision Dashboard & Visualizer )
                                    │
                                    ▼
                         [ Rendered UI / PDF Brief ]
```

### 3.3 DFD Level 2 (Forecasting Subsystem Flow)

```
[ Feature Matrix X ] ──► ( 4.1 Chronological 80/20 Split )
                                 │
                 ┌───────────────┴───────────────┐
                 ▼                               ▼
          Training Set (X_train)          Testing Set (X_test)
                 │                               │
                 ▼                               │
      ( 4.2 Fit 4 Scikit-Learn Models )          │
                 │                               │
          Trained Estimators                     │
                 │                               ▼
                 └───────────────────────► ( 4.3 Predict on X_test )
                                                 │
                                           y_pred vs y_test
                                                 ▼
                                           ( 4.4 Calculate MAE, RMSE, MAPE, R² )
                                                 │
                                           Benchmark Results
                                                 ▼
                                           ( 4.5 Recursive Multi-Step Horizon Forecast )
                                                 │
                                           Future Forecast Array + Confidence Bounds
```

---

## 4. Frontend Component Architecture

The frontend follows an atomic, unidirectional data flow design:

```
App.jsx (React Router Provider)
├── Navbar.jsx (Theme Switcher, Breadcrumbs, Stage Indicator, PDF Print Trigger)
├── Sidebar.jsx (Workflow Navigation, Icon Badges, Active Route Highlights)
└── Pages (View Routing):
    ├── Dashboard.jsx
    │   ├── WorkflowPipeline.jsx
    │   ├── DemoBadge.jsx
    │   ├── KPICard.jsx (Revenue, Units, Profit, Forecast)
    │   ├── Inventory Health Radar (4 Supply Chain Risk Cards)
    │   └── Recharts Elements (AreaChart, PieChart, BarChart)
    ├── HistoricalData.jsx
    │   ├── CSV File Input & Dropzone
    │   ├── Preprocessing Checklist Card
    │   └── Filterable & Paginated Data Grid with Star Ratings
    ├── SalesAnalysis.jsx
    │   ├── Moving Average ComposedChart
    │   ├── Quarterly Seasonality BarChart
    │   ├── Top Products Ranking Table
    │   └── Clearance Markdown Strategy Controller (Preset Buttons & Price Strikethrough)
    ├── SalesForecasting.jsx
    │   ├── Forecast Parameter Controls (Horizon, Model, Confidence Level)
    │   ├── Interactive "What-If" AI Sandbox (Marketing, Discount, Festive Sliders)
    │   ├── Multi-Model Comparison Overlay ("Compare All 4 ML Models")
    │   └── Forecast Recharts Canvas (Historical Line, Prediction Line, Confidence Area)
    └── BusinessInsights.jsx
        ├── Categorized Strategic Recommendation Cards
        ├── Target vs Projected BarChart
        └── Portfolio Matrix Visualizer
```

---

## 5. Backend REST API Architecture

The server architecture implemented in `python_backend/server.py` is stateless and decoupled:

- **WSGI Layer:** Built on Flask 3.x, serving JSON responses.
- **CORS Handling:** Custom `@app.after_request` hook injects permissive CORS headers (`Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: GET, POST, OPTIONS`), supporting local cross-port communication from Vite (`localhost:5173`) to Flask (`localhost:5000`).
- **Resilience & Fallback:** The React client actively checks `GET /api/health`. If the Flask server is reachable, it uses live Scikit-Learn forecasts. If the Flask server is offline, the client seamlessly falls back to mathematical client simulation (`generateForecastData()`), guaranteeing zero UI crashes during presentations.

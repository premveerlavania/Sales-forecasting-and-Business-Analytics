# DATASET ANALYSIS & DATA ENGINEERING SPECIFICATION

This document details the structure, characteristics, preprocessing procedures, and feature engineering methodology applied to the commercial datasets in the **Sales Forecasting and Business Analytics System**.

---

## 1. Dataset Identification & Provenance

### 1.1 Dataset Files and Locations
1. **Primary Transactional Demonstration Dataset (CSV):**  
   - Location: `d:\new project\sample_sales_data.csv`  
   - Format: Comma-Separated Values (RFC 4180 standard)  
   - Storage Size: 1,968 bytes  
   - Primary Purpose: External file upload validation, schema parsing demonstration, and transactional data ingestion testing.
2. **Aggregated 24-Month Time-Series Dataset (JavaScript/Python):**  
   - JavaScript Location: `d:\new project\src\data\mockData.js` (`HISTORICAL_MONTHLY_SALES`)  
   - Python Location: `d:\new project\python_backend\ml_pipeline.py` (`get_default_sales_dataframe()`)  
   - Temporal Span: 24 continuous monthly intervals (January 1, 2023 – December 31, 2024)  
   - Primary Purpose: Time-series feature engineering, machine learning model training, hyperparameter tuning, and forecast evaluation.
3. **Granular Transactional Records Dataset:**  
   - Location: `d:\new project\src\data\mockData.js` (`INITIAL_SALES_RECORDS`)  
   - Volume: 30 curated transaction rows with customer ratings and sentiment text.  
   - Primary Purpose: Data grid display, multi-criteria filtering, search indexing, and CSV export.

### 1.2 Dataset Source Documentation
- **Source Status:** `[NOT FOUND IN PROJECT FILES - Documented as Synthetic Enterprise E-Commerce & Retail Sales Dataset modeled on Indian Multi-Channel Commercial Distribution]`.  
- **Context:** The dataset was synthesized based on realistic commercial retail parameters, exhibiting natural macroeconomic trends, category-specific seasonality, consumer price elasticity, product turnover decay, and authentic customer sentiment distributions.

---

## 2. Dataset Dimensions & Schema Specifications

### 2.1 File `sample_sales_data.csv` Structure
- **Total Records:** 10 transactional rows + 1 header row (11 lines total)
- **Total Columns:** 14 attributes

| Attribute Name | Inferred Data Type | Description & Domain Values | Sample Value |
|---|---|---|---|
| `id` | String / Alphanumeric | Unique Order Identifier (`TXN-2001` to `TXN-2010`) | `"TXN-2001"` |
| `date` | Date (YYYY-MM-DD) | Transaction Timestamp | `"2024-12-15"` |
| `product` | String | Commercial SKU Description | `"Ultra HD Smart 4K TV 55\""` |
| `category` | Categorical String | Product Vertical (`Electronics`, `Home Appliances`, `Furniture & Office`, `Fashion & Apparel`) | `"Electronics"` |
| `segment` | Categorical String | Customer Buying Segment (`Consumer`, `Corporate`, `Home Office`) | `"Consumer"` |
| `region` | Categorical String | Indian Distribution Territory (`North Zone`, `South Zone`, `East Zone`, `West Zone`, `Central Zone`) | `"North Zone"` |
| `units` | Integer | Volume of units ordered per transaction ($\ge 1$) | `12` |
| `price` | Float (₹) | Unit retail selling price before discount | `489.00` |
| `discount` | String / Percentage | Contractual or promotional discount percentage | `"10%"` |
| `total` | Float (₹) | Net invoice total: $\text{units} \times \text{price} \times (1 - \text{discount})$ | `5281.20` |
| `profit` | Float (₹) | Net operating profit contributed by the order | `1531.50` |
| `channel` | Categorical String | Fulfillment Channel (`Online Store`, `Retail Partner`, `Direct Dealer`, `Corporate B2B`) | `"Online Store"` |
| `rating` | Float (1.0–5.0) | Verified customer satisfaction rating | `4.8` |
| `feedback` | String | Qualitative customer text review snippet | `"Vibrant 4K HDR display and smooth Google TV UI"` |

---

### 2.2 Aggregated Monthly Dataset (`HISTORICAL_MONTHLY_SALES`)
- **Total Records:** 24 monthly intervals (Months 1–24)
- **Total Columns:** 7 attributes

| Column Name | Python Type | Statistical Role | Description & Summary Range |
|---|---|---|---|
| `month_str` | `object` / String | Temporal Identifier | Abbreviated month and year (`"Jan 23"` to `"Dec 24"`). |
| `time_index` | `int64` | Ordinal Feature | Continuous chronological integer sequence ($1, 2, \dots, 24$). |
| `actual_sales` | `int64` | **Target Variable ($y$)** | Monthly total revenue in Indian Rupees (₹142,000 – ₹379,230; Mean: ₹217,093). |
| `quantity_sold` | `int64` | Volume Feature | Total monthly physical units shipped (1,040 – 2,680 units; Total: 37,490 units). |
| `profit` | `int64` | Financial Metric | Monthly operating margin in Indian Rupees (₹34,080 – ₹102,390; Total: ₹1,377,740). |
| `avg_discount` | `float64` | Exogenous Variable | Weighted average discount applied across orders (7.0% – 17.0%; Peak in Nov/Dec). |
| `profit_margin_pct` | `float64` | Ratio Metric | Profitability ratio: $(\text{profit} / \text{actual\_sales}) \times 100$ (24.0% – 28.1%). |

---

## 3. Data Preprocessing & Cleaning Pipeline

The preprocessing stage (implemented in `python_backend/ml_pipeline.py` within `preprocess_sales_data()` and mirrored on the frontend in `src/pages/HistoricalData.jsx`) enforces data validation protocols:

```
[ Raw Sales Stream ] ➔ [ 1. Null Value Imputation ] ➔ [ 2. Outlier Detection (IQR) ] ➔ [ 3. Profit Margin Calculation ] ➔ [ 4. Preprocessing Report Generation ]
```

### 3.1 Missing Value Analysis and Imputation
- **Evaluation:** Evaluated across all 24 historical periods and 50 transactional records.
- **Null Count:** 0 missing values detected in the primary target variable (`actual_sales`) and unit prices.
- **Imputation Strategy:** The codebase implements median imputation for numerical features:
  $$\hat{y}_{\text{missing}} = \text{Median}(y_{\text{observed}})$$
  Median imputation is chosen over mean imputation because it is robust against holiday revenue spikes. For categorical fields, mode imputation is enforced.

### 3.2 Outlier Detection via the Interquartile Range (IQR) Method
To distinguish genuine holiday demand surges from corrupted data entries, the system computes non-parametric IQR boundaries:
1. First Quartile ($Q_1$, 25th percentile): ₹170,250
2. Third Quartile ($Q_3$, 75th percentile): ₹253,250
3. Interquartile Range ($\text{IQR} = Q_3 - Q_1$): ₹83,000
4. Lower Outer Bound ($Q_1 - 1.5 \times \text{IQR}$): ₹45,750
5. Upper Outer Bound ($Q_3 + 1.5 \times \text{IQR}$): ₹377,750

**Observation:** December 2024 sales reached **₹379,230**, slightly crossing the upper threshold by ₹1,480. Rather than truncating or deleting this value, the pipeline flags it as an authentic seasonal holiday surge (Q4 festival shopping cycle).

### 3.3 Deduplication & Schema Sanitization
- **Duplicate Records Removed:** 0 duplicate primary keys in the monthly dataset. In client-side CSV parsing (`src/utils/csvParser.js`), duplicate order IDs are detected and indexed with progressive fallback sequences (`TXN-UP1001`, `TXN-UP1002`).

---

## 4. Feature Engineering Methodology

To prepare raw time-series data for machine learning regression models, `extract_features()` in `python_backend/ml_pipeline.py` constructs a multi-dimensional feature space:

```
Raw Series (actual_sales) ➔ Calendar Extraction ➔ Autoregressive Lags (t-1, t-2, t-3) ➔ Rolling Window Smoothing (3M, 6M) ➔ Growth Velocity (%)
```

### 4.1 Feature Formulations and Descriptions

1. **Calendar Features:**
   - `month_num`: Cyclic month of the year ($1 \le m \le 12$):
     $$m = ((\text{time\_index} - 1) \pmod{12}) + 1$$
   - `quarter`: Business fiscal quarter ($1 \le q \le 4$):
     $$q = \lfloor (m - 1) / 3 \rfloor + 1$$
   - `year`: Fiscal reporting year ($2023$ if $\text{time\_index} \le 12$, else $2024$).

2. **Autoregressive Lagged Sales:**
   Captures autoregressive memory and temporal momentum:
   - $\text{Lag}_1 = y_{t-1}$ (Sales from preceding month)
   - $\text{Lag}_2 = y_{t-2}$ (Sales from 2 months prior)
   - $\text{Lag}_3 = y_{t-3}$ (Quarterly historical anchor)
   *Note:* Initial missing lags for indices 1, 2, and 3 are backfilled (`bfill()`) using the earliest valid observation.

3. **Rolling Moving Average Features:**
   Smooths short-term noise to isolate underlying baseline momentum:
   - `rolling_avg_3m`: 3-month simple moving average:
     $$\text{SMA}_3(t) = \frac{1}{3} \sum_{i=0}^{2} y_{t-i}$$
   - `rolling_avg_6m`: 6-month semi-annual moving average:
     $$\text{SMA}_6(t) = \frac{1}{6} \sum_{i=0}^{5} y_{t-i}$$

4. **Period-over-Period Growth Velocity:**
   Measures acceleration or deceleration of sales:
   $$\text{growth\_pct}_t = \left(\frac{y_t - y_{t-1}}{y_{t-1}}\right) \times 100\%$$

---

## 5. Training and Testing Partitioning (Train-Test Split)

To evaluate model generalizability on unseen data without lookahead bias, the dataset is split chronologically:

- **Partitioning Principle:** Strict chronological holdout (No random shuffling). Random cross-validation is avoided because it causes data leakage in time-series forecasting.
- **Split Ratio:** 80% Training Set, 20% Testing Set
  - **Training Holdout:** Months 1 through 19 (January 2023 – July 2024, 19 observations)
  - **Testing Holdout:** Months 20 through 24 (August 2024 – December 2024, 5 observations)
- **Feature Matrix ($X$):** Columns `['time_index', 'month_num', 'quarter', 'lag_1', 'lag_2', 'rolling_avg_3m']`
- **Target Vector ($y$):** Column `'actual_sales'`

---

## 6. Dataset Limitations

1. **Macro Sample Size:** The aggregated historical series consists of 24 monthly data points. While sufficient for statistical regression and baseline tree ensembles, it is too small for deep learning architectures (e.g., LSTM, GRU, Temporal Fusion Transformers) which typically require thousands of continuous intervals.
2. **Exogenous Economic Indicators:** The dataset does not incorporate external macro variables such as inflation indices (CPI), fuel price fluctuations, competitor pricing streams, or regional weather disruptions.
3. **Synthetic Baseline:** While calibrated against realistic commercial distributions, the records are synthesized for academic prototyping rather than streamed from a live enterprise ERP database.

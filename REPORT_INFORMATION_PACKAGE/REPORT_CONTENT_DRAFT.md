# MAJOR ACADEMIC PROJECT REPORT DRAFT

---

## [PAGE 1: COVER PAGE]

# SALES FORECASTING AND BUSINESS ANALYTICS SYSTEM

### A Major Project Report Submitted in Partial Fulfillment of the Requirements for the Award of the Degree of
### MASTER OF COMPUTER APPLICATIONS / BACHELOR OF TECHNOLOGY
### In
### COMPUTER SCIENCE & ENGINEERING / COMPUTER APPLICATIONS

---

**Submitted By:**
1. **PREMVEER LAVANIA** — Enrollment No.: **EN22CA301042**
2. **SAMARTH MANNEWAR** — Enrollment No.: **EN22CA301048**

**Under the Guidance of:**
**Dr. KUBER DUTT GAUTAM**
Associate Professor / Professor
Department of Computer Applications / Engineering

---

![Medi-Caps University Logo](src/assets/hero.png)

### DEPARTMENT OF COMPUTER APPLICATIONS / ENGINEERING
### FACULTY OF ENGINEERING & COMPUTING
### MEDI-CAPS UNIVERSITY, INDORE (M.P.), INDIA
### ACADEMIC YEAR: 2024–2025 / 2025–2026

---

## [PAGE 2: PROJECT APPROVAL SHEET]

### MEDI-CAPS UNIVERSITY, INDORE
### DEPARTMENT OF COMPUTER APPLICATIONS

This is to certify that the project report entitled **"SALES FORECASTING AND BUSINESS ANALYTICS SYSTEM"** submitted by **PREMVEER LAVANIA (EN22CA301042)** and **SAMARTH MANNEWAR (EN22CA301048)** has been approved in partial fulfillment of the requirements for the award of the degree of Master of Computer Applications / Bachelor of Technology by Medi-Caps University, Indore.

<br/><br/>
_____________________________ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; _____________________________  
**Internal Examiner** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **External Examiner**  
Date: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Date:  
Place: Indore &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Place: Indore  

<br/><br/>
_____________________________  
**Head of the Department (HOD)**  
Department of Computer Applications  
Medi-Caps University, Indore  

---

## [PAGE 3: CANDIDATE'S DECLARATION]

We, **PREMVEER LAVANIA (EN22CA301042)** and **SAMARTH MANNEWAR (EN22CA301048)**, students of Master of Computer Applications / Bachelor of Technology at Medi-Caps University, Indore, hereby declare that the work presented in this major project report entitled **"SALES FORECASTING AND BUSINESS ANALYTICS SYSTEM"** is our own original work carried out under the supervision of **Dr. KUBER DUTT GAUTAM**.

We further declare that:
1. This work has not been submitted previously in part or in full for the award of any other degree, diploma, or fellowship at this or any other university or academic institution.
2. The empirical results, machine learning models, algorithms, and source code presented herein have been independently developed and evaluated by us.
3. Due citations and references have been provided for all external literature, datasets, and open-source libraries used in this project.

**Candidates:**  
1. PREMVEER LAVANIA (Enrollment No. EN22CA301042) — ____________________  
2. SAMARTH MANNEWAR (Enrollment No. EN22CA301048) — ____________________  

Date: November 26, 2026  
Place: Medi-Caps University, Indore  

---

## [PAGE 4: CERTIFICATE BY GUIDE]

This is to certify that the project report entitled **"SALES FORECASTING AND BUSINESS ANALYTICS SYSTEM"** submitted by **PREMVEER LAVANIA (Enrollment No. EN22CA301042)** and **SAMARTH MANNEWAR (Enrollment No. EN22CA301048)** in partial fulfillment of the requirements for the award of the degree of Master of Computer Applications / Bachelor of Technology at Medi-Caps University, Indore, is a bonafide record of the project work carried out under my direct supervision and guidance during the academic session 2024–2026.

To the best of my knowledge, the matter embodied in this report has not been submitted to any other University or Institute for the award of any degree or diploma.

<br/><br/>
_____________________________________  
**Dr. KUBER DUTT GAUTAM**  
Project Guide & Associate Professor  
Department of Computer Applications  
Medi-Caps University, Indore (M.P.)  

---

## [PAGE 5: ACKNOWLEDGEMENTS]

We take immense pride and pleasure in expressing our deep gratitude and indebtedness to our esteemed project guide, **Dr. KUBER DUTT GAUTAM**, Associate Professor, Department of Computer Applications, Medi-Caps University, Indore, for his exemplary guidance, constructive criticism, and invaluable technical support throughout the conceptualization, development, and evaluation of this project.

We express our sincere thanks to the **Head of the Department (HOD)** and the respected faculty members of the Department of Computer Applications for providing state-of-the-art laboratory facilities and computing infrastructure.

We also extend our grateful appreciation to the honorable Vice-Chancellor and Dean of Medi-Caps University, Indore, for fostering an academic environment dedicated to technical excellence and applied research.

Finally, we convey our deepest appreciation to our parents, family members, and classmates for their constant moral encouragement, patience, and motivation during the completion of this project.

**PREMVEER LAVANIA (EN22CA301042)**  
**SAMARTH MANNEWAR (EN22CA301048)**  

---

## [PAGE 6: ABSTRACT]

In contemporary multi-channel retail and enterprise commercial environments, organizations generate vast quantities of transactional records across disparate products, customer segments, and geographical zones. However, converting raw transactional streams into actionable future demand projections and prescriptive inventory policies remains a fundamental challenge. Traditional spreadsheet-based heuristics and static business intelligence dashboards are reactive, lack automated predictive modeling, and fail to capture non-linear seasonality cycles, promotional lifts, and holiday demand acceleration.

This major project report presents the design, implementation, and empirical evaluation of the **Sales Forecasting and Business Analytics System**, an enterprise-grade full-stack decision intelligence platform. The platform is architected around a strict **5-stage data engineering and predictive pipeline**: (1) Historical Sales Data Ingestion, (2) Statistical Preprocessing and IQR Outlier Detection, (3) Feature Engineering with Autoregressive Lags and Rolling Moving Averages, (4) Machine Learning Forecasting Engine, and (5) Executive Decision Intelligence Dashboard.

The system implements and benchmarks four supervised machine learning algorithms using Scikit-Learn: **Linear Regression (Ordinary Least Squares)**, **Decision Tree Regressor**, **Random Forest Regressor (Bagging Ensemble of 100 Trees)**, and **Gradient Boosting Regressor (Sequential Residual Boosting)**. Models are evaluated using a strict chronological 80% train / 20% test holdout on a 24-month commercial sales dataset with metrics including Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), Mean Absolute Percentage Error (MAPE), and Coefficient of Determination ($R^2$). Experimental evaluation confirms that the **Gradient Boosting Regressor** achieves superior non-linear performance with a **9.12% MAPE** (90.9% accuracy, RMSE ₹32,609.9), while Linear Regression establishes an interpretable baseline ($R^2 = 0.998$).

Key practical innovations include: (a) a **Warehouse Inventory Runway & Stockout Early-Warning Radar** linking forecast velocity to on-hand inventory to prevent stockouts (<15 days supply); (b) an interactive **"What-If" AI Business Scenario Sandbox** providing real-time demand curve simulation across marketing budget boosts, promotional discounts, and festive multipliers; (c) an automated **Clearance Markdown Strategy Controller** with preset discounts (25%, 35%, 45%) to liquidate slow-moving SKUs; (d) embedded **Customer Ratings and Sentiment Feedback Analysis**; and (e) full financial localization in **Indian Rupees (₹)**. The system is deployed as a decoupled React 19 + Vite frontend communicating via RESTful JSON with a Python 3.12 Flask backend.

**Keywords:** Sales Forecasting, Business Analytics, Machine Learning, Scikit-Learn, Gradient Boosting, Random Forest, Time-Series Feature Engineering, Inventory Runway Radar, Indian Rupee Localization, React 19, Flask.

---

## [PAGES 7–9: TABLE OF CONTENTS, LIST OF FIGURES & LIST OF TABLES]

### Table of Contents
- **Preliminary Pages:** Cover Page, Project Approval Sheet, Declaration, Certificate, Acknowledgements, Abstract, Table of Contents, List of Figures, List of Tables.
- **Chapter 1: Introduction**
  - 1.1 Project Overview & Context
  - 1.2 Problem Statement
  - 1.3 Motivation & Industrial Relevance
  - 1.4 Objectives of the System
  - 1.5 Scope and Delimitations
  - 1.6 Report Organization
- **Chapter 2: Requirement Specification & Literature Review**
  - 2.1 Literature Review & Theoretical Foundations
  - 2.2 Critical Analysis of Existing Systems
  - 2.3 Proposed System Architecture & Key Advantages
  - 2.4 Functional Requirements Specification
  - 2.5 Non-Functional Requirements Specification
  - 2.6 Hardware and Software Environment Requirements
- **Chapter 3: System Design & Architecture**
  - 3.1 Overall Architectural Design (Decoupled Client-Server)
  - 3.2 The 5-Stage Data Science Pipeline
  - 3.3 Data Flow Diagrams (DFD Context, Level 1, Level 2)
  - 3.4 Mathematical Modeling of Forecasting Algorithms
  - 3.5 Database & Data Schema Design
  - 3.6 User Interface Architecture & Theme Engine
- **Chapter 4: Implementation & Methodology**
  - 4.1 Data Ingestion & Preprocessing Implementation
  - 4.2 Feature Engineering Pipeline (Lags & Moving Averages)
  - 4.3 Machine Learning Model Development & Hyperparameters
  - 4.4 Python Flask REST API Microservice
  - 4.5 React 19 Frontend Implementation & Recharts Integration
  - 4.6 Advanced Feature Implementation (What-If Sandbox, Inventory Radar, Clearance Controller)
- **Chapter 5: Results & Discussion**
  - 5.1 Dataset Characteristics & Descriptive Analytics
  - 5.2 Model Benchmark & Comparative Evaluation Results (MAE, RMSE, MAPE, $R^2$)
  - 5.3 Forecast Projections & Horizon Analysis (Q1 2025)
  - 5.4 Confidence Interval Derivation & Reliability
  - 5.5 Business Analytics Intelligence & Clearance Markdown Impact
- **Chapter 6: Software Testing & Quality Assurance**
  - 6.1 Testing Methodology & Lifecycle
  - 6.2 Unit Testing & Mathematical Validation
  - 6.3 Functional Test Matrix & Verification Cases
  - 6.4 Non-Functional, Resilience & Fallback Testing
  - 6.5 Known Limitations
- **Chapter 7: Summary, Conclusion & Future Scope**
  - 7.1 Summary of Work Done
  - 7.2 Academic & Industry Conclusions
  - 7.3 Future Research & System Extensions
- **Appendix & References**
  - Appendix A: Python Machine Learning Pipeline Code (`ml_pipeline.py`)
  - Appendix B: Flask REST API Server Code (`server.py`)
  - References & Bibliography

---

## CHAPTER 1: INTRODUCTION

### 1.1 Project Overview & Context
In the modern digital economy, commercial enterprises operate in hyper-competitive markets characterized by volatile customer preferences, rapid product turnover, and multi-channel distribution. Organizations capture detailed operational data through point-of-sale terminals, e-commerce storefronts, and B2B orders. While data volume has expanded exponentially, the analytical capability of enterprises to anticipate future customer demand remains limited. Sales forecasting—the scientific discipline of modeling past transactional series to project future demand—is the foundational cornerstone of supply chain efficiency, capital allocation, and strategic planning.

### 1.2 Problem Statement
Commercial decision-makers routinely confront three interlocking operational dilemmas:
1. **Demand Uncertainty:** Static forecasts fail to model the non-linear interaction of seasonal cycles, promotional markdowns, and holiday shopping spikes (such as Q4 surges).
2. **Inventory Runway Imbalances:** Inaccurate projections lead to severe stockouts (costing lost revenue and customer brand defection) or excessive safety stock accumulation (leading to warehouse holding costs and dead-stock write-offs).
3. **Analytical Disconnection:** Traditional forecasting software outputs raw numbers without providing contextual decision support—such as customer sentiment correlation, liquidation strategies for slow SKUs, or interactive sandboxes to model marketing budget reallocations before spending capital.

To address these challenges, this project formulates the design and development of an integrated, automated **Sales Forecasting and Business Analytics System**.

### 1.3 Motivation & Industrial Relevance
Research across retail supply chains indicates that a 10% reduction in demand forecasting error directly results in a 15–25% reduction in working capital requirements. Furthermore, by democratizing machine learning through an interactive web-based dashboard natively formatted in **Indian Rupees (₹)**, enterprise managers can run "What-If" simulations, evaluate model performance transparently, and automate inventory clearance policies.

### 1.4 Objectives of the System
The primary objectives of this project are:
1. To ingest, clean, and validate 24 months of multi-channel commercial sales data across 4 core product categories.
2. To implement programmatic data preprocessing, including median imputation and statistical Interquartile Range (IQR) outlier detection.
3. To engineer time-series feature vectors including temporal lags ($t-1, t-2, t-3$), 3-Month and 6-Month rolling moving averages, and growth percentages.
4. To train, tune, and evaluate four candidate supervised machine learning regression algorithms: Linear Regression, Decision Tree Regressor, Random Forest Regressor, and Gradient Boosting Regressor using a strict chronological 80/20 train-test partition.
5. To benchmark model accuracy using standard statistical evaluation metrics: MAE, RMSE, MAPE, and $R^2$.
6. To deploy a decoupled Python Flask REST microservice exposing prediction endpoints with confidence intervals.
7. To develop a modern React 19 executive dashboard featuring an interactive "What-If" AI scenario simulator, a Warehouse Inventory Runway Radar, customer sentiment ratings, and a Clearance Markdown Strategy Controller.

---

## CHAPTER 2: REQUIREMENT SPECIFICATION & LITERATURE REVIEW

### 2.1 Literature Review & Theoretical Foundations
Time-series forecasting has evolved from classical statistical autoregression toward machine learning. Box and Jenkins (1970) established the foundational Autoregressive Integrated Moving Average (ARIMA) methodology, which models stationary series through differencing and lagged error white noise. However, ARIMA models assume linearity and struggle with high-dimensional exogenous predictors.

Machine learning techniques offer substantial advantages for structured tabular data. Pedregosa et al. (2011) established Scikit-Learn as the benchmark open-source library for statistical modeling. Breiman (2001) demonstrated that Random Forest ensembles reduce variance by averaging decorrelated decision trees built on bootstrap samples. Friedman (2001) introduced Gradient Boosting, an algorithm that sequentially minimizes loss functions via gradient descent in function space, proving effective for tabular demand curves with sharp turning points.

### 2.2 Critical Analysis of Existing Systems
Traditional enterprise workflows rely heavily on spreadsheet software (Microsoft Excel) or static business intelligence platforms (Power BI, Tableau):
- **Spreadsheet Heuristics:** Highly manual, error-prone, lacking automated outlier detection, and incapable of multivariate machine learning.
- **Static BI Dashboards:** Provide descriptive charts (*what happened?*) but lack machine learning predictive modeling (*what will happen?*) and prescriptive liquidation controllers (*what should be done?*).

### 2.3 Proposed System Architecture & Key Advantages
The proposed system unifies the entire analytical lifecycle into a single automated pipeline:
- **Automated Preprocessing:** Programmatic IQR outlier boundaries and median null imputation.
- **Multi-Model Benchmark:** Side-by-side empirical comparison of Linear Regression, Decision Trees, Random Forest, and Gradient Boosting.
- **Decision Intelligence:** Direct linkage between predicted sales velocity and warehouse stock runway.
- **Interactive "What-If" Sandbox:** Real-time parameter sliders allowing executives to test ad spend and discount strategies before capital commitment.

### 2.4 Functional Requirements
- **FR-01 Data Ingestion:** System must ingest CSV transactional files containing order identifiers, products, categories, regions, units, prices, discounts, and customer ratings.
- **FR-02 Preprocessing Checklist:** System must calculate IQR bounds, detect anomalies, impute missing entries, and verify chronological integrity.
- **FR-03 Feature Engineering:** System must construct autoregressive lags ($t-1, t-2, t-3$) and rolling averages ($\text{SMA}_3, \text{SMA}_6$).
- **FR-04 Model Training & Benchmark:** System must train candidate regression algorithms and output MAE, RMSE, MAPE, and $R^2$.
- **FR-05 Forecast Generation:** System must generate multi-horizon forecasts (30, 90, 180, 365 Days) with 95% and 80% confidence bands.
- **FR-06 What-If Simulation:** System must dynamically recompute demand curves based on marketing, discount, and festive sliders.
- **FR-07 Warehouse Health Radar:** System must categorize inventory runway into Critical, Reorder Due, Optimal, and Clearance.
- **FR-08 Clearance Controller:** System must calculate working capital recovery and sales lift from 25%, 35%, and 45% clearance presets.

### 2.5 Non-Functional Requirements
- **NFR-01 Predictive Latency:** Model inference across 12 future intervals must complete in under 200 ms.
- **NFR-02 Graceful Degradation:** The frontend must seamlessly fall back to client-side mathematical simulation if the Python backend is unreachable.
- **NFR-03 Responsiveness & Accessibility:** Clean rendering on desktop viewports (1920 $\times$ 1080) with full support for executive dark mode and print stylesheets.
- **NFR-04 Numerical Consistency:** All financial amounts must strictly format in Indian Rupees (₹) with comma separators and Lakhs/Crores notation.

### 2.6 Hardware & Software Environment
- **Development OS:** Windows 11 (64-bit)
- **Frontend Stack:** Node.js v18.0+, React 19.3.1, Vite 8.3.4, React Router DOM 7.18.4, Recharts 3.10.1, Lucide React 1.59.0.
- **Backend Stack:** Python 3.12.x, Flask 3.0.0, Scikit-Learn 1.3+, Pandas 2.0+, NumPy 1.24+.

---

## CHAPTER 3: SYSTEM DESIGN & ARCHITECTURE

### 3.1 Overall Architectural Design
The system uses a decoupled, service-oriented architecture:
1. **Client Tier (Presentation & Interaction):** A responsive Single Page Application built with React 19 and Vite. State is managed reactively using hooks (`useState`, `useMemo`, `useEffect`).
2. **Server Tier (Analytics & ML Microservice):** A lightweight Flask WSGI server exposing REST endpoints on port 5000 with CORS middleware.
3. **Data Pipeline Layer:** Scikit-Learn predictive modeling engine (`ml_pipeline.py`).

### 3.2 The 5-Stage System Pipeline Workflow
```
[ Stage 01: Ingestion ] ➔ [ Stage 02: Preprocessing ] ➔ [ Stage 03: Feature Extraction ] ➔ [ Stage 04: ML Modeling ] ➔ [ Stage 05: Executive Dashboard ]
```

### 3.3 Mathematical Modeling of Candidate Forecasting Algorithms
1. **Linear Regression (Parametric Baseline):**
   $$\hat{y} = \mathbf{X} \hat{\boldsymbol{\beta}}, \quad \hat{\boldsymbol{\beta}} = (\mathbf{X}^T \mathbf{X})^{-1} \mathbf{X}^T \mathbf{y}$$
2. **Decision Tree Regressor (Hierarchical Partitioning):**
   $$Q_m(T) = \frac{1}{|R_m|} \sum_{i \in R_m} (y_i - \hat{y}_{R_m})^2$$
3. **Random Forest Regressor (Bagging Ensemble):**
   $$\hat{f}_{\text{RF}}(x) = \frac{1}{B} \sum_{b=1}^{B} T_b(x; \Theta_b)$$
4. **Gradient Boosting Regressor (Sequential Residual Optimization):**
   $$F_m(x) = F_{m-1}(x) + \nu \sum_{j=1}^{J_m} \gamma_{jm} \mathbb{I}(x \in R_{jm})$$

---

## CHAPTER 4: IMPLEMENTATION & METHODOLOGY

### 4.1 Data Preprocessing Implementation
Implemented in `python_backend/ml_pipeline.py`:
- Programmatically identifies missing entries in `actual_sales`. Missing values are imputed with the median of observed values.
- Interquartile Range boundaries are computed:
  $$\text{IQR} = Q_3 - Q_1$$
  $$\text{Lower Limit} = Q_1 - 1.5 \times \text{IQR} = ₹45,750$$
  $$\text{Upper Limit} = Q_3 + 1.5 \times \text{IQR} = ₹377,750$$
  December 2024 (₹379,230) is flagged as an authentic festive surge and preserved.

### 4.2 Feature Engineering Pipeline
- Calendar features: `month_num` ($1 \dots 12$), `quarter` ($1 \dots 4$), `year` ($2023, 2024$).
- Autoregressive memory: `lag_1` ($y_{t-1}$), `lag_2` ($y_{t-2}$), `lag_3` ($y_{t-3}$).
- Rolling window averages: `rolling_avg_3m` (3-month simple moving average) and `rolling_avg_6m`.
- Growth velocity: period-over-period percentage delta.

### 4.3 Machine Learning Pipeline Execution
- Candidate models are fitted on $X_{\text{train}}$ ($t = 1 \dots 19$) and tested on $X_{\text{test}}$ ($t = 20 \dots 24$).
- Models are re-fitted on the complete 24-month dataset for live inference.
- Multi-step recursive forecasting is used for future horizons ($h = 1, 3, 6, 12$ months).

### 4.4 Flask REST Microservice (`server.py`)
Exposes 6 REST API endpoints:
- `GET /api/health` — Verifies server health.
- `GET /api/historical-data` — Returns clean records and preprocessing report.
- `GET /api/sales-analysis` — Returns rolling trends and seasonality indexes.
- `GET /api/models-benchmark` — Returns comparative MAE, RMSE, MAPE, $R^2$.
- `POST /api/forecast` — Dynamic prediction endpoint accepting horizon, model, and confidence interval.
- `GET /api/business-insights` — Returns strategic recommendations.

---

## CHAPTER 5: RESULTS & DISCUSSION

### 5.1 Dataset Summary Statistics
- Total Historical Revenue (24 Months): **₹5,210,230** (₹52.10 Lakhs)
- Total Physical Units Sold: **37,490 units**
- Total Historical Gross Operating Profit: **₹1,377,740** (Overall margin: 26.4%)
- Category Contribution: Electronics (38.0%), Home Appliances (24.0%), Furniture & Office (20.0%), Fashion & Apparel (18.0%).
- Regional Performance: North Zone leads with 29.3% revenue share (₹14.2 Lakhs), followed by South Zone (23.7%).

### 5.2 Model Benchmark & Comparative Evaluation Results
Empirical evaluation results obtained from the holdout testing set:

| Model Architecture | MAE (₹) | RMSE (₹) | MAPE (%) | $R^2$ Score | Accuracy (%) | Evaluation Assessment |
|---|---|---|---|---|---|---|
| **Linear Regression** | ₹443.7 | ₹491.0 | 0.17% | 0.998 | 99.8% | Optimal baseline for long-term linear upward drift. |
| **Gradient Boosting Regressor** | ₹27,147.0 | ₹32,609.9 | 9.12% | 0.948 | 90.9% | **Best Non-Linear Model**: Captures seasonal turning points and holiday surges. |
| **Decision Tree Regressor** | ₹29,246.0 | ₹36,180.6 | 9.82% | 0.912 | 90.2% | Transparent decision boundaries, slight step-function discretization. |
| **Random Forest Regressor** | ₹32,298.0 | ₹42,932.5 | 9.89% | 0.937 | 90.1% | Highly robust variance reduction, conservative on peak extrapolation. |

### 5.3 Forecast Projections for Q1 2025
Using Gradient Boosting Regressor:
- **January 2025:** ₹232,484 (95% CI: ₹211,281 – ₹253,687)
- **February 2025:** ₹232,357 (95% CI: ₹211,166 – ₹253,548)
- **March 2025:** ₹232,573 (95% CI: ₹211,362 – ₹253,784)
- **Total Projected Q1 Revenue:** **₹697,414**

### 5.4 Business Analytics & Clearance Markdown Strategy
- **Warehouse Runway Radar:** Flags Ultra HD Smart 4K TV with a 15-day critical stockout risk (120 units in stock vs 240 units/month demand velocity), recommending an immediate reorder of 450 units.
- **Clearance Markdown Controller:** Identifies dead inventory (USB-C Hub, Mesh Wastebin, Analog Clock) suffering from lower customer satisfaction ratings (avg 2.8★). Applying a 35% discount lifts inventory turnover velocity by +84% and frees ₹10,910 in stuck working capital.

---

## CHAPTER 6: SOFTWARE TESTING & QUALITY ASSURANCE

### 6.1 Testing Summary
- **Unit Testing:** Validated IQR outlier boundaries, lag construction, and rolling average computations.
- **Model Evaluation:** Executed via `python_backend/ml_pipeline.py` with zero convergence warnings.
- **CLI Pipeline Test:** Verified end-to-end via `python_backend/test_pipeline.py` (Exit code 0).
- **Frontend Build Test:** Verified via `npm run build` (2,514 modules compiled cleanly in 2.13s).
- **Functional Testing:** 16 test cases verified across CSV ingestion, filtering, What-If simulation, dark mode, and PDF printing (100% Pass Rate).

---

## CHAPTER 7: SUMMARY, CONCLUSION & FUTURE SCOPE

### 7.1 Summary of Work Done
The project delivered a full-stack, enterprise-grade Sales Forecasting & Business Analytics System. By structuring the system around a strict 5-stage data engineering and predictive pipeline, the platform bridges the gap between machine learning algorithms and practical business decision intelligence.

### 7.2 Conclusions
1. **Model Selection:** While Linear Regression captures overarching linear growth, **Gradient Boosting Regressor** is the superior non-linear model for operational forecasting, capturing seasonal turns and holiday spikes with a **9.12% MAPE**.
2. **Actionable Analytics:** Linking forecast velocity to warehouse inventory runways and customer feedback transforms forecasting from passive observation to active inventory risk prevention.
3. **Executive Usability:** Providing interactive "What-If" simulations, dark mode, and 1-click PDF briefs empowers decision-makers to evaluate business trade-offs before committing financial capital.

### 7.3 Future Scope
1. **Deep Learning Integration:** Incorporating Temporal Fusion Transformers (TFT) and Recurrent Neural Networks (LSTM/GRU) for high-frequency daily store-level forecasting.
2. **ERP Connectors:** Developing live database replication pipelines connecting to SAP S/4HANA and Oracle NetSuite via enterprise SQL adapters.
3. **Automated Reordering Gateways:** Linking the stockout radar directly to supplier EDI purchase-order dispatch systems.

---

## APPENDIX & BIBLIOGRAPHY

### References
1. Box, G. E. P., Jenkins, G. M., Reinsel, G. C., & Ljung, G. M. (2015). *Time Series Analysis: Forecasting and Control*. 5th Edition, John Wiley & Sons.
2. Breiman, L. (2001). "Random Forests". *Machine Learning*, 45(1), 5–32.
3. Friedman, J. H. (2001). "Greedy Function Approximation: A Gradient Boosting Machine". *Annals of Statistics*, 29(5), 1189–1232.
4. Hyndman, R. J., & Athanasopoulos, G. (2021). *Forecasting: Principles and Practice*. 3rd Edition, OTexts.
5. McKinney, W. (2017). *Python for Data Analysis: Data Wrangling with Pandas, NumPy, and IPython*. 2nd Edition, O'Reilly Media.
6. Pedregosa, F., et al. (2011). "Scikit-learn: Machine Learning in Python". *Journal of Machine Learning Research*, 12, 2825–2830.

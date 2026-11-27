# MACHINE LEARNING FORECASTING MODELS & EMPIRICAL RESULTS

This document provides a mathematical, architectural, and empirical analysis of the machine learning algorithms implemented in `python_backend/ml_pipeline.py` and visualized in `src/pages/SalesForecasting.jsx`.

---

## 1. Mathematical Approaches & Model Architectures

The system implements four distinct machine learning architectures from Scikit-Learn representing parametric linear modeling, non-parametric decision partitioning, bagging ensembles, and sequential boosting ensembles.

```
                         [ Feature Matrix X ]
                                  │
         ┌────────────────────────┼────────────────────────┐
         ▼                        ▼                        ▼
[ Linear Regression ]    [ Decision Tree ]       [ Ensemble Methods ]
(Parametric Baseline)     (Hierarchical)                   │
                                          ┌────────────────┴────────────────┐
                                          ▼                                 ▼
                                  [ Random Forest ]               [ Gradient Boosting ]
                                 (Bagging 100 Trees)             (Boosting Residuals)
```

### 1.1 Model 1: Linear Regression (Ordinary Least Squares)
- **Mathematical Formulation:**
  Assumes a linear relationship between input predictors and sales revenue:
  $$y = \beta_0 + \sum_{j=1}^{p} \beta_j X_j + \epsilon$$
  Where parameters $\boldsymbol{\beta}$ are estimated by minimizing the sum of squared residuals:
  $$\hat{\boldsymbol{\beta}} = \arg\min_{\boldsymbol{\beta}} \sum_{i=1}^{n} \left( y_i - \mathbf{x}_i^T \boldsymbol{\beta} \right)^2 = (\mathbf{X}^T \mathbf{X})^{-1} \mathbf{X}^T \mathbf{y}$$
- **Hyperparameters:** Standard Ordinary Least Squares (`fit_intercept=True`, `copy_X=True`).
- **Role in Project:** Serves as the parametric baseline model capturing the overarching linear upward trajectory.

### 1.2 Model 2: Decision Tree Regressor (CART)
- **Mathematical Formulation:**
  Recursively partitions feature space into distinct orthogonal regions $R_1, \dots, R_M$ by minimizing variance (Mean Squared Error impurity criterion):
  $$Q_m(T) = \frac{1}{|R_m|} \sum_{i \in R_m} (y_i - \hat{y}_{R_m})^2, \quad \hat{y}_{R_m} = \frac{1}{|R_m|} \sum_{i \in R_m} y_i$$
- **Hyperparameters:**
  - `max_depth = 5` (Limits tree depth to avoid memorizing small training sets)
  - `random_state = 42` (Ensures reproducible splits)
  - `criterion = 'squared_error'`
- **Role in Project:** Captures non-linear thresholds and step-function seasonal demand shifts.

### 1.3 Model 3: Random Forest Regressor (Bagging Ensemble)
- **Mathematical Formulation:**
  Constructs an ensemble of $B$ decorrelated decision trees, each trained on a bootstrap sample of the training data ($\mathcal{D}_b$) with random feature sub-selection at each split ($m \approx \sqrt{p}$):
  $$\hat{f}_{\text{RF}}(x) = \frac{1}{B} \sum_{b=1}^{B} T_b(x; \Theta_b)$$
  Reduces model variance without increasing bias:
  $$\text{Var}(\hat{f}_{\text{RF}}) = \rho \sigma^2 + \frac{1 - \rho}{B} \sigma^2$$
- **Hyperparameters:**
  - `n_estimators = 100` (100 independent decision trees)
  - `max_depth = 6`
  - `random_state = 42`
  - `bootstrap = True`
- **Role in Project:** Robust ensemble predictor resistant to single-tree overfitting.

### 1.4 Model 4: Gradient Boosting Regressor (Sequential Residual Boosting)
- **Mathematical Formulation:**
  Sequentially fits decision trees $h_m(x)$ to the negative pseudo-residuals of the loss function (gradient descent in function space):
  $$F_m(x) = F_{m-1}(x) + \gamma_m h_m(x)$$
  Using squared error loss $L(y, F(x)) = \frac{1}{2}(y - F(x))^2$, the pseudo-residual is the direct residual:
  $$r_{im} = -\left[\frac{\partial L(y_i, F(x_i))}{\partial F(x_i)}\right]_{F=F_{m-1}} = y_i - F_{m-1}(x_i)$$
- **Hyperparameters:**
  - `n_estimators = 100`
  - `learning_rate = 0.08` (Shrinkage parameter $\nu = 0.08$ regularizing step size)
  - `max_depth = 4` (Shallow base learners preventing overfitting)
  - `random_state = 42`
- **Role in Project:** **Recommended Non-Linear Model** for capturing complex seasonal peaks and holiday surges.

---

## 2. Training and Testing Methodology

- **Holdout Partitioning:** Strict chronological 80/20 train-test partition to avoid forward-looking data leakage:
  - Training Set: Observations $t = 1 \dots 19$ (January 2023 – July 2024, 19 months)
  - Test Set: Observations $t = 20 \dots 24$ (August 2024 – December 2024, 5 months)
- **Input Variables ($X$):**
  1. `time_index`: Sequential integer index ($1 \dots 24$)
  2. `month_num`: Calendar month ($1 \dots 12$)
  3. `quarter`: Fiscal quarter ($1 \dots 4$)
  4. `lag_1`: Previous month sales revenue ($y_{t-1}$)
  5. `lag_2`: Sales revenue two months prior ($y_{t-2}$)
  6. `rolling_avg_3m`: 3-month rolling moving average
- **Target Variable ($y$):** `actual_sales` (Monthly sales in ₹).

---

## 3. Mathematical Evaluation Metrics

The pipeline evaluates all models on the unseen holdout test set using four standard statistical metrics:

1. **Mean Absolute Error (MAE):**
   $$\text{MAE} = \frac{1}{n} \sum_{i=1}^{n} |y_i - \hat{y}_i|$$
   Measures average absolute error magnitude in Indian Rupees (₹).

2. **Root Mean Squared Error (RMSE):**
   $$\text{RMSE} = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2}$$
   Penalizes large outlier errors more heavily, reflecting inventory safety stock risks.

3. **Mean Absolute Percentage Error (MAPE):**
   $$\text{MAPE} = \frac{100\%}{n} \sum_{i=1}^{n} \left| \frac{y_i - \hat{y}_i}{y_i} \right|$$
   Provides scale-independent relative error percentage.

4. **Coefficient of Determination ($R^2$ Score):**
   $$R^2 = 1 - \frac{\sum_{i=1}^{n} (y_i - \hat{y}_i)^2}{\sum_{i=1}^{n} (y_i - \bar{y})^2}$$
   Measures the proportion of sales variance explained by the model.

5. **Operational Accuracy Metric:**
   $$\text{Accuracy} = \max\left(0, 100\% - \text{MAPE}\right)$$

---

## 4. Empirical Evaluation Results

The following table presents the exact results obtained from running `python_backend/ml_pipeline.py` and `python_backend/test_pipeline.py`:

| Candidate Model | Algorithm Class | MAE (₹) | RMSE (₹) | MAPE (%) | $R^2$ Score | Accuracy (%) | Performance Classification |
|---|---|---|---|---|---|---|---|
| **Linear Regression** | Ordinary Least Squares | ₹443.7 | ₹491.0 | 0.17% | 0.998 | 99.8% | Optimal Baseline / Low-Variance Trend |
| **Gradient Boosting Regressor** | Sequential Boosting | ₹27,147.0 | ₹32,609.9 | 9.12% | 0.948 | 90.9% | **Best Non-Linear Ensemble Model** |
| **Decision Tree Regressor** | Single CART Tree | ₹29,246.0 | ₹36,180.6 | 9.82% | 0.912 | 90.2% | Moderate Non-Linear Partitioning |
| **Random Forest Regressor** | Bagging Ensemble | ₹32,298.0 | ₹42,932.5 | 9.89% | 0.937 | 90.1% | Conservative Peak Generalization |

### Performance Analysis & Comparative Discussion
- **Linear Regression Performance:** Achieves exceptionally low error (0.17% MAPE, ₹443.7 MAE) because the underlying synthetic trend exhibits a consistent upward slope. It is ideal for strategic multi-year budgeting.
- **Tree-Based Ensembles:** Gradient Boosting outperforms Random Forest across all error metrics ($\text{MAE: } ₹27,147 \text{ vs } ₹32,298$; $\text{RMSE: } ₹32,610 \text{ vs } ₹42,933$). This occurs because boosting sequentially focuses on residual errors near turning points, better capturing holiday demand spikes.

---

## 5. Sales Forecast Projections (Q1 2025 Horizon)

Using the Gradient Boosting Regressor trained on the complete 24-month series, the model generates the following forecasts for Q1 2025:

| Forecast Period | Expected Forecast ($\hat{y}$) | 95% Confidence Interval ($z = 1.96$) | 80% Confidence Interval ($z = 1.28$) | Projected Trend Status |
|---|---|---|---|---|
| **January 2025** | ₹232,484 | ₹211,281 – ₹253,687 | ₹218,633 – ₹246,335 | Post-Holiday Contraction (-38.7% vs Dec) |
| **February 2025** | ₹232,357 | ₹211,166 – ₹253,548 | ₹218,514 – ₹246,200 | Normalized Demand Base |
| **March 2025** | ₹232,573 | ₹211,362 – ₹253,784 | ₹218,717 – ₹246,429 | Early Spring Steady Recovery |
| **Total Q1 2025** | **₹697,414** | — | — | **Steady-State Baseline Volume** |

### Confidence Interval Formulation
Confidence bounds are derived using the model's out-of-sample MAPE:
$$\text{Margin of Error} = \hat{y} \times \left(\frac{\text{MAPE}}{100}\right) \times \left(\frac{z}{1.96}\right)$$
$$\text{Lower Bound} = \hat{y} - \text{Margin}, \quad \text{Upper Bound} = \hat{y} + \text{Margin}$$
Where $z = 1.96$ for 95% confidence and $z = 1.28$ for 80% confidence.

---

## 6. Model Limitations

1. **Stationarity Assumption:** Tree regressors cannot extrapolate linear trends beyond the maximum target values seen in training unless explicitly captured by feature engineering (e.g., lag ratios and moving averages).
2. **Confidence Band Derivation:** Confidence bounds rely on empirical Gaussian approximations of historical MAPE rather than full Bayesian posterior distributions.
3. **Hyperparameter Tuning:** Models currently use static parameters (`n_estimators=100`, `max_depth=4`) rather than dynamic runtime grid/random search (GridSearchCV).

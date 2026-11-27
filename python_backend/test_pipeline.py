"""
Sales Forecasting & Business Analytics System
Interactive Python Terminal Demonstration Script
Aligned with Synopsis Requirements:
- Ingestion & Preprocessing
- Exploratory Analytics & Features
- Model Comparison: Linear Regression, Decision Tree, Random Forest, Gradient Boosting
- Evaluation Metrics: MAE, RMSE, MAPE, R2
Run: py python_backend/test_pipeline.py
"""

import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from ml_pipeline import (
    get_default_sales_dataframe,
    preprocess_sales_data,
    extract_features,
    evaluate_all_candidate_models,
    train_and_forecast,
)

def run_cli_demonstration():
    print("=" * 72)
    print("   SALES FORECASTING & BUSINESS ANALYTICS SYSTEM")
    print("   PYTHON MACHINE LEARNING PIPELINE & MODEL BENCHMARK")
    print("=" * 72)

    # Stage 1: Historical Sales Ingestion
    print("\n[STAGE 1] Ingesting Historical Sales Dataset...")
    df = get_default_sales_dataframe()
    print(f"  [OK] Ingested {len(df)} monthly historical records (2023 - 2024).")
    print(f"  [OK] Total Historical Revenue: ₹{df['actual_sales'].sum():,}")
    print(f"  [OK] Total Quantity Sold: {df['quantity_sold'].sum():,} units")
    print(f"  [OK] Total Historical Profit: ₹{df['profit'].sum():,}")

    # Stage 2: Data Preprocessing
    print("\n[STAGE 2] Data Preprocessing & Outlier Inspection...")
    cleaned_df, report = preprocess_sales_data(df)
    print(f"  [OK] Missing Values Handled: {report['missing_values_handled']}")
    print(f"  [OK] Duplicates Removed: {report['duplicates_removed']}")
    print(f"  [OK] Outliers Inspected (IQR Method): {report['outliers_inspected']}")
    print(f"  [OK] Preprocessing Status: {report['status']}")

    # Stage 3: Feature Engineering
    print("\n[STAGE 3] Feature Engineering & Analysis...")
    feat_df = extract_features(cleaned_df)
    print("  [OK] Engineered Feature Vectors:")
    print("    - Lag_1, Lag_2, Lag_3 (Historical Sales Lags)")
    print("    - Rolling_Avg_3M & Rolling_Avg_6M (Smoothed Moving Averages)")
    print("    - Month_Index & Quarter Seasonality Codes")
    print("    - Sales Growth Rate (%)")
    print(f"  [OK] Latest 3-Month Moving Average: ₹{feat_df['rolling_avg_3m'].iloc[-1]:,}")

    # Stage 4: Candidate Models Comparison (MAE, RMSE, MAPE, R2)
    print("\n[STAGE 4] Candidate Models Evaluation (Chronological 80/20 Test Holdout):")
    print("  " + "-" * 68)
    print(f"  {'Model Name':<28} {'MAE (₹)':<12} {'RMSE (₹)':<12} {'MAPE (%)':<10} {'Accuracy':<10}")
    print("  " + "-" * 68)
    benchmarks, _, _ = evaluate_all_candidate_models()
    for b in benchmarks:
        star = " [BEST]" if b["isBest"] else ""
        print(f"  {b['name']:<28} ₹{b['mae']:<11,} ₹{b['rmse']:<11,} {b['mape']:<9}% {b['accuracy']}%{star}")
    print("  " + "-" * 68)

    # Stage 5: Future Sales Forecasting (Q1 2025)
    print("\n[STAGE 5] Sales Prediction Output (Next 3 Months / Q1 2025):")
    forecast_res = train_and_forecast(horizon_months=3, model_type="gradient_boosting", confidence_interval=95)
    print("  " + "-" * 58)
    print(f"  {'Month':<10} {'Forecast (₹)':<16} {'95% Confidence Range':<25}")
    print("  " + "-" * 58)
    for f in forecast_res["futureForecasts"]:
        conf_range = f"₹{f['lowerBound']:,} - ₹{f['upperBound']:,}"
        print(f"  {f['period']:<10} ₹{f['forecast']:<15,} {conf_range:<25}")
    print("  " + "-" * 58)
    print(f"  Total Projected Q1 Revenue: ₹{forecast_res['totalForecastedRevenue']:,}")
    print(f"  Projected Growth: {forecast_res['expectedGrowthPercent']}")

    print("\n" + "=" * 72)
    print("  PYTHON PIPELINE EXECUTION COMPLETED SUCCESSFULLY!")
    print("=" * 72)

if __name__ == "__main__":
    import sys
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
    run_cli_demonstration()
    run_cli_demonstration()

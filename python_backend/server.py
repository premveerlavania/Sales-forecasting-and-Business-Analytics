"""
Sales Forecasting & Business Analytics System
Flask REST API Server
Provides machine learning forecasting and business analytics endpoints.
"""

from flask import Flask, request, jsonify
import sys
import os

# Add current directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from ml_pipeline import (
    train_and_forecast,
    get_default_sales_dataframe,
    preprocess_sales_data,
    extract_features,
    evaluate_all_candidate_models,
)

app = Flask(__name__)

# Native CORS support without external dependency
@app.after_request
def apply_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type,Authorization"
    response.headers["Access-Control-Allow-Methods"] = "GET,PUT,POST,DELETE,OPTIONS"
    return response

# Handle OPTIONS preflight requests
@app.route("/", defaults={"path": ""}, methods=["OPTIONS"])
@app.route("/<path:path>", methods=["OPTIONS"])
def handle_options(path):
    return "", 200

# ------------------------------------------------------------------------------
# 1. Health & Status
# ------------------------------------------------------------------------------
@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "online",
        "service": "Sales Forecasting & Business Analytics Python ML Engine",
        "python_version": sys.version.split(" ")[0],
        "framework": "Flask 3.x + Scikit-Learn",
        "pipeline_stages": [
            "1. Historical Sales Data Ingestion",
            "2. Data Preprocessing & Cleaning",
            "3. Feature Engineering & Moving Averages",
            "4. Machine Learning Forecasting (Random Forest / Linear Regression)",
            "5. Sales Prediction & Business Insights"
        ]
    })

# ------------------------------------------------------------------------------
# 2. Historical Sales Data & Preprocessing (Stage 01 & 02)
# ------------------------------------------------------------------------------
@app.route("/api/historical-data", methods=["GET"])
def get_historical_data():
    df = get_default_sales_dataframe()
    clean_df, prep_report = preprocess_sales_data(df)
    
    records = []
    for _, row in clean_df.iterrows():
        records.append({
            "month": row["month_str"],
            "actual_sales": int(row["actual_sales"]),
            "units_sold": int(row["units_sold"]),
            "cleaned_sales": int(row.get("actual_sales_cleaned", row["actual_sales"])),
        })
        
    return jsonify({
        "records": records,
        "preprocessing_report": prep_report,
        "count": len(records),
    })

# ------------------------------------------------------------------------------
# 3. Sales Analysis & Feature Extraction (Stage 03)
# ------------------------------------------------------------------------------
@app.route("/api/sales-analysis", methods=["GET"])
def get_sales_analysis():
    df = get_default_sales_dataframe()
    clean_df, _ = preprocess_sales_data(df)
    feat_df = extract_features(clean_df)
    
    trends = []
    for _, row in feat_df.iterrows():
        trends.append({
            "month": row["month_str"],
            "actual": int(row["actual_sales"]),
            "units": int(row["units_sold"]),
            "rolling_avg_3m": float(row["rolling_avg_3m"]),
            "lag_1": float(row["lag_1"]),
            "lag_2": float(row["lag_2"]),
            "quarter": int(row["quarter"]),
        })
        
    return jsonify({
        "time_series_trends": trends,
        "features_extracted": ["lag_1", "lag_2", "lag_3", "rolling_avg_3m", "month_num", "quarter"],
        "seasonality_surge": "Q4 shows recurrent +54% surge above baseline mean",
    })

# ------------------------------------------------------------------------------
# 4. Candidate Models Evaluation Benchmark (Stage 04)
# ------------------------------------------------------------------------------
@app.route("/api/models-benchmark", methods=["GET"])
def get_models_benchmark():
    benchmarks, _, _ = evaluate_all_candidate_models()
    return jsonify({
        "benchmarks": benchmarks,
        "evaluation_metrics": ["MAE", "RMSE", "MAPE", "R2_Score"],
        "recommended_model": next((m for m in benchmarks if m["isBest"]), benchmarks[0]),
    })

# ------------------------------------------------------------------------------
# 5. Machine Learning Sales Forecast (Stage 04 & 05)
# ------------------------------------------------------------------------------
@app.route("/api/forecast", methods=["POST"])
def run_forecast():
    data = request.get_json(silent=True) or {}
    
    horizon_months = int(data.get("horizon_months", 3))
    model_type = data.get("model_type", "random_forest")
    confidence_interval = int(data.get("confidence_interval", 95))
    
    # Run the machine learning pipeline
    result = train_and_forecast(
        horizon_months=horizon_months,
        model_type=model_type,
        confidence_interval=confidence_interval
    )
    
    return jsonify(result)

# ------------------------------------------------------------------------------
# 5. Business Insights (Stage 05)
# ------------------------------------------------------------------------------
@app.route("/api/business-insights", methods=["GET"])
def get_business_insights():
    return jsonify({
        "insights": [
            {
                "category": "Trend & Seasonality",
                "title": "Q4 Holiday Acceleration",
                "highlight": "Spikes +54% above annual mean",
                "recommendation": "Begin vendor procurement negotiations by late August."
            },
            {
                "category": "Product Performance",
                "title": "Electronics Dominance",
                "highlight": "Generates 38% of total revenue",
                "recommendation": "Bundle high-margin accessories to boost basket sizes."
            },
            {
                "category": "Inventory Planning",
                "title": "Post-Holiday Normalization",
                "highlight": "Predicted 38% MoM contraction in January",
                "recommendation": "Throttle restock post-Dec 20th to minimize carrying costs."
            }
        ]
    })

if __name__ == "__main__":
    print("=" * 65)
    print("  Sales Forecasting & Business Analytics System - Python API")
    print("  Endpoints:")
    print("  - Health Check:      GET  http://localhost:5000/api/health")
    print("  - Historical Data:   GET  http://localhost:5000/api/historical-data")
    print("  - Sales Analysis:    GET  http://localhost:5000/api/sales-analysis")
    print("  - Run ML Forecast:   POST http://localhost:5000/api/forecast")
    print("  - Business Insights: GET  http://localhost:5000/api/business-insights")
    print("=" * 65)
    app.run(host="127.0.0.1", port=5000, debug=False)

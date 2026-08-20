from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
import pandas as pd
import json
from pathlib import Path

# Important: ensure src/ is in the python path or run from root
import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from src.predictor import PaddyPredictionEngine
from src.schemas import PredictionResult
from src.validation import ValidationError, VALID_DISTRICTS, VALID_SEASONS
from backend.geo_service import get_district_geojson

app = FastAPI(
    title="Paddy Yield & Climate Risk API",
    description="Backend for the Sri Lanka Agricultural Intelligence Platform"
)

# Allow CORS for local React development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global engine instance to prevent reloading models
engine = None

@app.on_event("startup")
def startup_event():
    global engine
    try:
        engine = PaddyPredictionEngine()
    except Exception as e:
        print(f"Failed to initialize engine: {e}")

@app.get("/api/health")
def health_check():
    if engine is None:
        raise HTTPException(status_code=503, detail="Prediction engine not loaded")
    return {"status": "ok", "engine_loaded": True}

@app.get("/api/districts")
def get_districts():
    return {"districts": VALID_DISTRICTS, "seasons": VALID_SEASONS}

@app.post("/api/predict")
def predict(request: dict):
    if engine is None:
        raise HTTPException(status_code=503, detail="Engine not loaded")
    
    try:
        result = engine.predict(**request)
        return result.to_dict()
    except ValidationError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/model-info")
def get_model_info():
    # Hardcoded from Phase 7 validation
    return {
        "yield_model": {
            "type": "Random Forest Regressor",
            "test_mae": 751.53,
            "test_rmse": 930.33,
            "test_r2": 0.2603,
            "baseline_improvement_pct": 24.6
        },
        "risk_model": {
            "type": "Logistic Regression",
            "pr_auc": 0.204
        },
        "validation_status": {
            "model_loading": "PASS",
            "feature_contract": "PASS",
            "leakage_check": "PASS",
            "reproducibility": "PASS",
            "serialization": "PASS",
            "input_validation": "PASS",
            "risk_probability": "PASS",
            "edge_cases": "PASS",
            "overall": "23/23 tests passed"
        }
    }

def get_history_df():
    data_path = Path(__file__).parent.parent / "data" / "processed" / "paddy_climate_master_clean.csv"
    if not data_path.exists():
        return None
    return pd.read_csv(data_path)

@app.get("/api/analytics/summary")
def get_analytics_summary():
    df = get_history_df()
    if df is None:
        raise HTTPException(status_code=404, detail="Historical data not found")
    
    stats = df.groupby('district').agg(
        avg_yield=('yield_total', 'mean'),
        avg_rainfall=('seasonal_rainfall_mm', 'mean'),
        avg_temp=('mean_temperature_c', 'mean')
    ).reset_index()
    
    stats['avg_yield'] = stats['avg_yield'].round(0)
    stats['avg_rainfall'] = stats['avg_rainfall'].round(1)
    stats['avg_temp'] = stats['avg_temp'].round(2)
    
    stats = stats.replace({np.nan: None})
    
    return {"data": stats.to_dict(orient="records")}

import numpy as np

@app.get("/api/analytics/history")
def get_analytics_history(district: str = Query(...)):
    df = get_history_df()
    if df is None:
        raise HTTPException(status_code=404, detail="Historical data not found")
    
    dist_df = df[df['district'] == district].copy()
    if dist_df.empty:
        raise HTTPException(status_code=404, detail="District not found in history")
        
    if "year_numeric" not in dist_df.columns and "season_year" in dist_df.columns:
        dist_df["year_numeric"] = dist_df["season_year"].astype(str).str.extract(r'(\d{4})')[0].astype(float)
        
    dist_df = dist_df.sort_values("year_numeric").dropna(subset=["year_numeric"])
    
    # Fill NaN with None for JSON serialization
    dist_df = dist_df.replace({np.nan: None})
    
    records = dist_df[["year_numeric", "season", "yield_total", "seasonal_rainfall_mm", "mean_temperature_c"]].to_dict(orient="records")
    return {"data": records}

@app.get("/api/geography/districts")
def get_geography_districts():
    """Return GeoJSON data + historical summary for the map."""
    geojson = get_district_geojson()
    
    df = get_history_df()
    stats = {}
    if df is not None:
        grouped = df.groupby('district').agg(
            avg_yield=('yield_total', 'mean'),
            avg_rainfall=('seasonal_rainfall_mm', 'mean')
        ).to_dict(orient="index")
        stats = grouped

    # We could augment geojson properties with stats here, or let frontend do it.
    # Frontend merging is usually cleaner.
    return {
        "geojson": geojson,
        "historical_stats": stats
    }

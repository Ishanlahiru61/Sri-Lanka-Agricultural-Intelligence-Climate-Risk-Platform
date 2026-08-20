"""
feature_engineering.py — Build input DataFrames for production prediction.
Uses EXACT same feature names and order as the trained pipelines.
"""
import pandas as pd

# ── Exact feature sets from trained pipelines ──────────────────────────────
YIELD_NUMERIC = [
    "year_numeric", "seasonal_rainfall_mm", "mean_temperature_c",
    "max_daily_rainfall_mm", "rainfall_anomaly_percent", "sown_total"
]
YIELD_CATEGORICAL = ["district", "season"]
YIELD_FEATURES = YIELD_NUMERIC + YIELD_CATEGORICAL

RISK_NUMERIC = [
    "rainfall_anomaly_mm", "rainfall_anomaly_percent", "temperature_anomaly_c",
    "max_daily_rainfall_mm", "seasonal_rainfall_mm", "mean_temperature_c"
]
RISK_CATEGORICAL = ["district", "season"]
RISK_FEATURES = RISK_NUMERIC + RISK_CATEGORICAL


def build_yield_features(district: str, season: str, year: int, **climate) -> pd.DataFrame:
    """
    Build a single-row DataFrame for the yield prediction pipeline.
    Only features the model was trained on are included.
    """
    row = {
        "district": district,
        "season": season,
        "year_numeric": float(year),
        "seasonal_rainfall_mm": climate.get("seasonal_rainfall_mm"),
        "mean_temperature_c": climate.get("mean_temperature_c"),
        "max_daily_rainfall_mm": climate.get("max_daily_rainfall_mm"),
        "rainfall_anomaly_percent": climate.get("rainfall_anomaly_percent"),
        "sown_total": climate.get("sown_total"),
    }
    return pd.DataFrame([row])[YIELD_FEATURES]


def build_risk_features(district: str, season: str, **climate) -> pd.DataFrame:
    """
    Build a single-row DataFrame for the climate risk prediction pipeline.
    Only features the risk model was trained on are included.
    """
    row = {
        "district": district,
        "season": season,
        "rainfall_anomaly_mm": climate.get("rainfall_anomaly_mm"),
        "rainfall_anomaly_percent": climate.get("rainfall_anomaly_percent"),
        "temperature_anomaly_c": climate.get("temperature_anomaly_c"),
        "max_daily_rainfall_mm": climate.get("max_daily_rainfall_mm"),
        "seasonal_rainfall_mm": climate.get("seasonal_rainfall_mm"),
        "mean_temperature_c": climate.get("mean_temperature_c"),
    }
    return pd.DataFrame([row])[RISK_FEATURES]

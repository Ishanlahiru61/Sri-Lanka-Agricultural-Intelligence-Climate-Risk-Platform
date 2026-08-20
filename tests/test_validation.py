"""
test_validation.py — Unit tests for the input validation module.
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import pytest
from src.validation import (
    validate_district, validate_season, validate_year,
    validate_rainfall, validate_sown_total, validate_yield_inputs,
    validate_risk_inputs, ValidationError
)

VALID_CLIMATE_YIELD = {
    "seasonal_rainfall_mm": 1200.0,
    "mean_temperature_c": 28.0,
    "max_daily_rainfall_mm": 60.0,
    "rainfall_anomaly_percent": -10.0,
    "sown_total": 40000.0,
    "rainfall_anomaly_mm": -120.0,
    "temperature_anomaly_c": 0.3,
}

def test_valid_district():
    validate_district("Anuradhapura")  # should not raise

def test_invalid_district():
    with pytest.raises(ValidationError, match="Invalid district"):
        validate_district("Unknown District")

def test_valid_season():
    validate_season("Maha")
    validate_season("Yala")

def test_invalid_season():
    with pytest.raises(ValidationError, match="Invalid season"):
        validate_season("Monsoon")

def test_valid_year():
    validate_year(2026)

def test_invalid_year_type():
    with pytest.raises(ValidationError):
        validate_year("2026")

def test_negative_rainfall():
    with pytest.raises(ValidationError, match="Negative rainfall"):
        validate_rainfall(-10.0, "seasonal_rainfall_mm")

def test_negative_sown():
    with pytest.raises(ValidationError, match="not be negative"):
        validate_sown_total(-500.0)

def test_missing_feature():
    bad = dict(VALID_CLIMATE_YIELD)
    del bad["mean_temperature_c"]
    with pytest.raises(ValidationError, match="Missing required feature"):
        validate_yield_inputs("Kurunegala", "Maha", 2024, bad)

def test_full_valid_yield_inputs():
    validate_yield_inputs("Polonnaruwa", "Yala", 2023, VALID_CLIMATE_YIELD)

def test_full_valid_risk_inputs():
    validate_risk_inputs("Colombo", "Maha", VALID_CLIMATE_YIELD)

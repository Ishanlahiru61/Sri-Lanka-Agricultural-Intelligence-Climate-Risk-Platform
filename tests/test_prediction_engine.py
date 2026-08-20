"""
test_prediction_engine.py — Integration tests for PaddyPredictionEngine.
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import pytest
from src.predictor import PaddyPredictionEngine
from src.validation import ValidationError

BASE_INPUTS = dict(
    district="Anuradhapura",
    season="Maha",
    year=2026,
    seasonal_rainfall_mm=1420.0,
    mean_temperature_c=27.8,
    max_daily_rainfall_mm=85.0,
    rainfall_anomaly_percent=-12.5,
    sown_total=42000.0,
    rainfall_anomaly_mm=-185.0,
    temperature_anomaly_c=0.4,
)

@pytest.fixture(scope="module")
def engine():
    return PaddyPredictionEngine()

# Test 1: Valid Maha observation
def test_valid_maha(engine):
    result = engine.predict(**BASE_INPUTS)
    assert result.predicted_yield > 0
    assert result.season == "Maha"

# Test 2: Valid Yala observation
def test_valid_yala(engine):
    inputs = dict(BASE_INPUTS, season="Yala", district="Hambantota")
    result = engine.predict(**inputs)
    assert result.predicted_yield > 0

# Test 3: Unknown district
def test_invalid_district(engine):
    inputs = dict(BASE_INPUTS, district="Unknown District")
    with pytest.raises(ValidationError, match="Invalid district"):
        engine.predict(**inputs)

# Test 4: Invalid season
def test_invalid_season(engine):
    inputs = dict(BASE_INPUTS, season="Monsoon")
    with pytest.raises(ValidationError, match="Invalid season"):
        engine.predict(**inputs)

# Test 5: Missing required feature
def test_missing_feature(engine):
    inputs = dict(BASE_INPUTS)
    del inputs["mean_temperature_c"]
    with pytest.raises(ValidationError, match="Missing required feature"):
        engine.predict(**inputs)

# Test 6: Negative rainfall
def test_negative_rainfall(engine):
    inputs = dict(BASE_INPUTS, seasonal_rainfall_mm=-50.0)
    with pytest.raises(ValidationError, match="Negative rainfall"):
        engine.predict(**inputs)

# Test 7: Negative sown extent
def test_negative_sown(engine):
    inputs = dict(BASE_INPUTS, sown_total=-1000.0)
    with pytest.raises(ValidationError, match="not be negative"):
        engine.predict(**inputs)

# Test 8: Extreme but valid climate
def test_extreme_climate(engine):
    inputs = dict(BASE_INPUTS, seasonal_rainfall_mm=3500.0, mean_temperature_c=35.0)
    result = engine.predict(**inputs)
    assert result.predicted_yield > 0

# Test: Risk probability sum ~ 1.0
def test_risk_probability_sum(engine):
    result = engine.predict(**BASE_INPUTS)
    total = result.risk.normal_probability + result.risk.moderate_probability + result.risk.severe_probability
    assert abs(total - 1.0) < 0.01, f"Probabilities do not sum to 1: {total}"

# Test: Output schema fields
def test_output_schema(engine):
    result = engine.predict(**BASE_INPUTS)
    d = result.to_dict()
    assert "predicted_yield" in d
    assert "risk" in d
    assert "predicted_category" in d["risk"]
    assert "normal_probability" in d["risk"]
    assert "moderate_probability" in d["risk"]
    assert "severe_probability" in d["risk"]

# Test: Reproducibility — same inputs, same outputs
def test_reproducibility(engine):
    r1 = engine.predict(**BASE_INPUTS)
    r2 = engine.predict(**BASE_INPUTS)
    assert abs(r1.predicted_yield - r2.predicted_yield) < 1e-6

# Test: Serialization (reload and predict again)
def test_serialization():
    from src.model_loader import reload_models
    reload_models()
    engine2 = PaddyPredictionEngine()
    result = engine2.predict(**BASE_INPUTS)
    assert result.predicted_yield > 0

"""
schemas.py — Stable output schema for the PaddyPredictionEngine.
Phase 8 Dashboard will consume this schema directly.
"""
from dataclasses import dataclass, field, asdict
from typing import Optional


@dataclass
class ClimateInfo:
    rainfall_anomaly_percent: Optional[float] = None
    mean_temperature_c: Optional[float] = None
    seasonal_rainfall_mm: Optional[float] = None
    temperature_anomaly_c: Optional[float] = None
    rainfall_anomaly_mm: Optional[float] = None
    max_daily_rainfall_mm: Optional[float] = None


@dataclass
class RiskOutput:
    normal_probability: float
    moderate_probability: float
    severe_probability: float
    predicted_category: str


@dataclass
class PredictionResult:
    district: str
    season: str
    year: int
    predicted_yield: float
    yield_unit: str
    risk: RiskOutput
    climate: ClimateInfo
    model_version: str = "Phase7.0"

    def to_dict(self):
        d = asdict(self)
        return d

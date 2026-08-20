"""
predictor.py — PaddyPredictionEngine: the single entry point for all predictions.

Usage:
    engine = PaddyPredictionEngine()
    result = engine.predict(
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
    print(result.to_dict())

The risk model returns PROBABILITIES, not a hard binary decision.
The dashboard must display probability as the primary risk signal.
"""

from .model_loader import load_yield_model, load_risk_model
from .feature_engineering import build_yield_features, build_risk_features
from .validation import validate_yield_inputs, validate_risk_inputs
from .schemas import PredictionResult, RiskOutput, ClimateInfo

# Label map used during Phase 6.2 training (int → string)
_LABEL_MAP = {0: "Normal", 1: "Moderate Risk", 2: "Severe Risk"}


class PaddyPredictionEngine:
    """
    Production prediction engine for Sri Lanka paddy yield and climate risk.

    The engine loads models once and exposes a single .predict() call.
    It does not train, retrain, or modify the saved models.
    """

    MODEL_VERSION = "Phase7.0"

    def __init__(self):
        self._yield_model = load_yield_model()
        self._risk_model = load_risk_model()

    # ── Public API ──────────────────────────────────────────────────────────

    def predict(
        self,
        district: str,
        season: str,
        year: int,
        seasonal_rainfall_mm: float = None,
        mean_temperature_c: float = None,
        max_daily_rainfall_mm: float = None,
        rainfall_anomaly_percent: float = None,
        sown_total: float = None,
        rainfall_anomaly_mm: float = None,
        temperature_anomaly_c: float = None,
    ) -> PredictionResult:
        """
        Predict paddy yield and climate risk for a given district/season/year.

        Parameters:
            district: One of the 25 Sri Lankan administrative districts.
            season: 'Maha' or 'Yala'.
            year: The production year (numeric).
            seasonal_rainfall_mm: Total seasonal rainfall (mm).
            mean_temperature_c: Mean temperature (°C).
            max_daily_rainfall_mm: Max single-day rainfall event (mm).
            rainfall_anomaly_percent: Rainfall anomaly relative to long-run mean (%).
            sown_total: Total sown extent (ha).
            rainfall_anomaly_mm: Rainfall anomaly in absolute mm.
            temperature_anomaly_c: Temperature anomaly relative to long-run mean (°C).

        Returns:
            PredictionResult dataclass with yield, risk probabilities, and climate info.

        Raises:
            ValidationError: If any input fails validation.
        """
        climate = dict(
            seasonal_rainfall_mm=seasonal_rainfall_mm,
            mean_temperature_c=mean_temperature_c,
            max_daily_rainfall_mm=max_daily_rainfall_mm,
            rainfall_anomaly_percent=rainfall_anomaly_percent,
            sown_total=sown_total,
            rainfall_anomaly_mm=rainfall_anomaly_mm,
            temperature_anomaly_c=temperature_anomaly_c,
        )

        # Validate
        validate_yield_inputs(district, season, year, climate)
        validate_risk_inputs(district, season, climate)

        # Predict yield
        predicted_yield = self.predict_yield(district, season, year, **climate)

        # Predict risk
        risk_out = self.predict_climate_risk(district, season, **climate)

        climate_info = ClimateInfo(
            rainfall_anomaly_percent=rainfall_anomaly_percent,
            mean_temperature_c=mean_temperature_c,
            seasonal_rainfall_mm=seasonal_rainfall_mm,
            temperature_anomaly_c=temperature_anomaly_c,
            rainfall_anomaly_mm=rainfall_anomaly_mm,
            max_daily_rainfall_mm=max_daily_rainfall_mm,
        )

        return PredictionResult(
            district=district,
            season=season,
            year=year,
            predicted_yield=round(predicted_yield, 2),
            yield_unit="kg/ha",
            risk=risk_out,
            climate=climate_info,
            model_version=self.MODEL_VERSION,
        )

    def predict_yield(self, district, season, year, **climate) -> float:
        """Return raw float prediction from the yield model."""
        X = build_yield_features(district, season, year, **climate)
        return float(self._yield_model.predict(X)[0])

    def predict_climate_risk(self, district, season, **climate) -> RiskOutput:
        """
        Return risk probabilities from the climate risk model.

        The risk model is a Logistic Regression early-warning indicator.
        Probabilities (not hard labels) are the primary risk signal.
        Severe-risk PR-AUC ~ 0.204 — the dashboard must communicate uncertainty.
        """
        X = build_risk_features(district, season, **climate)
        probs = self._risk_model.predict_proba(X)[0]
        predicted_int = int(self._risk_model.predict(X)[0])

        return RiskOutput(
            normal_probability=round(float(probs[0]), 4),
            moderate_probability=round(float(probs[1]), 4),
            severe_probability=round(float(probs[2]), 4),
            predicted_category=_LABEL_MAP[predicted_int],
        )

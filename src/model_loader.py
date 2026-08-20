"""
model_loader.py — Load approved production models once, reuse everywhere.
Models are cached at module level to avoid repeated disk I/O.
"""
import joblib
from pathlib import Path

# Resolve model path relative to this file's location (src/)
_BASE_DIR = Path(__file__).resolve().parent.parent
_MODELS_DIR = _BASE_DIR / "data" / "ml" / "models"

_yield_model_cache = None
_risk_model_cache = None


def load_yield_model():
    """Load (and cache) the approved Random Forest yield prediction model."""
    global _yield_model_cache
    if _yield_model_cache is None:
        model_path = _MODELS_DIR / "best_yield_prediction_model.joblib"
        if not model_path.exists():
            raise FileNotFoundError(f"Yield model not found at: {model_path}")
        _yield_model_cache = joblib.load(model_path)
    return _yield_model_cache


def load_risk_model():
    """Load (and cache) the approved Logistic Regression climate risk model."""
    global _risk_model_cache
    if _risk_model_cache is None:
        model_path = _MODELS_DIR / "best_climate_risk_model.joblib"
        if not model_path.exists():
            raise FileNotFoundError(f"Risk model not found at: {model_path}")
        _risk_model_cache = joblib.load(model_path)
    return _risk_model_cache


def reload_models():
    """Force a fresh reload of both models (for serialization tests)."""
    global _yield_model_cache, _risk_model_cache
    _yield_model_cache = None
    _risk_model_cache = None
    return load_yield_model(), load_risk_model()

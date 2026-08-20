# Dashboard Architecture

The Sri Lanka Paddy Agriculture & Climate Risk Dashboard operates as a strict consumer of the underlying Machine Learning production engine (`src/predictor.py`). It does not train models, impute data directly, or hardcode risk thresholds.

## Flow of Execution

```text
User Input
     ↓
Dashboard (Streamlit App)
     ↓
PaddyPredictionEngine (src/predictor.py)
     ↓
Feature Validation (src/validation.py)
     ↓
Feature Engineering (src/feature_engineering.py)
     ↓
Yield Model + Risk Model (data/ml/models/)
     ↓
PredictionResult (src/schemas.py)
     ↓
Dashboard Visualization (Plotly / Native Streamlit)
```

## Security & Data Integrity
- **No Side Effects:** The dashboard operates in read-only mode regarding models and historical datasets. Predictions are logged only to the session state for export purposes.
- **Strict Contracts:** It utilizes `src.validation.py` to intercept invalid inputs (e.g., negative rainfall) and present user-friendly error messages rather than raw Python stack traces.
- **Model Isolation:** The UI code (`app.py`, `dashboard/`) does not load `.joblib` files directly. It instantiates the `PaddyPredictionEngine` once and caches it to prevent disk I/O bottlenecks.

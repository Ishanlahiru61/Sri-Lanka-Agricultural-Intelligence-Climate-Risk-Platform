# Machine Learning Results & Validation

The Sri Lanka Paddy Intelligence platform utilizes two distinct Machine Learning pipelines: a continuous Regression model for absolute yield forecasting, and a categorical Classification model for Severe Risk Early Warning.

Both models were evaluated on a strict temporal split to prevent data leakage and simulate real-world forecasting:
- **Training Period:** 1983–2012
- **Validation Period:** 2013–2018
- **Testing Period:** 2019–2025

---

## 1. Crop Yield Prediction (Random Forest Regressor)

The Yield Prediction model aims to forecast the absolute amount of paddy yield (`kg/ha`) for a given district and season based on spatial and climate anomaly data.

### Validation Metrics on the Test Set (2019-2025):
- **Mean Absolute Error (MAE):** ≈ 751.53 kg/ha
- **Root Mean Squared Error (RMSE):** ≈ 930.33 kg/ha
- **R-Squared (R²):** ≈ 0.260

### Performance Context
While an R² of 0.26 might seem low in a vacuum, predicting agricultural yields purely from macro-satellite climate data is notoriously difficult. The model successfully achieved a **24.6% reduction in MAE** compared to a naive baseline (which simply predicts the historical average yield for every district).

The most important features driving the yield predictions are:
1. `District` (Spatial embedding capturing soil quality, infrastructure, and historical capability)
2. `Season` (Maha vs Yala water availability)
3. `Rainfall Anomaly (%)`
4. `Maximum Daily Rainfall` (Flood indicators)

---

## 2. Climate Risk Early Warning (Logistic Regression)

Because continuous models struggle to accurately predict extreme outlier events (the "long tail" of crop failures), we developed a secondary classification model specifically designed to detect **Severe Risk**.

### Risk Threshold Definition:
Using the 1983-2012 training distribution, we calculated the historical boundaries for yield anomalies:
- **Severe Risk:** Yield anomaly falls below the 10th percentile of historical records.
- **Moderate Risk:** Yield anomaly falls between the 10th and 25th percentiles.
- **Normal:** Yield anomaly is above the 25th percentile.

### Validation Metrics on the Test Set (2019-2025):
- **Model:** Logistic Regression (with Class Weighting to handle the heavy imbalance of Severe Risk events).
- **Severe Risk PR-AUC (Precision-Recall Area Under Curve):** ≈ 0.204

### Interpretation
The PR-AUC of 0.204 represents a substantial improvement over random guessing for extreme minority classes. The Logistic Regression model is highly sensitive to negative rainfall anomalies (severe droughts) and extreme max-daily rainfalls (floods). 

It functions exclusively as an **Early Warning Indicator**. It detects if current climate variables mirror historical environments where crop failures occurred. It does *not* guarantee crop failure, as human mitigation strategies (such as emergency reservoir releases) are not available in our satellite dataset.

# Notebook Guide

## Project Pipeline

Notebook 01
↓
Notebook 03
↓
Notebook 04 (Climate Pipeline & Integration)
↓
Notebook 05 (EDA & ML Preparation)
↓
Notebook 06 (Modeling)
↓
Notebook 07 (Validation)

---

### Notebook 01 — Paddy Dataset Analysis
**Purpose**  
Analyze and clean the raw historical agricultural data from the Sri Lankan Department of Census and Statistics.

**Input**  
- Raw paddy production, sown extent, and harvested extent CSVs.

**Processing**  
- Data imputation, normalization of district names, and reshaping into a structured tabular format.

**Key Results**  
- A clean, master agricultural dataset containing yield per district per season from 1979-2025.

**Next Step**  
Proceeds to spatial data collection.

---

### Notebook 03 — NSDI District API Test
**Purpose**  
Determine and fetch official geographic and spatial boundaries for the 25 administrative districts in Sri Lanka.

**Input**  
- Official geospatial API endpoints.

**Processing**  
- Geographic translation and geometry extraction.

**Next Step**  
Proceeds to the climate data pipeline.

---

### Notebook 04 — NASA POWER Pipeline & Integration
*(Contains `04_nasa_power_pipeline.ipynb` and `04_paddy_climate_integration.ipynb`)*

**Purpose**  
Fetch daily satellite meteorology data from NASA POWER and integrate it chronologically and spatially with the agricultural yield datasets.

**Input**  
- Cleaned agricultural dataset.
- District coordinate bounds.

**Processing**  
- API queries to NASA POWER for rainfall and temperature parameters from 1981-2025.
- Aggregating daily data into Maha and Yala seasonal blocks.

**Key Results**  
- Generation of the master dataset `paddy_climate_master_clean.csv`.

**Next Step**  
Exploratory Data Analysis (EDA).

---

### Notebook 05 — Deep Relationship Analysis & ML Dataset Preparation
*(Contains `05_deep_relationship_analysis.ipynb` and `05_ml_dataset_preparation.ipynb`)*

**Purpose**  
Explore correlations between climate anomalies and yield shocks, and engineer machine-learning ready features.

**Processing**  
- Encoding categorical variables (District, Season).
- Calculating historical rainfall and temperature anomalies.
- Normalizing numerical distributions.

**Analysis**  
- Feature importance and correlation heatmaps proving a significant relationship between extreme climate shocks (e.g. drought/flood) and negative yield variance.

**Key Results**  
- Train, validation, and test datasets created via temporal splitting (1983-2012, 2013-2018, 2019-2025).

**Next Step**  
Machine Learning Modeling.

---

### Notebook 06 — Crop Yield Prediction and Risk Modeling
*(Contains `06_crop_yield_prediction_and_risk_modeling.ipynb` and `06.3_model_robustness_and_research_validation.ipynb`)*

**Purpose**  
Train, evaluate, and validate the predictive models.

**Processing**  
- Training a Random Forest Regressor for absolute yield prediction.
- Training a Logistic Regression model for categorical Severe Climate Risk classification.
- Hyperparameter tuning and cross-validation testing.

**Analysis**  
- Validating the Random Forest MAE and RMSE against historical baselines.
- Validating the Logistic Regression PR-AUC for minority class severe anomaly detection.

**Outputs**  
- `best_yield_prediction_model.joblib`
- `best_climate_risk_model.joblib`

**Next Step**  
Final Production Validation.

---

### Notebook 07 — Production Model Validation
*(Contains `07_yield_anomaly_and_climate_risk_modeling.ipynb` and `07_production_model_validation.ipynb`)*

**Purpose**  
To verify that the trained models serialize correctly and successfully integrate into the `PaddyPredictionEngine` object-oriented Python pipeline.

**Processing**  
- Reloading `.joblib` models.
- Running unit-tests to check for feature drift and contract violations.

**Why This Notebook Matters**  
It ensures the transition from research (Jupyter) to production (FastAPI) is flawless, guaranteeing identical predictions.

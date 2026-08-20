# Sri Lankan Paddy Yield Prediction & Climate Risk Intelligence System

An end-to-end Machine Learning platform and interactive geospatial dashboard designed to analyze 40 years of agricultural and satellite climate data. This project predicts district-level paddy yields in Sri Lanka and provides a severe climate risk early-warning system.

---

## 🌾 Overview
Sri Lankan paddy production is deeply vulnerable to climate variability, ranging from extreme monsoonal flooding to localized droughts. 

This project aims to bridge the gap between historical agricultural records and modern satellite meteorology. By integrating datasets across spatial boundaries and decades of time, the platform trains machine learning models to identify exactly how rainfall and temperature anomalies impact harvest yields. 

The models are exposed through a production-ready **FastAPI** inference engine and an interactive **React + Leaflet** geographic dashboard, allowing decision-makers and agricultural planners to visualize crop risks in real-time.

---

## ✨ Key Features
- **40-Year Temporal Analysis:** Integrated historical agricultural data (1979–2025) with NASA POWER daily climate data (1981–2025).
- **Spatial Intelligence:** Complete coverage of all 25 Sri Lankan administrative districts with separate predictive tracking for the Maha and Yala harvesting seasons.
- **Dual-Model Architecture:** 
  - A Random Forest Regressor for absolute yield forecasting (kg/ha).
  - A Logistic Regression classifier acting as a "Severe Risk" early-warning indicator.
- **Production Prediction Engine:** A strictly validated, object-oriented Python inference pipeline to ensure identical reproducibility between Jupyter notebooks and the API.
- **Geospatial Dashboard:** A responsive React SPA featuring interactive Leaflet choropleth maps, anomaly simulations, and historical trend charts.

---

## 🏗️ System Architecture

The project seamlessly moves from raw data processing into a production web application:

```mermaid
graph TD
    %% Data Sources
    subgraph Raw Data
        DCS(DCS Agricultural Data)
        NASA(NASA POWER Climate Data)
        NSDI(UN geoBoundaries Spatial Data)
    end
    
    %% Processing
    subgraph Data Pipeline
        DCS --> Clean(Data Cleaning)
        NASA --> Clean
        NSDI --> Clean
        Clean --> Integration(Chronological & Spatial Integration)
        Integration --> FE(Feature Engineering)
    end
    
    %% Machine Learning
    subgraph Machine Learning
        FE --> RF(Random Forest Regressor)
        FE --> LR(Logistic Regression Classifier)
        RF --> Models(Serialized Models & Encoders)
        LR --> Models
    end
    
    %% Web App
    subgraph Web Application
        Models --> FastAPI(FastAPI Inference Engine)
        FastAPI --> React(React + Vite Dashboard)
        React --> Map(Leaflet Interactive Maps)
    end
```

---

## 📊 Machine Learning Pipeline

### 1. Yield Prediction
- **Model:** Random Forest Regressor
- **Target:** `yield_total` (kg/ha)
- **Key Features:** District, Season, Rainfall Anomaly, Max Daily Rainfall.
- **Performance:** Achieved a Mean Absolute Error (MAE) of ~751.53 kg/ha on the 2019-2025 test set. This represents a **24.6% reduction in error** compared to historical district averages.

### 2. Climate Risk Prediction
Continuous models often fail to capture extreme "black swan" events. To solve this, a specialized classification model was built.
- **Model:** Logistic Regression (with Class Weighting)
- **Target:** Categorical Risk (Normal, Moderate Risk, Severe Risk)
- **Performance:** Achieved a Precision-Recall AUC of ~0.204 for the minority "Severe Risk" class (yields dropping below the 10th percentile), functioning as a robust early-warning signal.

---

## 📁 Repository Structure & Documentation

For deep dives into the methodology, datasets, and codebase, please consult the `docs/` directory:

- [Notebook Guide](docs/NOTEBOOK_GUIDE.md): Summaries of the EDA, Data Cleaning, and ML Jupyter notebooks.
- [Datasets](docs/DATASETS.md): Information regarding the DCS, NASA POWER, and GeoBoundaries data sources.
- [Dashboard Architecture](docs/DASHBOARD.md): Technical details on the FastAPI + React application.
- [ML Results](docs/RESULTS.md): Detailed validation metrics.
- [Research Findings](docs/RESEARCH_FINDINGS.md): Answers to the core agrometeorological questions explored in this project.

*(Note: Ensure you read the [Project Audit](docs/PROJECT_AUDIT.md) for information regarding data sizes, excluded raw files, and GitHub file limitations).*

---

## 🚀 Running the Dashboard Locally

The dashboard is split into two components. You must run both the backend and frontend simultaneously.

### 1. Start the FastAPI Backend
Ensure you have the required dependencies installed from `requirements.txt`.
```bash
# From the root directory
python -m uvicorn backend.main:app --port 8000 --reload
```

### 2. Start the React Frontend
The frontend requires Node.js and NPM.
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite dev server
npm run dev
```

The application will be accessible at `http://localhost:5173`.

---

## ⚠️ Important Limitations
This system is an **Early Warning Indicator**, not a guaranteed crop-failure predictor. 
- **Missing Human Intervention Data:** Satellites detect severe droughts, but they cannot detect if a farmer receives emergency water from a localized tank/reservoir. Therefore, the models will naturally flag false-positive severe risks when human mitigation saves a crop from a climate shock.
- **Missing Biological Data:** Fertilizer bans, sudden pest outbreaks, or diseases are not represented in the meteorological dataset.
- **Spatial Resolution:** District-level aggregation may mask extreme micro-climate events that destroy crops in a single village.

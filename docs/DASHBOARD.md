# Dashboard Architecture

The Sri Lankan Paddy Yield Prediction & Climate Risk platform features a modern, dual-stack dashboard engineered for researchers, agricultural planners, and decision-makers.

## System Architecture

The application is split into a highly-performant Python backend and a reactive frontend.

```mermaid
graph TD
    User([User Input]) --> React(React + Vite Dashboard)
    React -->|Axios HTTP Requests| FastAPI(FastAPI Backend)
    
    subgraph Python Backend
        FastAPI --> PredictionService(PaddyPredictionEngine)
        PredictionService --> FeatureValidation(Input Validation)
        FeatureValidation --> FeatureEngineering(Scalers & Encoders)
        FeatureEngineering --> MLModels(Random Forest & Logistic Regression)
        MLModels --> Result(Prediction Result Schema)
    end
    
    Result -->|JSON Response| React
    React --> Visualization(Interactive Charts & Maps)
```

## Backend: FastAPI
Located in the `backend/` directory, the backend acts as the bridge between the trained Machine Learning `.joblib` objects and the web interface. 
- It wraps the `src.predictor.PaddyPredictionEngine` to ensure that the dashboard is using the **exact same inference pipeline** utilized during the research and validation phases.
- It exposes several endpoints, including:
  - `POST /api/predict`: Takes climate and geographic inputs to return yield and risk probabilities.
  - `GET /api/analytics/*`: Exposes the `paddy_climate_master_clean.csv` for historical trend rendering.
  - `GET /api/geography/districts`: Serves standard WGS84 GeoJSON data merged with real-time statistics for mapping.

## Frontend: React + TypeScript + Vite
Located in the `frontend/` directory, the frontend is a beautifully designed, responsive SPA (Single Page Application).

**Key Features:**
1. **Interactive Prediction Form:** Users can dynamically tweak rainfall anomalies, temperatures, and district locations to simulate yield outcomes.
2. **Geographical Intelligence:** Powered by `react-leaflet` and the geoBoundaries dataset, the map color-codes Sri Lankan districts based on Yield Forecasts or Climate Risk Probabilities. It includes interactive tooltips on hover.
3. **Historical Analytics:** Powered by `recharts`, the dashboard renders 40-year climate and yield trends, allowing users to visually cross-reference prediction anomalies against historical precedents.
4. **Methodology Transparency:** Explicit pages dedicated to displaying model limitations, validation metrics (MAE, RMSE, PR-AUC), and the mathematical boundary definitions for "Severe Risk".

## Design Philosophy
The dashboard avoids portraying Machine Learning models as "perfect crystal balls". Instead, it explicitly frames predictions as **Early Warning Indicators**. Probabilities are rendered neutrally and emphasize that local human interventions (e.g., emergency irrigation) are not captured by the satellite climate models.

# Project Audit Report

## A. Important Files
- `src/` directory (Core prediction engine: predictor.py, model_loader.py, feature_engineering.py, schemas.py, validation.py)
- `backend/` (FastAPI application server)
- `frontend/` (React Vite Dashboard)
- `tests/` (Test suites for prediction engine and dashboard)
- `notebooks/` (All Jupyter notebooks containing ML experiments and data cleaning)
- `requirements.txt` (Python dependencies)

## B. Files required for running the project
- `src/*`
- `backend/main.py`, `backend/geo_service.py`
- `frontend/*` (Requires Node.js / NPM)
- `data/ml/models/*` (Trained .joblib models)
- `data/ml/predictions/*` (Feature contracts and scalers)
- `data/processed/paddy_climate_master_clean.csv` (For historical dashboard trends)

## C. Files required for understanding the research
- `notebooks/01_paddy_dataset_analysis.ipynb`
- `notebooks/03_nsdi_district_api_test.ipynb`
- `notebooks/04_nasa_power_pipeline.ipynb`
- `notebooks/04_paddy_climate_integration.ipynb`
- `notebooks/05_deep_relationship_analysis.ipynb`
- `notebooks/05_ml_dataset_preparation.ipynb`
- `notebooks/06_crop_yield_prediction_and_risk_modeling.ipynb`
- `notebooks/06.3_model_robustness_and_research_validation.ipynb`
- `notebooks/07_yield_anomaly_and_climate_risk_modeling.ipynb`
- `notebooks/07_production_model_validation.ipynb`

## D. Files safe to remove
These are temporary instruction files, generator scripts, and legacy streamlit dashboard files from earlier phases:
- `phase5.md`, `phase6.md`, `phase6.2.md`, `phase6.3.md`, `phase7.md`, `phase8.md`, `phase9.md`, `phase10.md`, `final.md`
- `project.md`, `project1.md`, `prject2.md`, `project3.md`, `project4.md`
- `readme.md` (A temporary low-quality readme, will be replaced with final README.md)
- `app.py` (Old Streamlit dashboard entry point)
- `dashboard/` directory (Old Streamlit dashboard code, replaced by `frontend/` and `backend/`)
- `test_backend.py` (Ad-hoc testing script)
- `extract_images.py`, `generate_project_report.py`, `create_*.py` (Generator scripts used in earlier agent phases)

## E. Files that should NOT be uploaded to GitHub
- Any `.env` files (if present)
- `data/raw/*` (If datasets are too large or have strict redistribution limits, though official DCS data is usually public)
- `__pycache__` folders
- `.pytest_cache`
- `frontend/node_modules/` (Already gitignored by Vite)
- `frontend/dist/`
- `.DS_Store`

## F. Large Files
- `Sri_Lanka_Paddy_Climate_Project_Report.pdf` (Should be kept if intended as a final deliverable)
- `data/` excels and CSVs (Need to check if they exceed 50MB Github warning limit, though they are likely a few MBs)

## G. Duplicate Files
- `dashboard/` vs `frontend/` and `backend/` (Duplicate dashboard implementations, we will keep the React/FastAPI stack)
- Multiple `create_*.py` and `project*.md` that contain duplicate instructions.

## H. Sensitive Files
- None identified in plain sight.

## I. Recommended Final Repository Structure
```
project/
├── README.md
├── LICENSE
├── .gitignore
├── requirements.txt
├── data/
│   ├── raw/
│   ├── processed/
│   └── ml/
├── notebooks/
├── src/
├── tests/
├── backend/
├── frontend/
└── docs/
    ├── NOTEBOOK_GUIDE.md
    ├── DATASETS.md
    ├── DASHBOARD.md
    ├── RESULTS.md
    ├── RESEARCH_FINDINGS.md
    ├── PROJECT_AUDIT.md
    └── images/
```

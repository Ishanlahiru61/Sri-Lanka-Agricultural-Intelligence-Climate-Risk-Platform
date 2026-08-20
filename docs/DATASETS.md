# Data Sources & Documentation

This project utilizes three primary sources of data, combined into a single analytical pipeline to train our crop yield and climate risk models.

## 1. Agricultural Data
**Source:** Sri Lankan Department of Census and Statistics (DCS)  
**Time Period:** 1979 – 2025  
**Coverage:** 25 Administrative Districts (Maha and Yala seasons)  

**Description:**  
The raw agricultural dataset contains multi-decade records of:
- `Sown Extent (Hectares)`: The total area planted per district, per season.
- `Harvested Extent (Hectares)`: The total area successfully harvested.
- `Production (Metric Tons)`: The total volume of paddy produced.
- `Average Yield (kg/ha)`: The primary target variable calculated as production divided by net harvested extent.

**Preprocessing & Limitations:**  
Missing seasons (e.g. regions affected by civil conflicts in the North and East during certain years) were carefully imputed or dropped depending on data density. The dataset lacks granular data on localized irrigation (e.g., Mahaweli reservoir releases) or fertilizer usage, meaning anomalies are primarily analyzed through the lens of macro-climate impacts.

## 2. Climate & Meteorological Data
**Source:** NASA POWER (Prediction of Worldwide Energy Resources)  
**Time Period:** 1981 – 2025  
**Coverage:** District-level centroid spatial queries  

**Description:**  
NASA POWER provides solar and meteorological datasets derived from satellite systems. We queried daily data for each of the 25 district centroids over a 40-year period:
- `PRECTOTCORR`: Precipitation (Rainfall in mm/day).
- `T2M`: Temperature at 2 Meters (°C).

**Preprocessing & Limitations:**  
Daily data was aggregated into seasonal blocks (Maha: Sept-March, Yala: May-August) to align with the agricultural records. Because satellite data is averaged over grid cells, extreme micro-climate events (e.g., a flash flood affecting a single village) may not be heavily represented in the district-wide aggregated means.

## 3. Spatial & Geographic Data
**Source:** geoBoundaries (Global Administrative Database) / Official Sri Lankan Geodata  
**Coverage:** Sri Lanka (Level 2 Administrative Boundaries)  

**Description:**  
Geographic polygons and coordinates representing the 25 administrative districts.

**Preprocessing & Limitations:**  
Coordinates were used to query the NASA POWER API. Simplified GeoJSON polygons are consumed by the React Dashboard via Leaflet to render interactive choropleth maps.

---

## The Integrated Dataset
**Artifact:** `data/processed/paddy_climate_master_clean.csv`

The data engineering pipeline chronologically joins the DCS Agricultural data with the NASA POWER climate aggregates on a `[District, Season, Year]` composite key. This master dataset is then used to generate rolling climate anomalies (e.g., Percentage departure from a 10-year mean rainfall) which act as the predictive features for the Machine Learning models.

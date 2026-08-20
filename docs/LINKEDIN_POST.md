# LinkedIn Project Release

### Project Description (For LinkedIn Profile "Projects" Section)
**Title:** Sri Lankan Paddy Yield & Climate Risk Intelligence Platform
**Description:** Built a machine learning platform analyzing 40 years of agricultural and satellite climate data to predict paddy yields across Sri Lanka's 25 districts. Developed a dual-model architecture (Random Forest Regressor for absolute yield and Logistic Regression for severe climate risk early-warning), deployed as a FastAPI prediction engine with an interactive React & Leaflet geographic dashboard. (Max ~500 chars)

---

### LinkedIn Post Template (For Feed)

I recently built an end-to-end machine learning system for predicting Sri Lankan paddy yields and analyzing climate risks! 🌾🇱🇰

**The Problem:**
Sri Lanka's paddy agriculture is deeply vulnerable to climate shocks—specifically extreme monsoonal variance and droughts. I wanted to see if historical satellite climate data could be used to build an early-warning system for severe crop yield anomalies.

**The Approach & Data:**
I engineered an integrated dataset spanning 40 years (1981–2025) across all 25 districts by combining:
1. Historical agricultural records from the Department of Census and Statistics
2. Daily satellite meteorology data via the NASA POWER API
3. Spatial boundary data via the UN geoBoundaries database

**Machine Learning Architecture:**
To avoid the common pitfall of regression models failing to predict extreme "black swan" events, I built a dual-model architecture:
• A **Random Forest Regressor** to forecast absolute yield (achieving a 24.6% MAE improvement over naive baselines).
• A **Logistic Regression** classifier heavily optimized to detect the "Severe Risk" minority class, acting as a specialized early-warning indicator.

**Production Dashboard:**
I didn't just want a Jupyter Notebook sitting on a shelf. I transitioned the validated models into an object-oriented Python prediction engine served via **FastAPI**, and built an interactive geographic dashboard using **React**, **Vite**, and **Leaflet**. The dashboard allows users to simulate climate anomalies and visually map risk probabilities across the island in real-time.

**Key Research Takeaway:**
While climate anomalies (especially rainfall deficits) hold a strong predictive signal for crop failure, human interventions like emergency reservoir irrigation aren't captured by satellites. This highlights why ML should be framed as an *early-warning decision support tool* rather than a perfect crystal ball.

You can check out the full code, Jupyter research notebooks, and architecture documentation on my GitHub below! 👇

🔗 **GitHub Repository:** [Insert GitHub Link]

#DataScience #MachineLearning #AgricultureTech #ClimateChange #SriLanka #FastAPI #React #GeospatialAnalysis #Python

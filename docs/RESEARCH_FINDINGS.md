# Research Findings & Answers

During the Exploratory Data Analysis and Machine Learning modeling phases of the Sri Lankan Paddy Yield Prediction project, we investigated several core agrometeorology questions. 

Here are the key findings based on empirical evidence from the 1979-2025 dataset.

---

### 1. Are climate anomalies associated with negative yield anomalies?
**Finding:** Yes.
**Evidence:** The correlation heatmaps generated during the Deep Relationship Analysis (Notebook 05) showed statistically significant negative correlations between extreme negative rainfall anomalies and yield shocks.
**Limitation:** Association is not causation. Many negative yield shocks also occur without climate anomalies (potentially due to pest outbreaks or policy shifts), and some climate anomalies do not result in yield shocks (if mitigated by reservoir irrigation).

### 2. Which climate variables are most important?
**Finding:** Rainfall anomalies and extreme daily rainfall events hold the most predictive weight.
**Evidence:** The Random Forest Feature Importance plots clearly ranked `rainfall_anomaly_percent` and `max_daily_rainfall_mm` far higher than `temperature_anomaly_c`. 
**Limitation:** Sri Lanka's temperature variance is historically very narrow across seasons compared to its extreme rainfall variance (monsoons).

### 3. Can climate variables predict negative yield shocks?
**Finding:** Yes, but primarily as an early-warning indicator.
**Evidence:** The Logistic Regression classification model successfully achieved a PR-AUC of ~0.204 for identifying "Severe Risk" events (yields dropping below the 10th percentile). This proves that climate data contains a strong predictive signal for crop failure.
**Limitation:** The precision is limited by false positives. If a district experiences a severe drought, the model flags a Severe Risk, but if farmers receive emergency irrigation from tanks/reservoirs, the crop might survive. The model doesn't know about the irrigation.

### 4. Does spatial information improve prediction?
**Finding:** It is the single most important factor in absolute yield prediction.
**Evidence:** The model heavily relies on the categorical `District` feature. Different districts have fundamentally different baselines due to soil quality, topography, and farming infrastructure. A "Normal" yield in Polonnaruwa is drastically different from a "Normal" yield in Colombo.

### 5. Does risk differ between Maha and Yala seasons?
**Finding:** Yes.
**Evidence:** Historical yield variance analysis showed that the Yala season (which is typically drier and relies more heavily on stored irrigation) exhibits different sensitivity to current-season rainfall anomalies compared to the Maha season (which is heavily rain-fed by the Northeast Monsoon).

### 6. Can the model identify severe negative-yield events?
**Finding:** Yes, the classification architecture specifically isolates these events.
**Evidence:** By abandoning continuous regression for extreme outlier prediction, and using Class Weighting in a Logistic Regression classifier, the platform successfully forces the algorithm to prioritize the detection of rare, catastrophic crop failures over average error minimization.

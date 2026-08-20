"""
validation.py — Input validation for the PaddyPredictionEngine.
Returns clear error messages rather than silently repairing invalid inputs.
"""

VALID_DISTRICTS = [
    "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo",
    "Galle", "Gampaha", "Hambantota", "Jaffna", "Kalutara",
    "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar",
    "Matale", "Matara", "Monaragala", "Mullaitivu", "Nuwara Eliya",
    "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya"
]

VALID_SEASONS = ["Maha", "Yala"]

YIELD_NUMERIC_FEATURES = [
    "year_numeric", "seasonal_rainfall_mm", "mean_temperature_c",
    "max_daily_rainfall_mm", "rainfall_anomaly_percent", "sown_total"
]

RISK_NUMERIC_FEATURES = [
    "rainfall_anomaly_mm", "rainfall_anomaly_percent", "temperature_anomaly_c",
    "max_daily_rainfall_mm", "seasonal_rainfall_mm", "mean_temperature_c"
]


class ValidationError(ValueError):
    pass


def validate_district(district: str):
    if district not in VALID_DISTRICTS:
        raise ValidationError(
            f"Invalid district: '{district}'. Must be one of: {VALID_DISTRICTS}"
        )


def validate_season(season: str):
    if season not in VALID_SEASONS:
        raise ValidationError(
            f"Invalid season: '{season}'. Must be one of: {VALID_SEASONS}"
        )


def validate_year(year):
    if not isinstance(year, (int, float)) or year != int(year):
        raise ValidationError(f"Year must be a whole number, got: {year}")
    if int(year) < 1900 or int(year) > 2100:
        raise ValidationError(f"Year {year} is outside expected range (1900–2100).")


def validate_rainfall(value, name="seasonal_rainfall_mm"):
    if value is not None and value < 0:
        raise ValidationError(f"Negative rainfall is invalid: {name} = {value}")


def validate_sown_total(value):
    if value is not None and value < 0:
        raise ValidationError(f"Sown extent must not be negative, got: {value}")


def validate_numeric_feature(value, name):
    if value is None:
        raise ValidationError(f"Missing required feature: {name}")
    if not isinstance(value, (int, float)):
        raise ValidationError(f"Feature '{name}' must be numeric, got: {type(value).__name__}")


def validate_yield_inputs(district, season, year, features: dict):
    validate_district(district)
    validate_season(season)
    validate_year(year)

    for feat in YIELD_NUMERIC_FEATURES:
        if feat == "year_numeric":
            continue  # will be set from year arg
        validate_numeric_feature(features.get(feat), feat)

    validate_rainfall(features.get("seasonal_rainfall_mm"), "seasonal_rainfall_mm")
    validate_rainfall(features.get("max_daily_rainfall_mm"), "max_daily_rainfall_mm")
    validate_sown_total(features.get("sown_total"))


def validate_risk_inputs(district, season, features: dict):
    validate_district(district)
    validate_season(season)

    for feat in RISK_NUMERIC_FEATURES:
        validate_numeric_feature(features.get(feat), feat)

    validate_rainfall(features.get("seasonal_rainfall_mm"), "seasonal_rainfall_mm")
    validate_rainfall(features.get("max_daily_rainfall_mm"), "max_daily_rainfall_mm")

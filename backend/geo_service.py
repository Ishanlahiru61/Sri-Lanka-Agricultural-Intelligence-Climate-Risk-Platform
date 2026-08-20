import json
from pathlib import Path
import os
import urllib.request
import urllib.error

# Sri Lanka GeoJSON URL (publicly available generic one, or we can use local fallback)
# Using a high-quality geojson from open source sources (e.g. OCHA or github)
GEOJSON_URL = "https://github.com/wmgeolab/geoBoundaries/raw/9469f09/releaseData/gbOpen/LKA/ADM2/geoBoundaries-LKA-ADM2_simplified.geojson"
CACHE_FILE = Path(__file__).parent / "srilanka_districts.geojson"

def get_district_geojson() -> dict:
    """Fetch GeoJSON for Sri Lanka districts, caching it locally."""
    if CACHE_FILE.exists():
        try:
            with open(CACHE_FILE, 'r') as f:
                return json.load(f)
        except Exception as e:
            print(f"Error reading local geojson cache: {e}")
            
    # Try fetching it from URL
    try:
        req = urllib.request.Request(GEOJSON_URL, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=5) as response:
            data = json.loads(response.read())
            
            # Save to cache
            with open(CACHE_FILE, 'w') as f:
                json.dump(data, f)
            return data
    except Exception as e:
        print(f"Failed to fetch GeoJSON from {GEOJSON_URL}: {e}")
        # Return an empty feature collection as fallback so map doesn't crash
        return {
            "type": "FeatureCollection",
            "features": []
        }

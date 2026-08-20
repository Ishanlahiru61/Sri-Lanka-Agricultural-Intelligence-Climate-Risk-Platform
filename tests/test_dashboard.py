"""
test_dashboard.py — Streamlit integration tests.
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from streamlit.testing.v1 import AppTest
import pytest

APP_PATH = str(Path(__file__).resolve().parent.parent / "app.py")

def test_dashboard_loads():
    """Test that the dashboard imports and renders without crashing."""
    at = AppTest.from_file(APP_PATH)
    at.run()
    
    # Check that it didn't crash
    assert not at.exception
    
    # Check title exists
    titles = [t.value for t in at.title]
    assert any("Sri Lanka Paddy Agriculture" in t for t in titles)

def test_prediction_workflow():
    """Test pushing the predict button with default valid inputs."""
    at = AppTest.from_file(APP_PATH)
    at.run()
    
    # Click the prediction button
    # In our app, it's the only button in the sidebar (or first overall usually, actually first is the button)
    # The button text is "🚀 Generate Prediction"
    predict_buttons = [b for b in at.button if "Generate Prediction" in b.label]
    assert len(predict_buttons) > 0
    btn = predict_buttons[0]
    
    # Click it
    btn.click().run()
    
    # Ensure no exception
    assert not at.exception
    
    # There shouldn't be any st.error messages
    errors = [e.value for e in at.error]
    assert len(errors) == 0

def test_invalid_input_caught():
    """Test that the dashboard catches invalid input (e.g. negative rainfall)."""
    at = AppTest.from_file(APP_PATH)
    at.run()
    
    # Find the seasonal rainfall input widget (usually a number_input)
    # Let's set it to -50.0 (though UI min_value=0.0 might block it, 
    # we can try to force it, or test a different validation like a huge number if needed)
    
    # If the UI blocks negative, we can't easily test it via UI. 
    # But let's check that the UI actually sets min_value=0.0
    rain_inputs = [n for n in at.number_input if "Seasonal Rainfall" in n.label]
    assert len(rain_inputs) > 0
    assert rain_inputs[0].min == 0.0

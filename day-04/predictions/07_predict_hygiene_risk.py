
import pandas as pd
import joblib

print("===== FACILITY HYGIENE RISK PREDICTION =====")

# Load trained Random Forest model
model = joblib.load("../models/random_forest_model.pkl")

# New facility data
new_facilities = pd.DataFrame({
    "cleanliness_score": [3, 8, 5],
    "odor_score": [8, 2, 5],
    "waste_level": ["High", "Low", "Medium"],
    "complaints": [18, 2, 10],
    "footfall": [800, 300, 600],
    "hours_since_cleaning": [40, 5, 20]
})

print("\nNew Facility Data:")
print(new_facilities)

# Predict hygiene risk
predictions = model.predict(new_facilities)

# Add predictions
new_facilities["predicted_hygiene_risk"] = predictions

print("\nPrediction Results:")
print(new_facilities)

# Save predictions
new_facilities.to_csv(
    "predicted_facility_risks.csv",
    index=False
)

print("\nPredictions saved successfully!")
print("\n===== PREDICTION COMPLETED =====")

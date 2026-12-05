
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

print("===== MODEL EVALUATION =====")

# Load cleaned dataset
df = pd.read_csv("../dataset/cleaned_facility_hygiene.csv")

# Separate features and target
X = df.drop(columns=["facility_id", "hygiene_risk"])
y = df["hygiene_risk"]

# Use the same train-test split as model training
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Load trained models
decision_tree = joblib.load("../models/decision_tree_model.pkl")
random_forest = joblib.load("../models/random_forest_model.pkl")

# Generate predictions
dt_predictions = decision_tree.predict(X_test)
rf_predictions = random_forest.predict(X_test)

# Evaluate Decision Tree
print("\n===== DECISION TREE RESULTS =====")

print("Accuracy:",
      accuracy_score(y_test, dt_predictions))

print("\nClassification Report:")
print(classification_report(
    y_test, dt_predictions, zero_division=0
))

print("Confusion Matrix:")
print(confusion_matrix(
    y_test, dt_predictions,
    labels=["Low", "Medium", "High"]
))

# Evaluate Random Forest
print("\n===== RANDOM FOREST RESULTS =====")

print("Accuracy:",
      accuracy_score(y_test, rf_predictions))

print("\nClassification Report:")
print(classification_report(
    y_test, rf_predictions, zero_division=0
))

print("Confusion Matrix:")
print(confusion_matrix(
    y_test, rf_predictions,
    labels=["Low", "Medium", "High"]
))

print("\n===== EVALUATION COMPLETED =====")

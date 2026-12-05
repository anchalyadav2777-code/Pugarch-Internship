
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier

print("===== MODEL TRAINING =====")

# Load cleaned dataset
df = pd.read_csv("../dataset/cleaned_facility_hygiene.csv")

# Separate features and target
X = df.drop(columns=["facility_id", "hygiene_risk"])
y = df["hygiene_risk"]

categorical_features = ["waste_level"]

numerical_features = [
    "cleanliness_score",
    "odor_score",
    "complaints",
    "footfall",
    "hours_since_cleaning"
]

# Preprocessing
preprocessor = ColumnTransformer(
    transformers=[
        ("category", OneHotEncoder(handle_unknown="ignore"),
         categorical_features),
        ("numeric", "passthrough", numerical_features)
    ]
)

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Decision Tree Pipeline
decision_tree = Pipeline([
    ("preprocessor", preprocessor),
    ("model", DecisionTreeClassifier(random_state=42))
])

# Random Forest Pipeline
random_forest = Pipeline([
    ("preprocessor", ColumnTransformer(
        transformers=[
            ("category", OneHotEncoder(handle_unknown="ignore"),
             categorical_features),
            ("numeric", "passthrough", numerical_features)
        ]
    )),
    ("model", RandomForestClassifier(
        n_estimators=100,
        random_state=42
    ))
])

# Train models
print("\nTraining Decision Tree...")
decision_tree.fit(X_train, y_train)

print("Training Random Forest...")
random_forest.fit(X_train, y_train)

# Save trained models
joblib.dump(decision_tree, "decision_tree_model.pkl")
joblib.dump(random_forest, "random_forest_model.pkl")

print("\nDecision Tree Model Saved.")
print("Random Forest Model Saved.")

print("\n===== MODEL TRAINING COMPLETED =====")
